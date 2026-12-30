# saud.im — Validation and Test Contract

## Studio candidate

Run `node --test tests/*.test.mjs` with Node 24. Check all sitemap routes,
the missing-page response, six support filters and six update filters in
both languages and themes. Compare the eleven reader bodies with their
approved text. Check shared version links, retry after a failed history
request, the gallery, theme and language switches, direct legacy links
and the static routes with JavaScript disabled. A simulated badge response
only verifies rendering. Check the public Apple listing and generated
release data separately at release time.

The 2026-12-30 candidate passed 54 Node tests. Local Chrome validation
covered 140 route, locale, theme and viewport combinations plus the
JavaScript-disabled paths. Repeat the help checks with both languages.
Search for حذف and delete, then المسح الضوئي to verify distinct erase
and scan results. Delay or block entry scripts, interrupt the HTML and
verify the fallback stays readable and retains a language change after
late resources arrive. Verify a malformed product history, a stalled
request and retry, and keyboard focus on the SShift gallery. Physical
Safari, VoiceOver and production response headers need separate evidence.

This document records the current validation reality and the minimum review
matrix for website changes. It does not claim an unexecuted check passed.

## Filed gallery preview

The local 44-test run and bilingual validation passed. The added test
checks phone screen paths, panel order, both languages and WebP assets.
Local Chromium checks covered the Glass route, localized zoom, direct
links, dismissal, keyboard navigation, sharing links and navigation back
from another product. Static, blocked enhancement and no-script fallbacks
were also checked. Widths across the runs ranged from 320 to 1440 CSS
pixels. Real iPhone Safari and production deployment remain unverified.

## App Store campaign links

Run the Glass tests to check each campaign against its public product ID.
Compare the primary and closing Glass buttons after opening a product
and changing products. Check the static home and six product routes with
enhancement disabled. The links must match the Apple-generated destinations
in both languages. Keep campaign parameters out of JSON-LD, shared site
links and canonical URLs. Check links without installing apps. A working
link does not verify attribution in App Store Connect.

## First view and ambient rendering

Compare the same first product, language, viewport and device scale on
compressed responses. Separately test random home visits. Record the
hero request start, first input, frame gaps, transfer size and render time.
Keep unusually slow runs visible in the results. Verify the first welcome,
replay and immediate reversal. Open Dabta directly and from the portfolio,
with and without WebGL or idle callbacks. Check the first screen, the orbit
on scroll, linked features and return before the model is ready. Verify the
other five products, keyboard, no-script fallback, pause and reduced motion.
Do not extrapolate a simulated mobile score to physical devices.

## Glass performance checks

Use fresh browser contexts for home and all six direct links. Check one
initial product screenshot per photo-based route, none for Dabta, and no
unrelated product screenshot before interaction. Scroll to the third pane,
enlarge it and return. Open feature and shot links directly. Compare normal
and reduced motion, reverse during entry and try both geometries. Verify the
original layout with scripts disabled and with the details query.
Delay the reading script and artwork independently. Check title and content
movement on legal, Dabta and La Tansa policies. Test both languages, dark
mode and narrow screens. Compare transferred bytes and layout shift under
matched conditions. Lab results do not represent field measurements.

## First interaction and updates stability

Compare fresh contexts with identical viewport, locale, device scale, motion,
network delays and featured app. Measure when all six icon centers accept
input, then activate a link during the welcome using real pointer input.
Check keyboard entry, replay, Escape, skip, return visits, reduced motion
and both layouts. For updates, delay the reading script, icons and feed.
Inspect layout shifts before interaction, check English and Arabic at
compact and desktop widths and verify failure, retry and no-script links.
Keep test instrumentation outside the public pages.

## Search, sharing and updates

Run the Glass tests for static versus in-page JSON-LD, sitemap eligibility
and public store links. Verify feature and screenshot links 1 through 3,
close and browser history, normal navigation, both languages, compact
screens, reduced motion and keyboard focus. Check copy success, blocked
clipboard and system share cancellation without sending a message.
Check timeline dates against the public feed, filter and version links,
missing translations, empty notes, failed requests, retry and no-script
links. Preview markup and artwork locally. Recheck headers, cards and
canonical URLs after any approved release.

