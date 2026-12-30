# saud.im — Technical Architecture

## Studio candidate

Each public HTML document is a real route, including the static fallback.
`assets/studio/start.js` loads the Studio styles and scripts before swapping
in the shell. Classic gallery, detail and fragment links retain their
original handlers. The reader takes each legal body from its canonical HTML.
`content.js` holds localized product copy and campaign URLs. `library.js`
holds help topics and document headers. Keep bilingual help in sync with
the static support route. The Studio renderer reads `releases.json` directly
for the timeline. Product version badges use `app-data.js` independently.
Classic release hooks and the generated feed remain in place.

A 1.5 second deadline in the document head reveals the HTML if delivery
is interrupted. The route then keeps its selected renderer. The external
`assets/route-recovery.js` loads the original handlers in sequence even
when a Studio file stalls. Explicit legacy navigation retains the gallery
where available. If the legacy entry fails, cinema scripts handle the page.
Studio requires container query units for the decorative product mark.

Studio aborts an unresponsive history request after eight seconds. Each
product history is validated independently. When one fails the others
remain available, and the visitor can retry from the home, product or
updates page. The live badge cache has its own thirty-minute lifetime.

This document describes the current Product Cinema implementation and public
release-data flow. Current Git and code override historical documentation when
they conflict.

> This is a public repository. Keep this document free of secrets, private app
> source, internal product names, personal paths, and private operational data.

## Filed gallery

Glass mounts the localized gallery only for Filed, between the feature
sequence and product links. The existing viewer uses a separate sequence
for the six panels. The link `/filed/?poster=3&lang=ar` opens the Arabic
scanning panel. Existing `shot` and `feature` links retain their three
positions. The gallery loads small WebP previews lazily and requests the
larger panel when opened. Static HTML uses the existing theme and language
image hooks.

## Glass welcome and updates layout

The first automatic welcome uses the same canvas choreography as the
full replay but starts from the phone. Its overlay ignores pointers.
Temporary capture listeners end the welcome before the original action.
Only a manual replay can make the site frame inert. The intro preference
and reduced-motion path are unchanged.

On the updates route the initial locale tracks the shared language choice.
The unenhanced navigation and app links reserve the same space as the
interactive layout. Square icon slots and a viewport-height main area keep
the footer clear of incoming release notes. Static links still work if
the feed fails or scripts are disabled.

## Discovery and release history

The static marketing documents carry JSON-LD and canonical social tags.
Glass synchronizes metadata on route changes. The optional `sharing.js`
dialog offers a same-origin link and copy fallback, with system sharing on
supported browsers. Links use only the selected product and optional locale,
`?feature=1` through `3`, or `?shot=1` through `3`. These are views of
the canonical product and share its image. Static fallbacks show the product.

The reading shell includes `/updates/`. Its six HTML product links also
define the filter allowlist. `updates.js` sorts public READY_FOR_SALE records
from `/releases.json` by timestamp, formats dates locally and inserts notes
as text in the available language. `?app=sshift&version=5.4.0` illustrates
a single release link. All filters share the updates canonical and card.
The independent badge source, release workflow and product loaders are unchanged.

## Glass enhancement

The seven marketing documents retain their standalone content and SEO metadata.
Their heads preload the three Glass fetches unless an anchor or details
query requests the static view. A one-second timeout unhides the fallback
document if enhancement is slow. Offscreen fallback artwork uses native
lazy loading so it can still load without JavaScript.
Each contains a template with its original script URLs. The deferred loader
in `assets/glass/start.js` checks browser support and loads two local style
sheets and the bilingual templates in `shell.html`. Missing dependencies,
anchor links and `?details` select the original scripts. Successful mounting
starts only the two existing data loaders. Their independent fields and release
containers exist before either loader runs.

`experience.js` uses the public route paths, History API and a six-entry
catalog. When product content changes, check the catalog, both shell
translations, the static product page and the homepage together. Public
images come from the website. The new SVG marks and WebP fallback objects
are under `assets/glass/`. No build or runtime package is required.

## Reading routes and sharing

The existing bilingual HTML is the source of the support and policy text.
After the site's existing shell and language controls run, `reading.js`
and `reading.css` add navigation and artwork. The reader builds its index
from the visible section headings. Support also reads the two public Dabta
and La Tansa help sections from the same origin. It copies a restricted set
of text nodes and links into disclosures. The permanent help links remain
available if the requests fail. Search stays in the browser.

Each active page declares its own static Open Graph and Twitter preview in
`assets/glass/share/`. The interactive portfolio syncs metadata during
client-side navigation. Check both the HTML and the route metadata together.

## Platform and deployment

