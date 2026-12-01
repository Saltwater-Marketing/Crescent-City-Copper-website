# Progress Log

Newest entry first. Updated at the end of every session (see Guardrails in CLAUDE.md).

---

## 2026-12-01: LAUNCHED

**Phase:** Phase 5 (launch). crescentcitycopper.com now serves the Netlify site; WordPress/WooCommerce runs at
`https://shop.crescentcitycopper.com` (host changed the WordPress address + search-replace, DNS on host-managed
Cloudflare: `@` A 75.2.60.5, `www` CNAME crescent-city-copper-website.netlify.app, DNS only).
- Netlify env: `WC_URL`/`SHOP_URL` = shop., `SITE_LIVE=true`. SSL issued for the bare domain.
- Checks over HTTPS: 212 old URLs = 123 × 200 + 89 × 301, 0 broken; http → https; Add to Cart posts to the shop cart;
  GA4 on; indexable; robots.txt + sitemap.xml live; old Yoast sitemap addresses 301 to /sitemap.xml.
- Build hook found in the 11-30 session and saved to `.env` (NETLIFY_BUILD_HOOK, git-ignored). Deploy after each push.
- Design changes (Andre'): copper home band + white "Shop all products" button; category banners = photo + copper band,
  no CTA buttons; gallery band copper; card button "Shop now"; returns note removed from product page; phone bar is
  "Talk to us" only; body text 18 px (phone) / 19 px (desktop articles); footer "Website by Saltwater Marketing".

### Open
1. **`https://www.crescentcitycopper.com` fails**: the certificate covers only the bare domain. Andre': add www as a
   domain alias in Netlify (if missing) and renew/provision the certificate.
2. Test Add to Cart in a browser (Andre'); optional test order + refund (Andre's yes).
3. Submit sitemap.xml in Search Console.
4. Host: 301 browsing pages on `shop.` to the bare domain (shop. product pages are indexable, canonical to shop.).
5. Phase 4: WooCommerce webhook → build hook. Phase 3: checkout theme. SPF for the new server (host).

---

## 2026-12-01 (evening): Launch readiness check

**Phase:** Phase 5 prep. Read-only checks; nothing changed on the live site, DNS or Netlify.

- Andre': Netlify preview approved for launch.
- All 212 old URLs checked on the preview: 123 load (200), 89 redirect (301), 0 broken; every redirect target loads.
  `/cart/`, `/checkout/`, `/my-account/` go to `shop.`. PayPal IPN pass-through answers exactly as WooCommerce does.
- **New finding (DNS, public lookup):** the bare domain, `www`, `shop.`, `mail.` and `ftp` now resolve to
  **144.208.108.75**, not .226 as recorded on 2026-11-25/30 (likely moved when the host restored the site on 11-30).
  TTL is already 300. The SPF record lists only .29 and .226, so if mail now sends from .75, order and contact emails
  can land in spam. Host to confirm the permanent IP and fix SPF. LAUNCH-PLAN.md's .226 references are out of date.
- Not built yet: Phase 3 checkout theme, Phase 4 WooCommerce → Netlify webhook. Recommended: launch with today's
  checkout look on `shop.` (it works; phone already required) and do Phase 3 right after; set the webhook on launch day.

### Update (same night): host's email changes the plan
- The host moved the site to CCC's **own hosting account on Nov 3** (new server, 144.208.108.75). The domain kept
  pointing at the old server, whose copy became the placeholder page (the 11-30 outage). Host has pointed the domain
  at the new account. Spot check: home, products, a product page, cart, wp-login and Store API all 200.
- **DNS moves to Cloudflare (host-managed), not GoDaddy DNS:** Andre' changes the nameservers at GoDaddy to
  `alina.ns.cloudflare.com` / `rene.ns.cloudflare.com`. Host says website and email records are already there.
- Host is redoing `shop.` (+ its own SSL) and `mail.`/MX on the new account (earlier prep was done on the old server).
- info@ forwards to ejuneau@nocoxmail.com (works). The info@ mailbox itself is full (1 GB, nothing stored since
  April 2023): client's call whether to raise or clear it. Emile email routing dropped (not requested). No backup
  request needed (host backs up daily).
- To ask the host (email drafted): Cloudflare access for Andre' (or a fast turnaround on the launch DNS change), SPF for the new
  server, Netlify records set to "DNS only".

### Launch plan, simplified (Andre')
The host does everything in one go: `shop.` + SSL and mail/MX on the new account, SPF, then the WordPress address →
`https://shop.crescentcitycopper.com` and, right after, in Cloudflare: `@` A → 75.2.60.5 and `www` CNAME →
crescent-city-copper-website.netlify.app (both DNS only). WordPress address must change before (or with) the DNS
change, or Add to Cart bounces. Andre': nameservers at GoDaddy → Cloudflare now; add crescentcitycopper.com + www as
the Netlify site's domain before the host acts. When the host says done: set `WC_URL`/`SHOP_URL` → `shop.`,
`SITE_LIVE=true`, rebuild, run checks. Add to Cart is broken from the DNS change until that rebuild (minutes).

---

## 2026-12-01: Preview fixed, design refresh (Flambeaux patterns), launch prep

- Netlify was publishing the empty `claude/lucid-wright-72kdxi` branch. Created `main` (Andre's yes) and set it as the
  production branch. Netlify doesn't rebuild on push yet: relink the repo or add a build hook (open item).
- Launch safety net in `netlify.toml`: `/wp-json/*` → shop, PayPal IPN (`/?wc-api=`) proxied to shop.
- Design (Andre's feedback): real logo and favicon (fleur-de-lis) from the live site; header, mega menu, phone menu
  and footer ported from Flambeaux; Libre Caslon Text + Figtree; brick red buttons. Home: side-copy banner on the
  red-door close-up (5.jpg), catalog right under it, "Hand Made Custom Design" kept intact with the storefront photo,
  photo cards and project grid from the live media library. Facebook as an icon.
- Photo #6 (white stucco house) retouched (copper runoff stains removed); no longer the banner.
- CCC uses PayPal Standard only: no domain allow-list. Client email drafted to check IPN / Auto Return settings.

### Later the same day
- **SEO:** Search Console (via Windsor.ai) pulled. October 2026 was a one-off spike (14,411 clicks vs ~550 a month), so
  pages are judged on Oct 2025–Sep 2026 only (`docs/seo/gsc-baseline-2025-10_2026-09.tsv`). Recommendations per page in
  `docs/seo/CONTENT-CLEANUP.csv`: 14 remove (301), 47 merge (301), 11 improve, the rest keep. Pages to remove or merge
  earned 56 of 5,065 clicks. Nothing removed yet: Andre' reviews first.
- **Found and fixed:** the build was writing its own titles/descriptions. It now uses the Yoast title and description from
  WordPress for every page, post, category and product (Andre's hand-set home and category meta unchanged).
- Design: patina green + copper + ivory palette (was tan/black); home cards are Residential / Commercial / Custom; the
  brick house with the chimney cap is off the home page.

- **Cleanup approved and applied (Andre', 2026-12-01):** 61 pages/posts retired from the build
  (`lib/seo-cleanup.json`), each 301'd in `netlify.toml` to its target. Clean build: 212 old URLs = 144 built +
  68 redirected, 0 missing; 0 broken internal links. "Merge" so far means redirect only: the useful points from the
  merged posts still need writing into their target pages (content task, with the 11 "improve" pages).
- Dated prices removed in the build from /comparing-awning-prices/ (copper $300–600, aluminum $200).

- Later: home meta trimmed (build only); bylines/dates removed; installed-photo strips limited to professional photos;
  collection help section rebuilt as cards; contact form restored as a Netlify form (notifications to
  emile@joiroofing.com set in Netlify by Andre'); guest add-to-cart test on the live store passed ($1,073 = $880 + $193,
  tax 9.25%); billing phone already required at checkout.
- Gallery: 20 gallery pages consolidated into one /photo-gallery/ (On homes, Storefronts & businesses, Up close, Shop
  photos); Fine Products dropped; every old gallery address 301s to its section (`lib/gallery-consolidation.json`).

- Navy palette chosen (Andre'); home banner = full-width photo + navy headline band; home cards Residential (teal door),
  Commercial (Iron Horse), Custom (bell awning on stucco entry).
- Netlify build hook created by Andre'; URL kept in `.env` as NETLIFY_BUILD_HOOK (not committed). After each push to
  main, POST to it to rebuild the preview (pushes alone weren't triggering builds).

### What's next
1. Launch date from Andre' → launch-day host ticket. Email routing to emile@joiroofing.com: info@ forwarder (host),
   WooCommerce order email recipients (Andre'). Content pass on merge targets later (SEO tabled). Then Flambeaux treatment for collection and product pages.
2. Netlify auto-deploy fix (relink or build hook).
3. Live guest add-to-cart test (needs Andre's yes). Launch-day host ticket and date.
4. **SEO before launch** (Andre'): titles/meta, blog trim (many thin posts; no Search Console access yet, so
   connect GSC or judge by word count and duplicates), redirects, sitemap.

---

## 2026-11-30: Host prep done; live site found broken

- Host finished the prep ticket. Checked in public DNS: MX → `mail.` (A 144.208.108.226), SPF added, DKIM in place,
  `shop.` A record + SSL (wildcard cert, expires 2026-12-30). Staff mail settings: hltsrv1.peopleshostdedicated.com
  (IMAP 993 / SMTP 465). Mailbox info@ forwards to an outside address.
- For the launch-day ticket: `ftp` is a CNAME of the main domain (make it an A record to 144.208.108.226); no DMARC
  record (optional `p=none`); `www.shop` added by cPanel (harmless).
- **Problem found:** on 2026-11-30 both `crescentcitycopper.com` and `shop.` serve a single 15 KB static page (not
  WordPress). Products, cart, `/wp-admin/`, `/wp-login.php`, `/wp-json/` and the sitemaps all return 404. The store
  can't take orders. Andre' to ask the host urgently; no changes made by us.
- GoDaddy (registrar) panel showed default nameservers (ns47/48.domaincontrol.com) although the .com registry still
  listed PeoplesHost. Andre' set them back to `ns1/ns2.hlthink1.peopleshostvps.com`; registry confirmed unchanged
  (last changed 2026-06-30). DNS was never the cause of the outage.
- **Restored** (checked 2026-11-30): home, products, categories, cart, wp-login, sitemap and Store API all 200 on the
  main domain (Avada/WooCommerce). `shop.` home 301s to the main domain; `shop.` cart/product pages load. Launch prep
  with the host is done; launch itself waits for Phases 1–4.

---

## 2026-11-25: Launch plan drafted (DNS access)

**Phase:** planning ahead for Phase 5 (no live changes made).
- Andre' now has DNS access. Wrote `docs/LAUNCH-PLAN.md`: bare domain → Netlify, WordPress/WooCommerce moves to
  `shop.` on the same server, WordPress address switched first, then DNS.
- Found in public DNS: **MX points at the bare domain**, so email would break when the A record moves. Mail needs its
  own `mail.` record (and staff mail apps checked) before launch. No SPF record.
- Open: is the DNS access at the host or the registrar? Who handles email? Who runs the WordPress address change?
- **Decision (Andre'):** stick with the plan: native WooCommerce cart/checkout on `shop.`. A headless cart on Netlify,
  a Netlify proxy of the cart pages, or a hosted cart (Shopify/Snipcart) were considered and rejected: each still needs
  a WordPress address, adds risk, or replaces CCC's order system.
- Drafted the first host ticket (prep only: `shop.` subdomain + SSL, email/MX fix, SPF/DKIM, DNS zone copy, confirm
  launch-day help). Andre' to open it; launch-day ticket comes later with exact records and a date.
- Next is unchanged: Design canvas, add-to-cart test (with Andre's yes), Phase 1.

---

## 2026-11-04: Session 3 (continued): Phase 2 front-end build

**Phase:** Phase 1 signed off → Phase 2 (front-end build) done to preview stage

### Decisions (Andre')
- Canvas is final enough to build and go live with. **All content stays** (pages, posts, products).
- SEO content clean-up (merge / redirect overlapping pages and posts) **after launch**, as its own step. Recommended:
  launch with every address unchanged, so only one thing changes at a time.

### What was done
- Eleventy site built from the approved design, reusing Flambeaux's code (data readers, content cleaner, add-to-cart
  form, photo viewer, redirects pattern). 216 pages: home, 6 category pages, 42 product pages, 63 content pages
  (21 of them galleries), 91 blog posts (+ paginated blog index at `/copper-blog/page/N/`), project gallery,
  all-products page, HTML sitemap, search, 404, robots.txt, sitemap.xml.
- **Product options**: read from the public product pages (no read-only key in this session); field names and values
  match the Phase 0 scan exactly for all 42 products. Labels tidied in the build only (`lib/labels.js`), e.g.
  "60wX24h ADD" → "60w × 24h", "(Medium) up to 24W x 34L x 24H +" → "Medium, up to 24w × 34l × 24h".
  Nothing is pre-selected (same rule as Flambeaux); single-choice options are pre-ticked.
- Bracket style placeholders in the design now show the real bracket photos from the product descriptions.
- **Add to cart tested without touching the live cart** (request intercepted in the browser): it sends
  `add-to-cart`, `product_id`, the exact `addon-…` fields and `quantity`, as the live form does. Live guest-cart test still
  needs Andre's yes.
- Broken PDF links on the live site today (`/images/pdf/VENT-*.pdf`, an old `.aspx` link) point to the same files in
  `/wp-content/uploads/` on the new site.
- Old links inside page and blog text (`.htm` pages, `/_catalog_…`, `/copper-awnings/<product>/` etc., many 404 today)
  now 301 to the right page. Product lines no longer sold (fire pits, finials, rain chains…) → `/products/`.
- Page/post clash: the page keeps `/copper-dryer-vents/`, the post moved to `/copper-dryer-vents-blog/`.
- 4 empty pages not built, 301 instead: `/interior/` → `/`, `/shop-full-width/` and `/featured-product/` → `/products/`,
  `/permanent-metal-awnings-make-the-most-sense-…/` → `/permanent-awnings/`. `/sitemap/` is now a real sitemap page.
- Category pages are indexable (fixes the Yoast noindex) once `SITE_LIVE=true`. Until then every page is noindex and
  sends no tracking. GA4 `G-CYBQ830BGC` and Meta Pixel carried over; the dead UA tag dropped.
- Structured data: HomeAndConstructionBusiness (no fake opening hours), Product, BlogPosting, CollectionPage.

### Checks
- `npm run check:urls`: 212 old URLs → 205 built, 7 redirected, 0 missing.
- `npm run check:links`: 213 pages, 0 broken internal links.
- Playwright at 1280 and 390 px, 13 page types: no horizontal scroll; layouts match the design. (Some photos failed in
  local tests only because the live server throttles rapid loads; on Netlify every WordPress photo goes through
  Netlify Image CDN, which fetches each once and caches it.)
- Lighthouse 12.6.1 (local server, 1 run; Phase 0 median in brackets): home mobile 98 (62), LCP 2.3 s (9.0 s);
  collection mobile 97 (84); product mobile 95 (67), LCP 2.9 s (6.0 s); desktop 99–100 (95–97); accessibility 100.
  SEO 61 only because the preview is noindex on purpose.

### Wording I chose where the design had [TBC] (please confirm or correct)
- Shipping: "Checkout charges $0 for shipping. After you order, we contact you with a shipping quote based on the
  item's size and where it's going."
- Lead time: "Built to order. Shipping, pricing and lead times can change with the availability of raw materials,
  so please call to confirm before you order." (no week numbers until CCC gives them)
- Green Products line on home: "Copper is fully recyclable and can be reused without losing its integrity. Recycling
  it takes only 15% of the energy needed to produce new copper." (from the current Green Products page)
- Gallery "neighborhood" captions, author names and "[Confirm…]" items from the design were left out rather than invented.
- Product page "See it installed" uses the matching series gallery when one exists (150, 250, 300, 700, 900, 1000);
  otherwise it's titled "Copper awnings, installed" (no 100 Series gallery exists).

### What's next
1. Andre': connect this repo to a new site on SWM's Netlify team (build `npm run build`, publish `_site`), branch
   `claude/gracious-thompson-ejubat` or main after merge. Set `WC_URL` and `SHOP_URL` = `https://crescentcitycopper.com`.
   Review the netlify.app preview.
2. Andre's yes for one guest add-to-cart test on the live site (no order; cart emptied after).
3. Phase 3: checkout-side theme for cart / checkout / My Account.
4. After launch: SEO content clean-up (overlapping pages and posts).

### Open questions
- Confirm the shipping and lead-time wording above (and real lead times, if CCC wants them shown).
- 700 Series: the Bracket list still contains two size surcharges ("66w × 20d +$250", "72w × 20d +$450"). Shown as-is
  (prices are not ours to change). Client to confirm.
- Plumbing stack price (pending, client). "Right Angle Copper Wall Vent" description said "$216.00 Each" while the price
  is $238: the build hides that stale line, the real price shows.
- Read-only key in the environment settings would make Netlify builds faster (about 5 minutes now) and add weights.
- Copper Gutters is filed under Chimney Caps in WooCommerce; the new site shows it as a quote page and leaves it out
  of the Chimney Caps grid.

---

## 2026-11-04: Session 3: design pulled into the repo

**Phase:** Phase 1 (design) wrapping up, ready for Phase 2 (build)

### What was done
- The design finished in a claude.ai chat (canvas "Crescent City Copper — Website Redesign",
  https://claude.ai/artifact/44whgnwuUaxMJzDwhrMT3b) was copied into `design/`: the canvas index, all 12 artboards
  (home, collection, product, guide, blog post, gallery, each desktop + mobile) and its 29 images.
- `design/README.md`: which artboard becomes which page template, the colors and type as drawn, and the placeholders
  still to fill.
- Nothing on the live site was touched.

### What's next
1. Andre' confirms this canvas is the final, approved version (it was last saved 2026-11-03).
2. Fill the placeholders (lead times, neighborhoods for gallery photos, Green Products line, blog details).
3. Content plan sign-off (which pages and posts stay, merge or redirect), then Phase 2: Eleventy build from `design/`.

### Open questions
- Is the canvas final, or are changes still coming in the chat? (If so, re-pull before the build starts.)
- Earlier open questions (plumbing stack price, 700 Series brackets, out-of-stock awnings, category noindex) still stand.

---

## 2026-11-04: Agenda item added

- **Client request (via Andre'): checkout must have a place for the customer's contact phone number.** Plan: WooCommerce's
  built-in billing phone field, set to required (checked during the add-to-cart test; the switch is a live setting change
  and needs Andre's yes), plus CCC's own number shown on cart and checkout. Recorded under Phase 3 in CLAUDE.md; can be
  switched on before Phase 3 if Andre' wants it sooner.

---

## 2026-11-03: Session 2: read-only key, Phase 0 finished (except cart test)

**Phase:** Phase 0 (discovery, read-only)

### What was done
- Andre' sent two WooCommerce keys in chat (read-only, and read & write). The **read-only** pair is in `.env` (git-ignored)
  and was confirmed read-only (WooCommerce refused a write). The read & write pair was **not stored or used**.
- New `scripts/discovery-rest.mjs` (GET only, no customer details): plugins and versions, PHP, theme, options storage,
  shipping, payments, tax, coupons, customer role counts, order counts. DISCOVERY.md sections 1–4, 8 and new 9 updated.

### Key findings
- PHP 8.0.30 (end of life). Avada 7.16.2 with 8 outdated WooCommerce template overrides.
- WooCommerce Product Add-ons 3.0.13 (latest 8.4.6). YITH and PPOM options plugins are installed but unused.
- Shipping: only "Call for Shipping Rates" ($0 at checkout; FedEx off). Payments: PayPal Standard only. LA tax 9.25%.
- 651 orders total, 26 in the last 12 months; guest checkout; no coupons.
- Copper Gutters is filed under Chimney Caps.

### Design (end of session)
- Design happens the Flambeaux way: in a **new claude.ai Design canvas** (outside this repo), then the approved canvas is
  pulled into `design/`. Wrote `docs/DESIGN-BRIEF.md` (paste-ready prompt, facts, products, photo rules) and
  `docs/LARGE-PHOTOS.csv` (27 project photos at 1,200 px+, all awnings).
- New open items for the design: lead time, shipping wording, customer service days, vector logo.

### What's next
0. Andre': start a Design canvas with docs/DESIGN-BRIEF.md (artboards: home, collection, product, guide, blog post, gallery).
1. Andre's yes for the one guest add-to-cart test on the live site (no order; cart emptied after).
2. Andre': delete the read & write key in WooCommerce (it was shared in chat; a new one can be made in Phase 4 if needed).
   Add the read-only pair to the cloud environment settings so it survives new sessions (and later to Netlify).
3. Optional: Redirection export (CSV).
4. Then Phase 1: product page design and content plan.

### Open questions
- Shipping wording for product pages ("Call for Shipping Rates" today): client to confirm.
- Lead time for standard and custom items; customer service days; a vector logo (client).
- Plumbing stack price (pending, client). 700 Series bracket list with size surcharges (client).
- Deactivate YITH and PPOM (unused)? Update Product Add-ons (5 major versions behind)? Each needs Andre's yes.
- Should the 3 out-of-stock awnings and the Copper Gutters info product stay?
- Fix the category noindex in Yoast now (live change) or at launch?

---

## 2026-11-02: Session 1, continued: Andre's answers, plan without staging

**Phase:** Phase 0 (discovery, read-only)

### Decisions (Andre')
- **No staging site.** Plan adjusted (CLAUDE.md, DISCOVERY.md): read-only WooCommerce key on the live site; option label
  clean-up done in the build (label map), not in WordPress; any live WordPress change approved one at a time.
- **No contractor/trade pricing** or role discounts.
- **No larger product photos.** Design shows them at real size; gallery/project photos (some 1,200 px+) for big imagery.
- **No client word list**: SWM defaults apply.
- **2 Piece Copper Plumbing Stack price: PENDING** (client to confirm; no change until then).

### What's next
1. Andre': create a WooCommerce REST key with **Read** permission on the live site and add it to the cloud environment
   settings (WC_CONSUMER_KEY / WC_CONSUMER_SECRET). Optional: export the Redirection plugin's redirects (CSV).
2. Andre's yes for one guest add-to-cart test on the live site (no order; cart emptied after).
3. Then Phase 1: product page design and the content plan.

### Open questions
- Plumbing stack price (pending, client). 700 Series bracket list with size surcharges (client).
- Should the 3 out-of-stock awnings and the Copper Gutters info product stay?
- Fix the category noindex in Yoast now (live change) or at launch?
- Who else manages WordPress (WPMU DEV Hub Connector, Jetpack migration plugin)?

---

## 2026-11-02: Session 1: project set-up and Phase 0 discovery (public sources)

**Phase:** Phase 0 (discovery, read-only)

### Decisions
- Andre': rebuild crescentcitycopper.com "same routine as Flambeaux": redesign and content clean-up, WooCommerce stays
  for orders. Architecture carried over from Flambeaux in CLAUDE.md, to confirm at the end of Phase 0.
- Build lives in this repo (`Saltwater-Marketing/Crescent-City-Copper-website`).

### What was done
- CLAUDE.md project brief, `.gitignore`, `.env.example`.
- `scripts/discovery.mjs` (copied from Flambeaux, pointed at CCC) and new `scripts/scan-product-options.mjs`
  (reads the option dropdowns from every public product page). Raw data in `docs/discovery-data/`.
- `docs/DISCOVERY.md` (everything visible without admin access) and `docs/URL-INVENTORY.csv` (212 URLs).
- Lighthouse baseline (mobile/desktop, 3 runs each) for home, Copper Awnings category, 100 Series awning, cart.
- Nothing was written to the live site (all requests were page reads; no cart test on live).

### Key findings
- 42 products, 6 categories; options are WooCommerce Product Add-ons, same as Flambeaux, so the form handoff should carry over.
- Avada theme ships ~1.2 MB inline CSS per page. Few third-party scripts (GA4, dead UA tag, Meta Pixel).
- Option/price issues: 700 Series bracket list has size surcharges; Copper Plumbing Stack base $49 but every size adds $60+.
- All 6 category pages are noindex (Google told to skip them). Product photos are 500 px wide at most.
- 73 pages + 91 posts with lots of overlap; `/copper-dryer-vents/` page/post collision.

### What's next
1. Andre' reviews DISCOVERY.md and confirms the carried-over architecture.
2. Andre' arranges staging + application password + read-only WooCommerce key (cloud environment settings).
3. With access: finish Phase 0 (full plugin list, PHP, roles/discounts, payments/shipping, cart handoff test on staging).
4. Then Phase 1: product page design and the content plan (keep / merge / 301 for pages and posts).

### Open questions
- Does CCC have trade/contractor pricing or customer roles?
- Correct prices for the 2 Piece Copper Plumbing Stack and the 700 Series bracket options (client).
- CCC brand rules (words to use/avoid), design reviewer on the client side, lead times and shipping policy to state.
- Who else manages WordPress (WPMU DEV Hub Connector, Jetpack/wpcom migration plugin are present)?
- Can the client supply larger product photos (originals or new shoot)?
- Fix the category noindex in Yoast now (live change, needs Andre's yes) or wait for launch?
- Should the 3 out-of-stock awnings (500, 600, 800 Series) and the Copper Gutters info product stay?