## Mobile loading and badge checks

Use fresh contexts for the home and direct product load comparison. Fix
the featured product, device scale, motion preference and network profile.
Record time to the first mounted Glass frame independently of the full
intro and image completion. Confirm that the three Glass fetches are not
duplicated. Check all seven pages with JavaScript off, a failed shell
request and direct details links. Check the one-second reveal on slow
connections, including focus before enhancement finishes.

Switch languages with fresh, cached and missing data. Check the rating
and update badges independently of release history. Check Arabic singular,
dual and plural counts, and verify that toggling the full page language
does not trigger a new lookup. Test both shapes on touch phones and tablets
in portrait and landscape. Compare actual background draws separately from
frame callbacks at rest, during interactions, with motion paused and after
resuming. These metrics cannot establish physical battery consumption.

## Glass navigation and compact layouts

Compare the standard description against the direct HTML of all seven
routes after selection, Back and Forward. Verify the sharing image and
Dabta indexing separately. Select a different app without hovering and
check that its tint fades in during entry on the circle and hexagon. Back
out mid-flight, then repeat with motion paused.

Check both languages at 320, 360, 375, 380, 381, 390, 414 and 415px. The
six About labels should fit on one line. All product detail headers should
keep their menu and language controls in view. With reduced motion, check
PhoneSpace at 320, 620 and 621px and Filed and Dufaat at 320, 700 and 701px
for single-column steps on mobile and no horizontal page scrolling.

## Glass reading checks

Exercise the information pages at 320, 390, 1280 and 1440 CSS pixels. Check
both languages and themes, section anchors, menu keyboard dismissal, the six
FAQ filters, search, dynamic FAQ failure and static fallback. Compare source
policy text and links with the reviewed baseline. Check all 21 social images
and the iOS icon. Compare active and paused animation work at the same device
scale and viewport. Verify sensor input separately on an actual device.

## Glass coverage

Run `node --test "tests/*.test.mjs"` and `python3 scripts/check_bilingual.py`.
Check all six app links in both languages, both layouts, direct page loads,
the browser Back button, reduced motion, theme and layout persistence, section
anchors, App Store links and release history. Exercise both `?details` and
JavaScript-disabled navigation. Block a Glass asset to verify fallback.
Check tilt permissions separately on a physical phone.

## 2026-11-22 Dabta website publication candidate

- The release and lockfile suites pass 21 assertions. Coverage includes
  unchanged app data and locale-specific preservation of release notes.
- The bilingual checker passes 16 routes. Chromium checks at desktop and
  mobile sizes passed for Dabta navigation, English and Arabic, theme switching,
  App Store links, release data with a local fixture, and no-JavaScript fallbacks.
- Live Pages and the App Store Connect job for Dabta remain pending.

## 2026-10-04 SShift privacy-copy validation

- Scoped HTML whitespace and bilingual route checks passed.
- Independent code, bilingual QA and data-safety reviews passed the corrected privacy text.
- Local English/day and Arabic/night previews at 390 px showed no horizontal overflow; Arabic retained RTL layout and all six paired sections.
- GitHub Pages run `37201433175` succeeded. The live privacy route returned HTTP 200 and matched the reviewed HTML SHA-256 `8fe2da5693e5a3407833589b8d688fcd4f4051f8e7edce9268d2649e04bb0a2b`; English/day and Arabic/night browser views showed the corrected copy.
- No release-pipeline, screenshot or application changes belong to this website slice.


## 2026-08-26 Product typography follow-up evidence

- `git diff --check` passed.
- `python3 scripts/check_bilingual.py --git` passed all 16 route, toggle,
  shell, theme/language separation, CSS-balance, narrow-header, cache-version,
  and forbidden-scope checks.