- Static site: plain HTML, CSS, and vanilla JavaScript.
- Hosting: GitHub Pages.
- Production branch: `main`.
- Custom domain: `saud.im`, configured by `CNAME`.
- Build step: none for the website pages.
- Staging environment: none.

Because `main` is production, every merge or direct change to it is a release
action. Work belongs on an isolated branch/worktree and requires the Release
gate before merge.

## Route map

### Primary Product Cinema marketing routes

| Route | Current presentation |
|---|---|
| `/` | Product Cinema homepage / visible `PRODUCT FILM 02` experience |
| `/sshift/` | Shared Product Cinema SShift chapter |
| `/phonespace/` | Route-local PhoneSpace chapter |
| `/filed/` | Route-local Filed chapter |
| `/dufaat/` | Route-local Dufaat chapter |

### Supporting routes

- `/about/`
- `/support/`
- `/legal/`
- `404.html`
- per-app privacy and terms routes recorded in
  [`APPS.md`](APPS.md)
- preserved Promptbook routes, which are parked and excluded from active
  discovery

The exact privacy/terms path style is historical and varies by app. Treat the
recorded public URLs as compatibility contracts.

## Product Cinema presentation layers

### Shared site shell

`assets/product-cinema-site.css` defines the common Product Cinema foundation:

- light/dark tokens;
- shared header, brand mark, navigation, menu, theme controls, skip link, and
  footer;
- focus-visible treatment;
- responsive layouts down to the supported narrow viewport;
- reduced-motion overrides.

`assets/product-cinema-core.js` provides shared behavior:

- stored/system light-dark theme resolution;
- theme-aware image swapping through `data-pc-theme-image`;
- shared reveal enhancement using `IntersectionObserver`;
- reduced-motion fallback;
- Product Cinema shell initialization.

### Shared homepage and SShift layer

`assets/product-cinema.css` and `assets/product-cinema.js` contain the current
homepage and SShift Product Cinema composition. They include:

- homepage opening, product cast, directed sequence, SShift arrival, and
  studio continuity;
- the SShift chapter system;
- fine-pointer enhancements;
- separate mobile editing;
- static/readable and reduced-motion alternatives.

The visible phrases and chapter labels in this layer are interface copy. Do not
assign additional formal product meaning that the code does not establish.

### Shared atmosphere

`assets/product-cinema-atmosphere.css` defines route-specific decorative
atmospheres for the homepage, SShift, PhoneSpace, Filed, and Dufaat.

`assets/product-cinema-atmosphere.js` enhances that decoration for supported
devices and respects:

- theme changes;
- fine versus coarse pointers;
- reduced motion;
- page visibility and animation-frame scheduling.

The atmosphere is decorative. Content must remain understandable when it is
static or JavaScript is unavailable.

### Route-local chapters

PhoneSpace, Filed, and Dufaat each add a route-local pair:

- `<app>/product-cinema.css`
- `<app>/product-cinema.js`

These files direct each product's chapter without changing the shared shell:

- PhoneSpace: pressure-to-room storage composition.
- Filed: filing, reading, signing, and sharing composition.
- Dufaat: settlement, Pay Soon, proof, reports, and record composition.

Route-local scripts enhance sequences and reveals but preserve readable static
HTML.

### Information tier

About, support, legal, and 404 retain the older document markup and load:

- `assets/saud.css`
- `assets/saud.js`
- `assets/product-cinema-site.css`
- `assets/product-cinema-atmosphere.css`
- `assets/product-cinema-info.css`
- `assets/product-cinema-info.js`
- `assets/product-cinema-core.js`

`product-cinema-info.js` replaces the visible header/footer with the current
Product Cinema shell, creates a consistent main landmark, and removes parked
Promptbook discovery links at runtime. The underlying bilingual document
content remains in the route HTML.

## Current language split

The current website does not have one uniform language contract.

### Primary Product Cinema routes

The homepage and four primary app routes are authored as:

```html
<html lang="en" dir="ltr">
```

They do not contain `data-en`, `data-ar`, or `data-lang-btn` controls. They are
currently English-only.

### Information and legal routes

About, support, legal, 404, and preserved legal/support pages contain paired
English/Arabic content and language controls. `assets/saud.js` changes the
document language and direction for Arabic. The Product Cinema core also
initializes its shell as English/LTR.

This mixed implementation is current code, not proof of full-site Arabic/RTL
parity. Any unification requires a separate approved Scope and Design task.

## Public assets

- `assets/product-cinema-v2/` contains shared Product Cinema icons and field
  art used by the homepage/SShift composition.
- `<app>/assets/` contains public app icons, screenshots, and route media.
- `assets/og/` contains the 1200×630 homepage and four live-app Open Graph
  cards.
