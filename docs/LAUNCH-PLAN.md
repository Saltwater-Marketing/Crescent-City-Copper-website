# Launch plan: new site live, WooCommerce stays

Drafted 2026-11-25 (Phase 5 plan, written early because Andre' now has DNS access). Nothing here is done yet.
Every step that touches DNS or the live WordPress site needs Andre's yes on the day.

## The pattern (confirmed: same as Flambeaux)

| Address | After launch | Serves |
|---|---|---|
| `crescentcitycopper.com` | Netlify | The new Eleventy site: home, collections, products, guides, blog |
| `www.crescentcitycopper.com` | Netlify | 301 to the bare domain (as today) |
| `shop.crescentcitycopper.com` | Current server (`144.208.108.226`) | WordPress + WooCommerce: cart, checkout, My Account, wp-admin, Store API |

WordPress and WooCommerce stay on the same server, with the same database, orders, customers and plugins. Only
WordPress's own address changes (from the bare domain to `shop.`), and the bare domain is pointed at Netlify.

## What DNS shows today (public lookup, 2026-11-25)

- Nameservers: `ns1/ns2.hltsrv1.peopleshostdedicated.com` (DNS is run by the web host).
- `crescentcitycopper.com` A → `144.208.108.226` (the WordPress server). `www` CNAME → bare domain.
- **MX → `crescentcitycopper.com` itself.** Email is handled by the same server, and the mail record points at the
  web address. If we only moved the A record, email would follow it to Netlify and stop arriving. This must be fixed
  before launch (step 2).
- No SPF/TXT records. `shop.` does not exist yet.

Recommendation: keep DNS at the host and change individual records. Moving DNS to Netlify or Cloudflare adds a second
move (every record copied) for no gain on launch day.

## Before launch: SEO (Andre', 2026-12-01: "before we launch we need to handle the SEO")

Not done yet. Remind Andre' before setting a launch date. Covers: titles/meta per page, the content list (rewrite / merge /
redirect / keep with Search Console clicks), redirects for every old URL Search Console shows, sitemap submit, and the
category noindex fix taking effect with `SITE_LIVE=true`.

## Before launch (can be done weeks ahead; nothing visible changes)

1. **Create `shop.crescentcitycopper.com`**: DNS A record → `144.208.108.226`, and ask the host to add it to the
   hosting account with an SSL certificate. Until launch, WordPress just redirects it to the bare domain. Harmless.
2. **Separate email from the web address.** Ask the host to confirm how mail is set up, then:
   - add `mail.crescentcitycopper.com` A → `144.208.108.226` (if not already there),
   - change MX from `crescentcitycopper.com` to `mail.crescentcitycopper.com`,
   - check every staff mail app (phones, Outlook) uses `mail.crescentcitycopper.com` as the incoming/outgoing server,
     not the bare domain. Any that use the bare domain stop working at launch.
   - Wait 48 hours and send test emails in and out.
3. Export every DNS record (screenshot or zone file) as the rollback reference.
4. Redirection plugin export (CSV) → `netlify.toml`.
5. Phase 3 checkout theme ready; Phase 5 test plan written; full WordPress backup taken by the host.
6. 1–2 days before: lower the TTL on the bare-domain A record and `www` to 300 seconds (5 minutes), so the switch and
   any rollback spread quickly.

## Launch day (order matters; pick a quiet weekday morning, about 1 hour)

1. Fresh backup of WordPress files and database.
2. **WordPress address → `https://shop.crescentcitycopper.com`** (Settings → General, both fields, plus a database
   search-and-replace of old links, ideally run by the host). Switch on the Phase 3 theme. From this moment the old
   site still works, just under `shop.`.
3. **Netlify:** add `crescentcitycopper.com` and `www` as the site's domains.
4. **DNS:** bare-domain A record → Netlify's load balancer `75.2.60.5`; `www` CNAME → `<site>.netlify.app`.
   Netlify issues the SSL certificate once DNS resolves (minutes to an hour).
5. Netlify redirects already in `netlify.toml`: `/cart/`, `/checkout/`, `/my-account/`, `/wp-admin/`, `/wp-login.php`,
   `/wp-json/*` and the PayPal callback (`/?wc-api=...`) → same path on `shop.`, so old bookmarks and PayPal's
   payment notices still reach WooCommerce.
6. On `shop.`: browsing pages (products, categories, posts) 301 to the bare domain, so Google indexes only the new site.

Why WordPress moves first: if DNS moved first, the new site's Add to Cart would send shoppers to a WordPress that still
thinks it lives on the bare domain and bounces them back to Netlify.

## Checks right after

- Add to cart from 3 product pages with options; options and price carry into the `shop.` cart.
- One real test order end to end (PayPal), then refund/cancel; order email arrives; phone field required at checkout.
- My Account login and password reset; wp-admin login.
- Every URL in `URL-INVENTORY.csv` returns 200 or 301; GA4 Realtime and Meta Events show visits; PageSpeed on the live domain.
- Email in and out still works.
- Re-point anything tied to the old address: WooCommerce → Netlify rebuild webhook, Store API URL in Netlify settings,
  Google Search Console (add `shop.` property), WPMU DEV Hub / Jetpack connections, PayPal account IPN setting if set.

## Rollback (about 10 minutes)

DNS A record back to `144.208.108.226`, WordPress address back to `https://crescentcitycopper.com`, old theme back on.
Possible because the TTL is low and nothing in WooCommerce data changes.

## Afterwards

The old server is not retired; it becomes the shop. The Avada front-end pages simply stop being reached. Watch Search
Console and Netlify for 404s for two weeks and add redirects for anything missed.

## Open questions

- Is Andre's DNS access the host's DNS panel or the domain registrar? (Changes are made where the nameservers point:
  today, the host.)
- Who hosts email, and what server name do staff mail apps use?
- Does the host run the WordPress address change and search-replace, or do we (WP-CLI)?