- The Node test suite passed all 19 release-pipeline tests. JavaScript syntax
  checks passed for the public runtime and release-sync files, and
  `sitemap.xml` passed `xmllint` validation.
- Local browser checks covered PhoneSpace, Filed, and Dufaat in English/light
  and Arabic/dark. Every route reported zero bilingual typography-wrapper
  mismatches, zero horizontal overflow, and zero browser console errors.
- Meaningful headings and body copy inherited their component type scale after
  the fix. Arabic display weight, spacing, and line-height protections remained
  active. Remaining compact text is limited to chapter labels, product
  lockups, and decorative evidence notation; route-specific mobile sizing is
  preserved.
- Current screenshot assets were retained because the app updates did not
  change the visible layouts represented on the website.
- Release sync run `32981323062` and Pages deployment `32981349569` completed
  successfully. All four live app routes returned HTTP 200 with cache version
  `20260826-4`; the live stylesheet matched the reviewed file digest.
- Live Arabic/Night browser checks on PhoneSpace, Filed, and Dufaat reported
  zero size mismatches and zero horizontal overflow. Arabic `h2` and `h3`
  wrappers retained line-height ratios of 1.24 and 1.32 respectively, with no
  console errors.

## 2026-08-11 Dufaat 2.2 publication evidence

- `git diff --check` passed for the reviewed site range.
- `releases.json` was verified unchanged by the feature branch.
- The local homepage, Dufaat, privacy, terms, and six screenshot routes
  returned HTTP 200 before publication.
- The six Dufaat screenshots were verified as 820 x 1781 JPEG assets without
  alpha.
- Public-safety scans found no personal filesystem paths and no static claim
  that 2.2 was already the current App Store release.
- GitHub Pages deployment run `31453049991` completed successfully.
- Live checks passed for the homepage, Dufaat, privacy, terms, and all six
  screenshot routes. Live Dufaat content exposed the one-time purchase, SAR
  24.99 base price, no-subscription wording, StoreKit, and App Lock details.
- The release-sync workflow completed successfully and its descendant changed
  only the generated `updatedAt` value in `releases.json`.
- After Apple publication, the public Saudi App Store lookup returned version
  2.2 with release timestamp `2026-08-11T14:00:45Z` and the approved English
  What's New text. This independently verifies the live badge source.
- The generated release-history source remains workflow-owned; the next
  GitHub Pages publication triggers its normal App Store Connect sync without
  a manual `releases.json` edit.

## Current automated-test reality

### Verified present

- `.github/workflows/sync-releases.yml`
- `scripts/fetch-releases.mjs`
- public runtime fallback behavior in `app-data.js` and
  `releases-loader.js`

The workflow is release-data automation, not a site test suite.

### Verified absent

At the 2026-07-24 foundation inspection, the repository had no committed:

- `package.json`;
- browser automation suite;
- visual-regression suite;
- accessibility test runner;
- full-site RTL test suite;
- site validation workflow.

The inspection shell did not expose `node` or `npm`, so the release fetcher was
not executed locally. The committed GitHub workflow supplies Node.js 22.

## Safe read-only checks

Run from the repository root.

### Git scope

```sh
git status --short --branch
git diff --name-only
git diff --check
```

Confirm only the approved work-order files changed. Before push, fetch and
inspect ahead/behind and remote-only commits.

### Generated release JSON

```sh
jq empty releases.json
jq -r '.updatedAt, (.apps | keys[])' releases.json
```

Never fix a validation failure by editing `releases.json` manually.

### Sitemap XML

```sh
xmllint --noout sitemap.xml
rg -n '<loc>' sitemap.xml
```

Confirm only approved public routes are present and Promptbook is absent while
parked.

### Promptbook parking

```sh
rg -n '<meta name="robots" content="noindex">' \
  promptbook/index.html \
  promptbook/privacy/index.html \
  promptbook/terms/index.html
rg -n -i 'promptbook' sitemap.xml
```