- `assets/favicon.svg` and `assets/saudapps-favicon.png` provide the site icon
  and Apple touch icon.

The homepage and four primary app routes use their designed Open Graph cards.
Information routes use the Saud Apps icon where configured. `404.html` uses
absolute asset paths so GitHub Pages can serve it for nested missing routes.

## Data System A — live App Store badges

File: `app-data.js`

This system:

- runs in the visitor's browser;
- calls the public iTunes lookup API;
- covers SShift, PhoneSpace, Dufaat, Filed, Dabta, and La Tansa;
- formats ratings and relative update times in the document language and
  reuses loaded records on the static view's language change event;
- caches each result in `localStorage` for 30 minutes;
- uses an eight-second request timeout;
- falls back to stale cache, then to hardcoded HTML.

Protected hooks:

```html
data-app="<key>"
data-field="status|version|rating|updated"
```

The homepage and primary app routes contain static fallback copy so the site
remains useful without the API.

## Data System B — generated release history

Files:

- `.github/workflows/sync-releases.yml`
- `package.json` and `package-lock.json` (release-workflow dependency only)
- `scripts/fetch-releases.mjs`
- `releases.json`
- `releases-loader.js`

Flow:

1. The workflow runs on pushes to `main`, daily at `03:00 UTC`, or by an
   explicitly approved manual dispatch.
2. The workflow provides Node.js 22, installs the single pinned runtime
   dependency from the committed lockfile with `npm ci --ignore-scripts`, runs
   serialized under a non-cancelling concurrency group, and calls the
   authenticated App Store Connect API for the live apps.
3. The fetcher retains existing localized notes for the same version when a
   response omits them. It writes `releases.json` only when app data changes.
4. If the generated file changed, the workflow commits only that file with
   `chore: sync releases [skip ci]`, rebases onto a freshly fetched `main`,
   and pushes explicitly to `main` using the workflow token (never forced).
5. `releases-loader.js` fetches the JSON and renders:

```html
<div data-releases="<key>"></div>
```

The loader has root and relative URL fallbacks, safely escapes public release
copy, supports English/Arabic release-note selection where data exists, and
hides the release section if the JSON cannot be loaded.

`releases.json` is generated and must never be edited manually.

## Independence of the two data systems

The systems share app keys by convention but do not share execution,
authentication, caching, or failure state:

- System A may show a correct live version while System B is stale.
- System B may render release history while the public iTunes request fails.
- A working system does not verify the other.

When adding or renaming a public app key, inspect both app lists and all
`data-*` hooks. Follow [`ADD_NEW_APP.md`](ADD_NEW_APP.md) and
[`RELEASES_PIPELINE.md`](RELEASES_PIPELINE.md).

## Public/private release boundary

Public in this repository:

- app keys and public App Store identifiers;
- public release notes and dates;
- generated `releases.json`;
- workflow and fetcher logic;
- names of required secret variables already referenced by the workflow.

Private:

- secret values;
- App Store Connect credentials;
- signing material;
- private app source and repository details;
- unpublished product or commercial information.

GitHub Actions secrets supply credentials at runtime. Never write their values
to code, logs, documentation, or local artifacts intended for Git.

## Promptbook architecture

Promptbook is preserved but `Stopped / Parked`:

- its pages remain directly reachable;
- all three pages use `noindex`;
- its URLs are absent from `sitemap.xml`;
- it is absent from the active Product Cinema landing and generated shell;
- the information shell removes preserved Promptbook rows/links at runtime;
- it is not present in either release-data app list;
- it has no `data-app` or `data-releases` contract.

Do not delete, index, feature, or wire Promptbook into release systems without
Saud's explicit approval.

## Failure modes

- Public iTunes API unavailable: badges use cache or hardcoded fallback.
- `releases.json` unavailable or invalid: release sections hide.
- One app fails during generation: its generated versions may be empty and the
  release section may hide.
- Workflow stopped or credentials invalid: badges may remain current while
  release history freezes.
- JavaScript unavailable: primary HTML, static app facts, and static release
  fallbacks remain the only visible source.
- Product Cinema enhancement unavailable: static route content remains the
  required baseline.

## Release flow

1. Approved Saud Apps OS work order.
2. Isolated branch/worktree from fetched `origin/main`.
3. Implementation and local preview.
4. Structural, responsive, theme, motion, accessibility, language, and data-hook
   checks as applicable.
5. Independent QA and code review.
6. Fetch again; inspect bot and human remote changes.
7. Saud approves Release gate.
8. One reviewed merge/push to `main`.
9. Verify GitHub Pages and affected live routes.
10. Verify both release-data systems when triggered.
11. Preserve approved milestone/rollback evidence and close knowledge.
