# Release-Notes Pipeline (`releases.json`) — how it works & how to fix it

Deep-dive + troubleshooting for the "What's New" auto-sync. Companion to
ARCHITECTURE.md (big picture) and WEBSITE_RELEASE_SYNC.md (per-release
checklist). Read this when an app's "What's New" is missing or stale.

> ⚠️ PUBLIC REPOSITORY. Public-safe only — no secrets, no private source, no
> local machine paths. Secret *names* are fine; secret *values* live only in
> GitHub Actions secrets.

## What this pipeline does (and what it is NOT)
It generates `releases.json` — the per-version "What's New" text (en + ar) that
`releases-loader.js` renders on each app page. It is SEPARATE from the live
App Store badges (`app-data.js`), which fetch the public iTunes API in the
browser and never touch this pipeline. **A correct version badge does NOT mean
this pipeline is working** — they are two independent systems. (This distinction
caused real confusion once: badges showed the right version while What's New was
silently frozen.)

## SShift 6.0 release date

App Store Connect supplied the preparation date for this manual release.
Apple’s public lookup for app 6751362215 reported `2026-12-31T20:03:21Z`.
The verified date for SShift 6.0 stores that instant as
`2027-01-01T00:03:21+04:00` so the date prefix used by Studio shows
1 January 2027 in both languages. The override leaves version eligibility,
localized notes and the separate live badge lookup unchanged.

## Filed 1.0.3 release date

For this manual release, the Connect fallback gave the preparation date.
Apple’s public lookup for app 6781196551 reported a currentVersionReleaseDate
of `2026-12-18T06:01:34Z`. The existing verifiedReleaseDates map applies
that timestamp only to Filed 1.0.3. Version eligibility and notes still
come from the normal sync.

## The four stages
1. **Trigger** — `.github/workflows/sync-releases.yml` runs on:
   - **`push` to `main`** — PRIMARY. Every deploy re-syncs, so a new App Store
     version is picked up automatically whenever you push anything to the site.
   - **`schedule`** cron `0 3 * * *` (03:00 UTC / 06:00 KSA) — daily BACKUP.
   - **`workflow_dispatch`** — manual "Run workflow" button in the Actions tab.
2. **Fetch** — `node scripts/fetch-releases.mjs` calls the App Store Connect API
   (JWT/ES256) for every app in its `APPS` array (currently `sshift`,
   `phonespace`, `dufaat`, `filed`, `dabta`, `latansa`) and reads each version's `whatsNew` in en + ar.
   Auth = GitHub secrets `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_PRIVATE_KEY`.
   Runner: Node 22, `actions/checkout@v6` + `actions/setup-node@v6`. The single
   runtime dependency (`jsonwebtoken`) is pinned exactly in the committed
   `package.json` / `package-lock.json` and installed with `npm ci
   --ignore-scripts`, so builds use only registry-locked versions and never run
   third-party install scripts.
3. **Commit** — compares app data with the previous file and writes `releases.json`
   with a new `updatedAt` only when that data changes. It retains notes per
   version and language when Apple returns an empty note. On a change, the job
   commits `chore: sync releases [skip ci]`, then re-fetches `main`, rebases onto
   it, and pushes explicitly to `main`. The workflow declares a `sync-releases`
   concurrency group with `cancel-in-progress: false`, so overlapping runs queue
   instead of cancelling an in-flight sync.
4. **Publish** — that push rebuilds GitHub Pages; `releases-loader.js` fetches
   the new `releases.json` and renders it.

## Why it does not loop
Stage 3 commits with the default `GITHUB_TOKEN`. GitHub does NOT start new
workflow runs from `GITHUB_TOKEN` pushes, so the bot's own commit never
re-triggers the `push` job. The `[skip ci]` in the message is a second
safeguard. (Verified: a sync run's bot commit does not spawn another run.)

## Healthy looks like
- The latest sync run succeeded.
- Each live app’s newest App Store version appears under its key.
- `updatedAt` is the time of the last app-data change. A successful unchanged
  run reports that no changes were committed.

## Symptom: an app's "What's New" is missing or stale
What happened ~2026-05-24 → 2026-06-17: `releases.json` froze — Dufaat absent,
`updatedAt` stuck in May, and the real SShift 4.2 / PhoneSpace 1.1 missing —
even though the page badges showed correct versions.

Diagnose in order:
1. GitHub → **Actions** → **"Sync App Releases"**; look at the run list.
   - **All runs say "Manually run", none scheduled** → the daily cron is NOT
     firing. GitHub auto-pauses scheduled workflows after ~60 days of repo
     inactivity. This was the root cause. The `push` trigger now covers every
     deploy; for true hands-off on App-Store-ONLY releases (when you don't push
     to the site), re-enable the schedule from the Actions tab.
   - **Red ✗ runs** → open the latest failed run → step "Fetch releases from App
     Store Connect" → read the error. Usually an App Store Connect auth failure
     (expired/rotated key). Fix: update the GitHub secret(s) under repo
     **Settings → Secrets and variables → Actions**. The owner does this; never
     paste secret values anywhere public.
2. **Populate now:** click **"Run workflow"** on `main`, or just push any commit.
   Confirm a green run, then check `releases.json` for the expected versions.
   `updatedAt` advances when the data changes.

## A v1.0 with empty notes is normal
First releases often have no release-notes text on the App Store, so `whatsNew`
is empty. The loader still shows the version with a "no notes" line — that is
expected, not a failure (e.g. Dufaat 1.0, PhoneSpace 1.0).

## Hard rules
- **Never hand-edit `releases.json`** — it is regenerated; your edit is lost.
- Adding an app = add `{ key, appStoreId }` to the `APPS` array in
  `scripts/fetch-releases.mjs` (see ADD_NEW_APP.md). The key must match the app
  folder and the `data-releases="<key>"` hook on the page.
- The workflow file is release-sensitive CI — plan + approve before editing.