The second command should return no sitemap match while Promptbook is parked.
Also inspect the homepage and the runtime Product Cinema information shell;
raw supporting-page markup alone does not represent the final runtime shell.

### Data hooks

Inspect:

```text
data-app
data-field
data-releases
```

Expected current structure:

- homepage: four apps with badge hooks and no release-history target;
- each primary app page: four badge fields and one matching release target;
- Promptbook: no release-data hooks.

Verify that keys match in:

- `app-data.js`;
- `scripts/fetch-releases.mjs`;
- route markup;
- `releases.json`.

### Language structure

Primary Product Cinema routes currently have no bilingual pairs or language
buttons.

Current source counts for supporting routes:

| Route | `data-en` | `data-ar` | Language buttons |
|---|---:|---:|---:|
| About | 21 | 21 | 2 |
| Support | 82 | 82 | 2 |
| Legal | 42 | 42 | 2 |
| 404 | 10 | 10 | 2 |
| Promptbook main | 26 | 26 | 2 |
| Promptbook privacy | 27 | 27 | 2 |
| Promptbook terms | 24 | 24 | 2 |

Counts prove paired source markers, not visual RTL correctness.

### Public/private scan

Review changed text for:

- secrets, tokens, private keys, certificates, or credentials;
- personal filesystem paths;
- private repository URLs/details;
- internal or legacy product names;
- user data;
- unreleased product/commercial information.

Only the public name `Filed` may appear.

### Internal links and asset references

For every changed page or document:

- resolve repository-relative links;
- verify referenced local images, stylesheets, and scripts exist;
- verify canonical, App Store, privacy, terms, support, and navigation links;
- verify CNAME, robots, sitemap, and workflow remain unchanged unless explicitly
  in scope.

## Structural route matrix

### Primary routes

- `/`
- `/sshift/`
- `/phonespace/`
- `/filed/`
- `/dufaat/`

Verify:

- header/footer and brand mark;
- static content without JavaScript;
- Product Cinema CSS/JS loads;
- badge fallbacks;
- App Store links;
- release sections on app pages;
- route-specific screenshots/assets;
- Open Graph card references.

### Supporting routes

- `/about/`
- `/support/`
- `/legal/`
- `404.html`
- per-app privacy/terms routes;
- preserved Promptbook routes.

Verify raw HTML and the JavaScript-generated information shell.

## Manual browser matrix

### Viewports and input

- wide desktop;
- standard laptop;
- tablet;
- mobile;
- narrow mobile;
- fine pointer/hover;
- coarse pointer/touch.

### Theme and motion

- light;
- dark;
- system theme with no stored override;
- reduced motion;
- normal motion;
- JavaScript disabled/static fallback where practical.

### Language and direction

- primary Product Cinema routes remain correct as English/LTR;
- information/legal routes switch English ↔ Arabic;
- Arabic uses RTL on routes that support it;
- refresh/persistence behavior is recorded rather than assumed;
- no claim of full-site RTL parity.

### Content and navigation

- all primary routes;
- About, Support, Legal;
- 404 through a missing nested path;
- privacy/terms routes;
- Promptbook direct routes remain reachable but inactive/noindex;
- Promptbook does not appear in active landing/generated navigation;
- App Store links open the intended public listing;
- email/support links work.

### Product Cinema behavior

- homepage desktop sequence and separately directed mobile edit;
- each product chapter's static and enhanced state;
- no content available only through hover or animation;
- Filed remains flat and product-specific;
- theme-specific images and atmospheres;
- reduced-motion fallback;
- no console errors.

## Release-data verification

System A:

- test fresh public response where network permits;
- test hardcoded fallback with network unavailable;
- verify stale cache behavior where practical;
- verify version/rating/updated fields independently.

System B:

- validate JSON syntax;
- inspect recent `updatedAt`;
- confirm all four app keys and version arrays;
- verify latest and older release rendering;
- verify missing/empty notes behavior;
- verify failure hides only the affected release UI;
- inspect workflow result and bot commit after an approved release action.

Never trigger the workflow during a read-only validation task.

## Live verification

Read-only checks may use:

```sh
curl -I https://saud.im/
curl -I https://saud.im/sshift/
curl -I https://saud.im/releases.json
```

Record:

- UTC timestamp;
- final URL;
- HTTP status;
- content type;
- affected route content;
- whether response bytes or visible behavior match the approved candidate.

Do not infer the deployed commit from Pages headers unless an authoritative
source exposes it.

## Foundation evidence

At `2026-07-24T12:31:11Z`, read-only checks returned HTTP `200` for the
homepage, primary app routes, key information routes, Promptbook main page,
release JSON, sitemap, and robots. Selected route/config responses matched the
current foundation files byte-for-byte.

This evidence is time-bound and must be repeated before a future release.

## 2026-08-11 PhoneSpace 1.2 website candidate

- `VERIFIED`: Desktop local preview rendered the updated Product Cinema hero,
  feature copy, four-screen evidence gallery, theme-specific Home capture, and
  current App Store-backed `v1.1` runtime label with no console errors.
- `VERIFIED`: The English privacy copy rendered and the paired Arabic source
  remained present; canonical, App Store, privacy, terms, support, stylesheet,
  script, and screenshot targets were checked against repository paths.
- `VERIFIED`: The candidate screenshot assets are 820 × 1781 JPEG files and the
  changed route CSS is cache-busted.
- `VERIFIED`: `git diff --check` passed and no manual change to
  `releases.json` or the release-data JavaScript was present.
- `VERIFIED`: A 390 × 844 browser viewport rendered the compact Menu header,
  responsive hero, Resize/Convert tool cards, and alternating real-screen
  gallery without console errors or horizontal clipping in the inspected
  states.
- `VERIFIED`: The corrected gallery rendered two readable columns at 901 px,
  three at 1280 px, and four at 1500 px. The corrected Tools chapter rendered
  with the same dark gradient and light text in both Day and Night themes; the
  Resize badge color was raised above the 4.5:1 small-text threshold against
  the darkest relevant gradient stop. No console errors were recorded.
- `VERIFIED`: Independent review of `cacbdc8` returned `BLOCK`, including
  publication-ordering, privacy-scope, contact-trash, screenshot, responsive
  gallery, and pre-existing light-theme contrast findings.
- `VERIFIED`: Final independent review of corrected candidate `d79a972`
  returned `PASS`. Computed-style and WCAG measurements covered Day and Night at
  901, 1280, and 1500 px; all tested text, badge, glyph, and border contrasts
  passed their applicable thresholds.
- `VERIFIED`: Saud accepted the temporary feature-copy/binary timing difference
  and approved immediate publication while the automated version label remains
  tied to Apple's current public App Store version.
- `VERIFIED`: Release sync run `31495780955` and Pages deployment
  `31495798046` completed successfully. The expected sync descendant `9250eaa`
  changed only `releases.json`.
- `VERIFIED`: At `2026-08-11T13:26:05Z`, the homepage, PhoneSpace page, privacy
  page, route CSS, three new screenshots, `app-data.js`, and `releases.json`
  returned HTTP 200 with the expected content types. The changed HTML, CSS, and
  image responses matched repository bytes.
- `VERIFIED`: The live 1280 × 720 browser session rendered the PhoneSpace hero,
  dark Tools chapter, four-screen evidence gallery, and homepage without
  horizontal overflow or console warnings/errors. All four gallery images
  loaded at 820 × 1781. PhoneSpace showed `iOS · v1.1` on both the app page and
  homepage, and generated release history also remained at 1.1 as expected.

## 2026-08-25 bilingual Product Cinema candidate

- `VERIFIED`: Static bilingual contract checks (see
  `scripts/check_bilingual.py`, standard library only) must pass on all sixteen routes: paired
  `data-en`/`data-ar` balance, one `.pc-site-lang` group with EN/AR buttons per
  primary header, one static skip link plus `<main id="main">` per route, early
  `pc-site-js` head class, and balanced CSS braces in every touched stylesheet.
- `VERIFIED`: Local in-app Chromium checks at 1280 px and 340 px covered all
  five primary routes plus all eleven information/legal routes in Arabic.
  Language persisted across navigation/reload, EN restored `ltr`, theme changes
  did not change language, direct header/main/footer landmark counts stayed at
  one on enhanced information routes, horizontal overflow stayed at zero, and
  the browser console remained empty. Representative homepage, PhoneSpace,
  Dufaat, and Support captures were inspected visually in Arabic.
- `VERIFIED (static fallback)`: With scripts absent, source markup retains one
  visible topbar, footer, skip link, navigation, and `<main id="main">`; dead
  language buttons are hidden by `html:not(.pc-site-js)`. The in-app browser did
  not expose its optional CDP capability, so script execution could not be
  disabled for a second visual run; the permanent checker enforces this source
  contract instead.
- `PENDING`: Independent QA + code review before any Release-gate approval;
  this candidate has not been merged or published.

## 2026-08-25 Phase C SShift v5.0 fallback and sitemap remediation

- `VERIFIED`: Exactly five stale visible SShift references were replaced at a
  clean HEAD (`c675db0`): three homepage badge fallbacks (`index.html` lines
  124, 242, 277), the SShift route edition line, and the SShift route badge
  fallback (`sshift/index.html` lines 105 and 124). All now read `v5.0` /
  `5.0`. No other occurrence of `4.2` remains in either file.
- `VERIFIED`: `releases.json`, `app-data.js`, `releases-loader.js`, workflow
  files, and app version/build sources were untouched; `git diff --stat`
  confirmed only `index.html`, `sshift/index.html`, and `sitemap.xml` changed.
- `VERIFIED`: Sitemap `lastmod` values were updated only for `/`,
  `/phonespace/`, and `/dufaat/` to `2026-08-11`, each evidenced by Git
  history as that route's latest product publication commit on `origin/main`
  (homepage and Dufaat: `d9444ef`; PhoneSpace: `d79a972`). The 2026-08-25
  bilingual candidate commit is unpublished and was not used as a publication
  date. All twelve other sitemap entries are byte-identical.
- `VERIFIED`: Static checks passed after the edit:
  `scripts/check_bilingual.py` (16 routes OK), `xmllint --noout sitemap.xml`,
  `node --check app-data.js`, `node --check releases-loader.js`, and
  `git diff --check`.
- `PENDING`: Live-route verification, independent review, and Release-gate
  approval; no network access, commit, or push occurred in this phase.

## 2026-08-25 Phase E release supply-chain hardening

- `VERIFIED`: `jsonwebtoken` was confirmed at exactly `9.0.3` (latest stable)
  against the official npm registry before pinning.
- `VERIFIED`: A minimal private-root `package.json` was added with the single
  exact dependency `jsonwebtoken` `9.0.3`, a `node --test` script, and a
  Node `>=22` engine floor. The website itself remains static; the dependency
  serves only the release-sync workflow.
- `VERIFIED`: `package-lock.json` (lockfileVersion 3) was generated only by the
  official npm CLI (12.0.2, downloaded from `registry.npmjs.org` into a
  temporary worktree-local directory). All 15 locked packages resolve from
  `https://registry.npmjs.org/` with sha512 integrity hashes. No `node_modules`
  directory was created or committed in the repository root.
- `VERIFIED`: `.github/workflows/sync-releases.yml` now installs with
  `npm ci --ignore-scripts` (no ad-hoc `npm install jsonwebtoken`), declares a
  `sync-releases` concurrency group with `cancel-in-progress: false`, and on
  change re-fetches `main`, rebases onto it, and pushes explicitly with
  `git push origin HEAD:main`. No force-push flags are present. Protected site,
  data hooks, `releases.json`, and fetcher logic were untouched.
- `VERIFIED`: New static offline tests in `tests/supply-chain.test.mjs`
  enforce the pin, lockfile registry/integrity coverage, the `npm ci
  --ignore-scripts` step, the serialized concurrency setting, and the safe
  no-force push sequence. Full suite (`npm test`) passed: 19 tests, 0 failures,
  run entirely offline.
- `VERIFIED`: An isolated `npm ci --ignore-scripts` from the generated
  lockfile ran in the worktree-local `.phase-e-tmp/ci-check` sandbox and
  succeeded (15 packages); `jsonwebtoken` 9.0.3 signed and verified a token
  in that sandbox, which was removed afterwards along with its
  `node_modules`.
- `PENDING`: Independent review and Release-gate approval; no commit or push
  occurred in this phase, so the workflow change has not yet run on GitHub
  Actions.

## 2026-08-25 narrow-viewport header overflow remediation (340 px)

- `REPORTED`: Browser QA at clean HEAD `c56b1d0` found `html scrollWidth=352`
  at a 340 px English viewport on all five primary Product Cinema routes: the
  `.pc-site-header` grid columns (brand track 61.1 px + 4 px gap +
  `.pc-site-tools` 276.9 px inside 320 px of content width) overflowed the
  viewport. Arabic reportedly passed at the same width.
- `VERIFIED`: The smallest shared fix was applied in
  `assets/product-cinema-site.css` inside the existing
  `@media (max-width: 340px)` block:
  `.pc-site-brand > span:last-child { display: none; }`. Only the brand text
  span is hidden; the mark, the link, its `aria-label`, and the 44 px minimum
  target remain intact, and the rule applies identically to the static no-JS
  header and the JS-generated shell because both share the same markup shape.
  Arithmetic against the reported measurements gives a right content edge of
  ~315 px at 320 px and at 340 px viewports, inside both widths. This is
  arithmetic against reported numbers, not a fresh browser measurement.
- `VERIFIED`: The cache-bust query for `product-cinema-site.css` was bumped
  from `?v=20260825-bilingual1` to `?v=20260825-narrowfix1` in all sixteen
  routes that reference it. Other assets keep their existing queries because
  their files did not change.
- `VERIFIED`: `scripts/check_bilingual.py` gained two static contracts:
  the ≤340 px block must hide the brand text span while keeping the mark and
  link rules present, and every route must carry exactly one
  `product-cinema-site.css` versioned reference with a consistent version
  across all sixteen routes. The checker passed with `--git` (16 routes OK,
  forbidden scope untouched).
- `VERIFIED`: `node --check` passed for `app-data.js`,
  `releases-loader.js`, `assets/product-cinema-core.js`,
  `assets/product-cinema-info.js`, `assets/product-cinema.js`, and
  `scripts/fetch-releases.mjs`; `node --test tests/*.test.mjs` passed
  19/0.
- `VERIFIED`: Independent supervisor-supplied browser QA covered all five
  primary routes at both 320 × 760 and 340 × 760 in EN/LTR and AR/RTL,
  20 cases total. Every case measured `scrollWidth <= clientWidth` (no
  horizontal overflow), the correct `lang`/`dir` attributes, hidden narrow
  brand text inside the ≤340 px block, and every theme/language/menu target
  measuring at least 44 × 44 px.
- `PENDING`: Independent review and Release-gate approval; no network access,
  commit, or push occurred in this phase.


## SShift screenshot candidate — 2026-10-12

Local browser checks: six gallery images loaded at original 1320×2868 dimensions; no horizontal overflow at 1280px desktop or 390px mobile. English and Arabic/RTL keep the approved English gallery images, with matching localized alternatives. Light/dark existing styling preserved. Exact image hashes match approved assets. Diff check passed. Owner-approved production deployment completed; live HTML and all seven image files returned HTTP 200 and matched the reviewed bytes.

Settings-image follow-up: fresh full-frame English capture displays Synchronization and Backup & Restore; only that story image and its localized source/alternative changed. It loads locally with no horizontal overflow at 1280px and 390px. Gallery assets unchanged; publication verified.
