# MetalRate Sync — TODO

Single source of truth for what's left. Cross-linked with [architecture.md](architecture.md) (full narrative/decisions) — this file is the flat checklist to work off of. Slash items as they're done, don't delete them (keep the record).

Last updated: 2026-10-20 — **backend migrated to a new Railway account after the old plan lapsed (see section below).** Previously 2026-08-05: **app approved and live on the Shopify App Store.** Two review bounces fixed and confirmed live in between (bounce #1: plan-change navigation, 5 attempts; bounce #2: 6 real bugs including a still-open Shopify framework bug worked around). Marketing site updated to match reality post-launch.

---

## 🚨 2026-10-20 — backend migrated to a new Railway account (see architecture.md for the full story)

- [x] Backend redeployed on the new account, fresh database, all 5 migrations applied, root `200`. New domain `https://metalrate-sync-app-production-5235.up.railway.app`. Shopify config released as `ounce-metalrate-sync-9`.
- [ ] **Open your app once on the test store** (and the paying store must too) so sessions are re-created. Until a store does, its storefront ticker stays hidden and auto-syncs don't run.
- [ ] **Rotate `METALPRICEAPI_KEY` and `SHOPIFY_API_SECRET`** (both pasted into chat during the migration), then update the new Railway service variables and redeploy.
- [ ] Delete `Chrome Passwords.csv` from Downloads (plaintext password export).
- [x] Sri Sathvik Silvers' refund request (paid charge `gid://shopify/AppSubscription/75703582889`) **closed 2026-10-23, fully refunded.** Sequence: offered 50% refund plus a $15 credit; they asked for a full refund; the remaining $15 was then refunded from Partner Dashboard. Subscription was already cancelled on 18 Oct, so nothing further bills. Lesson: the app was down 15-20 Oct, which covered their whole paid window, so holding out was always weak ground. Keep the backend monitored so this doesn't repeat.
- [ ] Delete the OLD Railway project once everything is confirmed healthy (its Postgres volume is the only copy of old data).
- [ ] Optional: custom domain `app.metalratesync.com` so a future host move needs no Shopify config change.
- [ ] Commit the uncommitted backend work (SKU fix, `ticker-embed.liquid`, `ticker.js`, new `shopify.app.toml` URL).

---

## 📡 2026-11-18 — rate provider (MetalPriceAPI) is on the Free plan: daily data, 100 requests/month

- Measured: production key works for USD and JPY base currencies; `/v1/usage` (free to call, does not use quota) shows **plan Free, used 2 of 100** on day 18, and those 2 were my own test calls, so the app made no provider calls this period. The app only calls the provider when someone loads a page that needs rates, so an idle app costs nothing.
- Docs (metalpriceapi.com): **Free = daily updates**, Essential $5/mo = 1,000 req/mo with 30-minute updates, Basic $12 = 10,000 req/mo with 10-minute updates.
- [ ] **Before any customer relies on intraday prices, move to Essential ($5/mo).** On Free the provider value changes once a day (the timestamp we saw was the previous day's 23:59 UTC), so "automatic sync up to 5x a day" on Pro reprices to the same number most runs. Marketing says "live rates" and Pro sells on sync frequency, so this is a claim-accuracy issue, not just cost. First trial likely to convert: goldglowchannel (trial ends about 2026-11-24).
- [ ] If staying on Free for now: set the `RATE_TTL_MINUTES` Railway variable to `1440` (24h). Today's 480 (8h) spends ~3 calls/day/currency (~90/month, nearly the whole quota for ONE currency) to re-fetch a value that only changes daily. 24h is ~30/month/currency. Trade-off: new daily values are picked up up to a day later. Needs a redeploy of the service variable; not done yet.
- [ ] Add logging on the silent provider-failure fallback in `rates.server.ts` (still open since 2026-08): if the quota runs out the app quietly serves stale rates.
- Note: the earlier "quota could run out" warning (2026-11-18, same day) overstated today's risk. Current usage is ~0; it only becomes real as active stores and currencies grow.
- `/v1/usage` could back a small health check: alert at 80% of quota.

---

## 🔎 2026-10-24 — SEO / App Store ranking (measured, see architecture.md)

Measured today: App Store search position for our app. **#1 only for our own brand ("metalrate"); NOT in the top 24 for "gold price sync", "gold price", "spot price", "metal price", "jewelry pricing".** Lighthouse (local, v13.5): mobile 89/96/100/100, desktop 97/96/96/100 (performance/accessibility/best-practices/SEO). 0 reviews on the listing.

- [x] **Listing copy edited and CONFIRMED LIVE 2026-10-25** (intro, details, features verified on the public page; stop-loss bullet was dropped and the ticker bullet added; no visible review delay). Original item: paste the new subtitle, intro, details, features and the 5 search terms from [research/listing-update-2026-10-24.md](research/listing-update-2026-10-24.md). CORRECTION to the earlier advice: Shopify requirement 4.4 says not to put keywords in the subtitle for search; keywords go in the 5 search terms. Keep the app name.
- [x] **Website copy fixed 2026-10-24** (not yet committed/pushed): removed every "matched by SKU" claim, added a storefront-ticker section, docs section, and two FAQs ("Do I need SKUs?", "Can I show live prices on my storefront?"), tuned the meta description. **Listing copy still needs you**: the listing's own feature bullet still says "matched by SKU". Corrected copy that fits Shopify's character limits is in [research/listing-update-2026-10-24.md](research/listing-update-2026-10-24.md).
- [ ] **Reviews**: 0 reviews is the biggest ranking and conversion gap. Ask real, active users only, after real use; never incentivize (Shopify rule). Competitors in this niche have 1-10 reviews, so even 3-5 real ones would put us ahead.
- [x] **Website content, 2 posts written 2026-10-24** (not yet pushed): /blog, "How to update gold prices on Shopify automatically", "How to price jewelry by weight on Shopify"; added to the sitemap. A third post is optional.
- [x] **New screenshots uploaded 2026-10-25** (user-reported; image content not independently checked). Original item: 4-6 images at 1600x900; the ChatGPT prompt and per-image briefs are in [research/chatgpt-listing-images-prompt.md](research/chatgpt-listing-images-prompt.md). Rules: no pricing/reviews/outcome claims, no personal data, no browser chrome.
- [x] Link-in-text accessibility fixed (the new ticker note link now underlined). Also fixed an existing mobile bug: /docs scrolled sideways on phones because the weight-units list could not wrap. Mobile speed score varies between runs (89 in one, LCP breakdown in another showed under 1s), so no speed change was made.
- [ ] **Fix the truncated search-result title tag / subtitle & stale screenshots (still live as of 2026-11-27)**: the live listing's app card subtitle is still `Automatic pricing from live gold, silver, platinum, and pallad` (62 chars, truncated mid-word in `<title>`), only the 4 old screenshots exist (no Preview/History/Ticker), `App Documentation` points to `/#features` instead of `/docs`, and plans show lowercase `starter`/`pro`. Fix in Dev Dashboard using [research/listing-update-2026-10-24.md](research/listing-update-2026-10-24.md).
- [x] **Website SEO & app-truth overhaul completed (2026-11-28, commits `9e7df61`, `1e49b5d`, `8c896df`)**: fixed security headers, sitemap, compressed hero/logo PNGs, removed sitewide `SoftwareApplication` + 5 mismatched/hidden `FAQPage` schemas + fixed 2 broken `BreadcrumbList` URLs, wired full nav/footer across all 20 routes (0 orphan hubs), aligned all app-truth claims (`write_products` + `write_app_proxy`, `/ ozt` ticker, 7 fixed presets, `variant_id` CSV, batched `productVariantsBulkUpdate` + Bulk Ops >2,000), updated 2026 competitor facts (`Gold Feed` $50/3.5★, `Metal Updater` 3.6★, `nFusion`, `JewelSync`, `MetalIQ`, `KaratSync`, `Red Fox`, `GoldPricer`), and expanded all blog/vs/guide/feature pages (`1,501–1,544` words on articles, `0/0/0/0` on `page_checks.py` across all 20 routes).
- [x] **Re-measured App Store & Google SERP baseline (2026-11-27)**: Shopify App Store `#1` `metalrate`, `#2` `metalpriceapi`, `#8` `bullion`, `#12` `metal price`, `#13` `spot price`, `#19` `jewelry pricing`, `#26` (`#22` organic) `gold price`, absent top 24 on `gold price sync` & `bullion price`. Google SERP: `#3` for `best shopify app for live gold rates` (`/vs/best-shopify-gold-rate-apps`). Ahrefs Keyword Generator hit Cloudflare Turnstile; Semrush MCP had 0 API units; free Google Autocomplete captured.

---

## 🐛 Bugs — found 2026-07-24 on the live dev store, FIXED same day

- [x] **B1 — History "Details" appeared to do nothing. Actually fixed this time, deployed and verified live.** Root cause was two layers: (1) the run-details section rendered *below* the Runs table, so on a run list long enough to fill the screen it was there but off-screen; (2) even after reordering it above the table, React Router doesn't reset scroll position on a same-route search-param navigation, so clicking Details partway down a long list still left the viewport looking at the wrong part of the page. Fixed both in [app.history.tsx](metalrate-sync/app/routes/app.history.tsx): reordered the details section above Runs, added `scrollIntoView` on open, added a "← Back to all runs" control (there was no way to dismiss it before), and an explicit "Run not found" banner for a bad run id (defensive, was previously silent). **First redeploy attempt (2026-07-24) missed this fix entirely** — confirmed live via curl that the old placeholder text was still being served, meaning the redeploy that ran had happened *before* this commit was pushed. Redeployed again for real (`railway up`), confirmed live via curl (placeholder gone, real copy showing). Note: a run where every row was `no_change` will correctly show an *empty* details table — no_change rows never get a `SyncRunItem` row, so there's nothing to display for that specific run. That's expected, not a bug. **Still needs your click-through to fully confirm** — I can't test the embedded admin UI myself.
- [x] **B2 — verified already safe, no code change needed.** `isChangeBelowThreshold` floors the comparison at `Math.max(0.005, minChangeAmount)`, so an exact 0.00% diff is always classified `no_change` regardless of the formula's threshold setting (even 0). Proved with a real script: pure-math check on the exact value from the user's screenshot (139178.99 → 139178.99), a float-noise case, and an end-to-end `applyPreviewedRows` call with a `no_change` row confirming **zero** `admin.graphql` calls happen and `updatedCount` stays 0. The Apply button is also independently disabled client-side (`app.sync.tsx`) when there's nothing actionable. Two independent layers, both confirmed — not a live bug.
- [x] **B3 — leftover template placeholder on the public root route, fixed and confirmed live.** `app/routes/_index/route.tsx` (the bare, non-embedded landing page a reviewer or a merchant typing the raw Railway URL directly would hit) still had the untouched Shopify template copy ("A short heading about [your app]", "Product feature. Some detail...", etc). Replaced with real MetalRate Sync copy (heading, tagline, 3 real feature bullets) — kept the functional shop-domain login form as-is, that part was never placeholder. Confirmed live via curl 2026-07-24 (placeholder string gone, real copy present).

## 🐛 Bugs & loopholes — audit #2 (2026-07-19) — FIXED same day

Fresh audit pass after all audit-#1 fixes shipped. Full detail per finding in [research/code-audit-2026-07-19.md](research/code-audit-2026-07-19.md). Fix pass verified with an 8-assertion snapshot round-trip test against the real DB; typecheck + build clean.

**Quota-burn class (the "preview & sync drains the limit" question):**
- [x] Q1 — single-flight lock added to `getRates`: concurrent page loads now share one in-flight provider call
- [x] Q2 — Settings save only busts the rate cache when provider/key/city/currency actually changed
- [x] Q3 — rate TTL floor raised 1 → 15 minutes (server-side clamp + UI min)
- [x] Q4 — scheduler tick capped at 3 concurrent shop syncs; overflow shops picked up next tick
- [x] Q6 (found 2026-07-19, after Q5 shipped) — `scheduleInterval` was still a free-form merchant field (min 15) even after Q3 locked the rate TTL — nothing stopped a merchant setting automatic syncs to every 15 minutes (96 real Apply cycles/day against their own Shopify Admin API, and later a way to bypass the "2x/day Starter, 5x/day Pro" plan design by self-selecting unlimited). **Fixed**: removed the field entirely, sync frequency is now server-controlled (`SCHEDULE_INTERVAL_MINUTES` env var, default 720 = every 12h), Settings shows it as read-only text.
- [x] Q5 — **shipped 2026-07-19 (evening)**: app-owned key (`METALPRICEAPI_KEY` env var — only the operator can change it, on Railway's dashboard), **global rate cache** keyed (metal, currency, city) shared by all shops, server-controlled TTL (`RATE_TTL_MINUTES` env var, default 480, floor 15 — merchants can't touch it), single-flight per (currency, city). BYO key field + TTL field removed from Settings; `rateApiKey`/`rateTtlMinutes` columns dropped (migration `20260719150000`). No merchant action can trigger provider API calls beyond one fetch per TTL per (currency, city) — the quota class is structurally dead. Remaining piece for later: plan-gated manual refresh counts (needs billing/plans to exist first).

**Product-safety:**
- [x] P1 — demo rates now loudly gated: warning banner on Preview, two-click "Really apply DEMO prices?" confirm on Apply, warning banner when scheduling is on with mock provider. (Hard block deferred to launch when the app-owned live key exists — mock stays the dev/reviewer path for now.)
- [x] P2 — full server-side numeric validation on formula save (empty purity no longer coerces to 0 and zeroes prices; NaN/negative rejected with clear messages) + weight input validation on product save
- [x] P3 — Apply no longer trusts the client: preview stored server-side (`PreviewSnapshot` table, new migration), Apply sends just a snapshot id, staleness checked against server-stored timestamps, snapshot deleted after apply (double-apply becomes a clean error)
- [x] P4 — `shop/redact` now also wipes `PreviewSnapshot`, `BulkCatalogJob`, and `Session` rows

**Scale (10k-SKU pitch):**
- [x] S1 (payload half) — Apply request is now a few bytes regardless of catalog size (same fix as P3)
- [x] S1 (UI half) — preview table shows first 250 rows + "Show all N" button; Apply always covers everything (works off the server snapshot, not the visible rows)
- [x] S2 — bulk catalog JSONL now parsed as a stream instead of buffering the whole file in memory
- [x] S3 — History details now show "first 500 of N" when a run exceeds the cap

**Cosmetic:**
- [x] M-a — manual rates now tagged with entry currency; base-currency change surfaces a clear "re-enter rates" error instead of silently relabeling
- [ ] M-b — `lastPrice` from client hidden field, can be stale — **re-checked 2026-07-24, still accurate, no regression.** Grepped `app.products.tsx`: `lastPrice` is still set straight from `form.get("currentPrice")` on both the update and create branches. Still deliberately deferred — next sync self-corrects it, and fixing it properly means an extra Admin API round-trip on every single variant save just to read back the live Shopify price first. Not worth the cost for a value that's cosmetic (display only) and self-heals.
- [ ] **Prisma major version available (found 2026-07-24 in Railway deploy logs): 6.19.3 → 7.9.0.** Not urgent, not broken — the running app works fine on 6.19.3, this is just Prisma's own update nag printed to the deploy log every boot. Deliberately **not** doing this now: a major-version bump this close to App Store submission is exactly the kind of unforced-error risk to avoid (breaking changes are likely, see [pris.ly/d/major-version-upgrade](https://pris.ly/d/major-version-upgrade)). Do as its own dedicated pass — same treatment as L1 — after submission, not during review prep.

## 🐛 Bugs — CLOSED (audit #1, 2026-07-18)

All 18 findings resolved 2026-07-18/19 (commit `c9f497e`) — see architecture.md "Code audit fix pass" for exact detail on each.

- [x] H1 — rate-cache freshness loop could burn the whole API quota
- [x] H2 — scheduler + expired offline tokens (circuit breaker added)
- [x] H3 — preview/apply price drift (approved price is now guaranteed on Apply)
- [x] H4 — hardcoded SQLite path (fixed during Railway deploy)
- [x] M1 — city choice wiped on wrong-provider save
- [x] M2 — History run totals didn't reconcile
- [x] M3 — weight-unit input trap (11.66x price risk)
- [x] M4 — product search hammered Admin API (debounced now)
- [x] M5 — bulk import unbounded file read + duplicate-row distortion
- [x] M6 — uninstalled shop kept scheduler grinding for 48h
- [x] M7 — CSV export formula-injection guard
- [x] L3 — brittle duplicate-name detection (now uses Prisma error code)
- [x] L4 — dead remove-variant action (wired up to a real button)
- [x] L5 — route-nesting landmine on export-csv (renamed)
- [x] L6 — dev-machine scheduler fired real syncs while coding (guarded)
- [ ] L1 — money stored as Float, not Decimal — **deliberately deferred**, see architecture.md, do as its own dedicated pass before real transaction volume, not urgent
- [x] L2 — rate-provider API key in URL/plaintext — **resolved by the Q5 architecture (shipped 2026-07-19)**: this was about the old per-merchant BYO-key model; that field no longer exists. The one remaining key (`METALPRICEAPI_KEY`) lives only in a server-side env var, and the URL it's embedded in is only ever constructed inside a server-to-server `fetch` call — never sent to or visible from the browser, never logged with a specific merchant attached to it. The exact resolution this item's own note predicted.
- [ ] L7 — scheduler is single-instance only — fine at current scale, revisit only if Railway scales to multiple replicas
- [x] L8 — Preview loader triggers rate fetches — resolved in practice by the H1 fix, no action needed (checkbox was just never flipped — the note already said this was done)

---

## ✅ Billing, plan enforcement & rate limiting — CODE DONE (2026-07-22)

Full build per explicit instruction ("no loophole and bugs which lets end user misuse anything at all"). Full narrative in architecture.md "Billing, plan enforcement & rate limiting". Flat summary:

- [x] Plan detection off Admin GraphQL (`currentAppInstallation.activeSubscriptions`) — no Partner API, no new credentials. [billing.server.ts](metalrate-sync/app/services/billing.server.ts).
- [x] Loader-side gate on `app.tsx` — no active plan redirects to Shopify's hosted plan-selection page (iframe-safe).
- [x] Action-side gate (defense in depth) on every mutating route: formulas, settings, products, sync, bulk import. A `fetcher.submit` to an already-mounted page doesn't rerun the loader, so this is the real security boundary, not just the loader redirect.
- [x] SKU cap enforced: 800 for Starter, unlimited for Pro. Both the single-variant save and bulk CSV import paths enforce it (import reports which SKUs matched but weren't turned on due to the cap).
- [x] Auto-sync frequency is plan-derived, not merchant-settable: Starter 720min (2x/day), Pro 288min (5x/day). Scheduler re-derives the live interval every tick and immediately disables scheduling if a shop's subscription lapses (not just after the 5-failure circuit breaker — a lapsed sub isn't a transient error).
- [x] Settings UI shows real plan tier, SKU usage, and an upgrade link.
- [x] Verified end-to-end with a mocked-admin script against the real DB (isolated shop key, cleaned up after) — tier parsing, redirect targeting, action gate shapes, and the exact SKU-cap boundary (799 seeded + 3 new → exactly 1 enables, 2 correctly capped). All passed.
- [x] Manual Preview & Sync deliberately left **unlimited** — confirmed decision, it's been cache-only since Q5 and can't drain the rate-provider quota, so a refresh-count cap would add friction with no real protection.

**What's NOT done — Dashboard-only, can't be scripted:**
- [x] ~~Create the Starter ($30) and Pro ($50) plans in the Dev Dashboard~~ — **turned out to already be done**, predates this build. Confirmed 2026-07-22: after fixing the redeploy gotcha below, opening the dev store showed Shopify's real hosted "Select a plan" screen with both Starter and Pro correctly configured (right price, right trial, right feature bullets, "$0/30 days — free to test on this store"). Proves the redirect in [billing.server.ts](metalrate-sync/app/services/billing.server.ts) targets the right place and Shopify's plan data renders correctly — real screenshot, not a mock.
- [x] Click "Test with this plan" once to confirm the return-to-app loop after actually picking a plan — **confirmed done and working by user 2026-07-24.** Full billing flow (redirect-out AND redirect-back-in) is now proven live end to end, not just via mocks.

**Redeploy gotcha hit again 2026-07-22**: billing code was pushed to GitHub but the live Railway app kept running the old (2026-07-19) build for 3 days — this service deploys via direct upload (`railway up` / Railway MCP `deploy`), not from GitHub, the exact same gotcha flagged once before under "Deploy-workflow note" below. Redeployed for real, confirmed `HTTP 200` live, then the plan-selection screenshot above proved the gate actually fires.

## 🔒 Required builds before general launch (not bugs — missing features/gates)

- [x] ~~Billing via Shopify App Pricing~~ → **code-side done 2026-07-22**, see section above. Hard blocker was the missing enforcement code, not the Dashboard plan creation — that's the one remaining step, tracked above.

  **Exact click path (partners.shopify.com — the docs still say "Partner Dashboard" even though Dev Dashboard is primary elsewhere; if your login lands you on dev.shopify.com instead, the Distribution/Pricing screens are the same, just follow whatever the login redirects to):**

  1. Distribution first, irreversible: Partner Dashboard → **App distribution** → select `metalrate-sync` → **Choose distribution** → **Public distribution** → **Select**.
  2. Apps → All Apps → click `metalrate-sync` → **Distribution** → beside "Shopify App Store listing" click **Manage listing** → **Published languages** → **Edit** (your locale) → **Pricing content** → **Manage** (opens the Pricing index page).
  3. If not already on it: click **Settings** → select **Shopify App Pricing** → confirm **Switch**. (New apps get this as the default, so this step may already be done.)
  4. **Add the Starter plan**: under Public plans, click **Add** → Billing: Monthly → Monthly charge: `30` → Free trial duration: `14` → Welcome link: `/app` (relative path — MetalRate Sync has an App Home landing page) → **Save**. Back on the Pricing index page, find the plan → Display name: `Starter` → Top features: list the 800-SKU/2x-day-sync/audit-trail points from the site copy → **Save**.
  5. **Add the Pro plan**: same flow, Monthly charge `50`, trial `14`, Display name `Pro`, features: unlimited SKU/5x-day/priority support. India city rates is a baseline feature on both tiers, not Pro-exclusive — don't list it as a Pro differentiator.
  6. **Testing, no extra setup needed**: Shopify auto-provisions a **$0 private test plan** under Private plans — use it (or any dev store) to test the full billing flow before publishing, never gets charged.
  7. **Chris's private plan comes later, after approval** — same Private plans section, up to 20 authorized store domains per plan. Doesn't skip App Store review (a Public-track app still can't be installed by an external store pre-approval, confirmed earlier) — it's the free-for-life plan he lands on once he installs post-launch, matching the "Path to launch" step 7 below.

  Sources: [shopify.dev/docs/apps/launch/billing/shopify-app-pricing](https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing), [.../shopify-app-pricing/plans](https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing/plans), [.../distribution/select-distribution-method](https://shopify.dev/docs/apps/launch/distribution/select-distribution-method).
- [x] ~~Plan-limit enforcement in code~~ → **done 2026-07-22**, see "Billing, plan enforcement & rate limiting" section above. SKU cap + sync-frequency are both live and plan-derived; manual Preview & Sync stays deliberately unlimited (cache-only, no quota risk).

**"How is Preview & Sync frequency limited right now?" — direct answer:** manual Preview & Sync can still be *clicked* unlimited times by a merchant, on both plans, deliberately — decided 2026-07-22 rather than adding a gated manual-refresh-count button. What changed is what clicking it costs: since Q5, repeated previews only ever hit the global rate cache (at most one live MetalPriceAPI call per TTL, system-wide, no matter how many merchants or clicks) — the vendor-quota risk this question originally worried about is gone, so there's no real protection a click-count cap would add, just friction. What's NOT rate-limited: each Preview/Apply still calls Shopify's own Admin API (catalog fetch, price mutations) — that's Shopify's rate limit to enforce, not ours, and the app already retries/backs off on throttling. What **is** now plan-gated (2026-07-22): the SKU cap (800 Starter / unlimited Pro) and the *automatic* scheduled-sync frequency (2x/day Starter, 5x/day Pro) — see the "Billing, plan enforcement & rate limiting" section above.
- [x] ~~Single app-owned MetalPriceAPI key~~ — **shipped 2026-07-19**: `METALPRICEAPI_KEY` env var, BYO field removed, key columns dropped. **User action required: add the premium key as `METALPRICEAPI_KEY` on Railway's dashboard (Variables tab) and in the local `.env`** — until then the Live provider shows a clear "not configured" message and Manual/Demo still work. Only you can change the key, from Railway. L2 fully dead.
- [ ] Split local dev database from the Railway production Postgres — currently sharing one instance, fine pre-launch, not once there are real paying merchants.

## 🧩 Optional / nice-to-have (post-MVP, not blocking anything)

- [x] ~~Storefront rate ticker / price breakup theme extension~~ — **shipped 2026-08-26**, built for Chris's ticker request. Full writeup in architecture.md.
- [ ] eBay/marketplace sync, POS sync (Chris asked for eBay specifically).
- [ ] Built for Shopify badge — needs 50+ net installs on paid plans, 5+ reviews, minimum rating, and general good standing first (can't chase this until there's real usage — see architecture.md for exact thresholds pulled from Shopify's docs).
- [ ] True 10k+ scale live-validated against a real seeded catalog (code path built and mocked-tested, not yet run against an actual huge real store).
- [ ] L1 (Float → Decimal money fields) — see Bugs section, same item, optional-but-should-do-eventually.

---

## 🌱 Growth & distribution (2026-07-24) — while waiting on review

Full research: [research/outreach-list-and-messages.md](research/outreach-list-and-messages.md) (48 contacts), [research/outreach-round-2-2026-07-24.md](research/outreach-round-2-2026-07-24.md) (honest, un-launched-yet templates), [research/social-distribution-channels-2026-07-24.md](research/social-distribution-channels-2026-07-24.md) (channel-by-channel breakdown).

**Needs you (account/Dashboard access, can't script):**
- [ ] Send round-2 outreach emails — timing is your call, ~1-2 weeks out per the plan. Lead with the 4 stores that already run their own live price ticker (Kzoo Bullion, Shop Global Coin, Redmond Rare Coins, Ta Jewelers) — shortest pitch.
- [ ] Update App Store listing title/description/tags to include "Bullion Prices," "Precious Metal Price," "Spot Price" — the keyword set a direct competitor (nFusion's "Precious Metal Product Prices") already ranks on. Dev Dashboard only.
- [ ] Post to Shopify Community Forums — Shopify's own sanctioned self-promo channel, needs your account.
- [ ] **Post to r/ShopifyApps** (found by user 2026-07-27, not in the original research) — subreddit built specifically for this, self-promo explicitly welcome in-feed and in comments. Full template-answered draft ready. **Only 1 promo post/month per developer allowed — make it count.**
- [ ] Post to r/coins' recurring Self-Promotion Thread (when one's live — confirm it's the current one, they rotate) and r/SomebodyMakeThis's monthly Creator Showcase thread.
- [ ] Request access to the "Jewelry Marketing Tips & Tricks" Facebook group (1.6K members, private) and introduce yourself before posting.
- [ ] Indie Hackers launch post — receptive community, no prior bullion/precious-metals Shopify app launch found there (white space).
- [ ] Instagram — account created 2026-07-27. Full 8-post starter plan with real captions/assets/hashtags ready: [research/instagram-content-plan-2026-07-27.md](research/instagram-content-plan-2026-07-27.md). Only post #5 (before/after demo clip) needs new recording; the rest use existing screenshots.

**Deliberately not doing**: r/shopify, r/ecommerce, r/Gold, r/Silverbugs — all explicitly ban self-promo, engage there only by answering real questions (app in bio, never the post body).

## 🔴 REVIEW BOUNCE #2 (2026-08-04) + full code audit — OPEN, app status "Paused"

Shopify paused the submission and flagged 2 items. A full audit run the same day found **4 more real bugs they haven't flagged yet**, one of which is a hard App Store blocker. Nothing below is fixed unless explicitly marked.

**Shopify's own findings:**

- [x] **R1 — 2.1.1: India city rates threw an error.** Root cause proven by calling the live API directly: `XAU-MUMB` returns `{"success":false,"error":{"statusCode":416,"message":"XAU-MUMB query requires a paid plan."}}`. The `METALPRICEAPI_KEY` on Railway is a **free-tier key**; city symbols need a paid plan. [constants.ts](metalrate-sync/app/constants.ts) even documented this requirement — it shipped anyway. **FIXED 2026-08-04 by removing the India-city feature entirely** (user's call: "that was just an extra feature not needed at all") — dropped from `constants.ts`, `rates.server.ts`, Settings UI, and both website pages. Global rates in any currency (incl. INR) still work fine.
- [x] **R2 — 1.2.3: downgrading to a free plan locks the merchant out. FIXED 2026-08-04.** Root cause: [billing.server.ts](metalrate-sync/app/services/billing.server.ts)'s `PLAN_NAME_TO_TIER` only mapped `starter`/`pro`; any other active plan name (including **Shopify's own $0 private test plan auto-provisioned for reviewers**) resolved to `tier: null`, which made `app.tsx` bounce the merchant back to plan selection forever — the "200 message" the reviewer saw was our App Bridge bounce page rendering blank. **Fix**: added `resolveTier()` (exact match, then word-boundary contains so "Starter Plan"/"Ounce Pro (Monthly)" still resolve) and a `FALLBACK_TIER = "starter"` — an ACTIVE subscription now ALWAYS grants access; an unrecognized name degrades to Starter limits instead of locking anyone out. New `isRecognizedPlan` flag surfaces a banner in Settings so a future Dashboard rename is visible, not silent. **Verified with a real script**, not just review: mocked GraphQL responses for `"Starter"`, `"Pro"`, `"$0 Test Plan"`, `"Starter Plan"`, `"Ounce Pro (Monthly)"`, and no-subscription — all 8 assertions passed, including the exact regression case (reviewer's $0 plan now grants access instead of locking out). Confirmed plan names are exactly `Starter`/`Pro` in the Dashboard (user confirmed) so real merchants were never affected by this — only the reviewer's test plan was.

**Found by audit, NOT yet flagged by Shopify (but will be) — ALL FIXED 2026-08-04:**

- [x] **R3 — compliance + uninstall webhooks return HTTP 500 for uninstalled shops. Hard App Store blocker. FIXED.** Mandatory GDPR webhooks must return 2xx; yours failed `shop/redact` **9 consecutive times** for the review store (Partner dashboard, Jul 29 14:30→18:30), matched 1:1 by `POST /webhooks/compliance 500` + `POST /webhooks/app/uninstalled 500` in Railway logs. Root cause traced through framework source and confirmed exactly: `future: { expiringOfflineAccessTokens: true }` makes `authenticate.webhook()` → `ensureValidOfflineSession` → `refreshToken()` → Shopify has already revoked the uninstalled shop's tokens → `refresh-token.js` does a literal `throw new Response(undefined, {status: 500})` before our handler runs at all. **Independently confirmed as a live, unfixed Shopify framework bug** — [reported by another developer 2026-07-30](https://community.shopify.dev/t/app-uninstalled-and-compliance-webhooks-return-500-after-enabling-expiring-offline-access-tokens/36449) with an identical repro, acknowledged by Shopify staff, no fix shipped yet. Disabling the future flag would dodge it but expiring tokens become mandatory 2027-01-01 — that trades today's bug for a deadline. **Fix**: new [webhooks.server.ts](metalrate-sync/app/services/webhooks.server.ts) — `authenticateWebhook()` wraps `authenticate.webhook()`, and on exactly this 500 (any other status rethrows untouched) independently re-verifies the HMAC itself (raw body + app secret, timing-safe compare) and continues with `session: undefined`. Both `webhooks.compliance.tsx` and `webhooks.app.uninstalled.tsx` switched to it; `app.uninstalled` also now deletes the session row unconditionally instead of gating on `session` (that gate was *why* the failure was self-perpetuating — the stale row never got cleaned up). `scopes_update` deliberately left on the framework helper — it only fires for installed shops and needs the real session. **Verified with a real script**: forced the framework's exact 500, confirmed a validly-signed request recovers and both topic formats normalize correctly (`shop/redact` → `SHOP_REDACT`); confirmed a forged HMAC and a tampered body are both still rejected with 401 through the fallback path (no bypass); confirmed a genuine 401 from the framework passes through untouched rather than being "recovered." 9/9 checks passed.
- [x] **R4 — `/app/history?run=<non-numeric>` returns a 500. FIXED.** Was `id: Number(selectedRunId)` with no validation.
- [x] **R5 — `/app/products` save can 500. Confirmed live in prod. FIXED.** Was `Number(formulaIdRaw)` → `NaN`, and `NaN != null` is `true`, so it reached Prisma as `where: { id: NaN }` and threw ``Argument `id` is missing``. Real occurrence in Railway logs on review store `bvkxxq-cv.myshopify.com`, 2026-08-03.
- [x] **R6 — formula delete had the same NaN hole. FIXED.**

R4–R6 share one root cause and one fix: new `parseRowId()` in [constants.ts](metalrate-sync/app/constants.ts) — returns `null` for anything that isn't a real positive integer, closing the `NaN != null` trap at the source instead of patching each call site differently. Verified with a real script: 8 parsing assertions incl. the exact regression case, plus a direct proof that `Number("abc") != null` evaluates `true` (why the old guards never caught it).

**Lower severity, same audit — ALL FIXED 2026-08-04:**

- [x] **R7 — silent duplicate formulas. FIXED.** Was: a `NaN` id made `if (id)` falsy, so an *edit* silently became a *create*. Now an id that's present but unparseable is rejected outright with a clear error instead of silently switching branches.
- [x] **R8 — `metal` was never validated on formula save. FIXED.** Now rejected at the door if it's not one of `SUPPORTED_METALS`, instead of storing a value with no rate to look up and leaving every variant on that formula permanently `missing_data` with no explanation.
- [ ] **R9 — orphaned DB column.** `rateCity` in [schema.prisma:40](metalrate-sync/prisma/schema.prisma:40) is now unused after the R1 removal. Deliberately NOT dropped mid-review (a migration against prod is unnecessary risk right now). Drop it in the same pass as the Prisma 6→7 upgrade.
- [ ] **R10 — scheduler burns 5 ticks on dead shops.** `runScheduledSync`'s `unauthenticated.admin(shop)` hits the same token-refresh throw as R3, but through `unauthenticated.admin` rather than `authenticate.webhook` — R3's fix doesn't cover this call site. Contained by the existing try/catch (degrades to 5 wasted attempts before the failure-count breaker trips) rather than crashing, so left as a minor follow-up, not urgent.

**Previously-fixed items re-verified in this audit — all still correct in code:**
- Change plan button (review bounce #1): fixed after 5 attempts, confirmed working live 2026-07-28. Still correct.
- SKU cap on downgrade: `buildPreview` still enforces the live cap with oldest-first retention. Still correct.
- Compliance webhook *payload* handling (P4): still wipes PreviewSnapshot/BulkCatalogJob/Session. The handler is right — R3 is that it never gets to run.

**Also in Shopify's mail (not code):** 4.5.4/4.5.5 — test credentials must be included and valid. No login exists in this app, but the reviewer instructions must say so explicitly rather than leaving the field empty.

## ✅ LIVE — approved and published to the Shopify App Store (2026-08-05)

**Ounce: MetalRate Sync is live**: [apps.shopify.com/metalrate-sync](https://apps.shopify.com/metalrate-sync). Confirmed in a real browser — Starter/Pro plans rendering correctly, real reviews section (0 so far, expected for a fresh listing). Everything below this point in "Path to launch" is historical record, not a live checklist.

### Review bounce #2 (2026-08-03/04) — 6 real bugs, all fixed and confirmed live

Two items Shopify flagged directly (1.2.3 plan-downgrade lockout, 2.1.1 India-city-rate errors), plus 4 more found during the same audit pass that Shopify hadn't flagged yet. Full root-cause detail for each is in architecture.md — flat summary:

- **R1** — India city rates errored (free-tier MetalPriceAPI key can't fetch city-level symbols). Feature removed entirely rather than patched around, from the app, Settings UI, and both website pages.
- **R2** — downgrading into an unrecognized plan (including Shopify's own $0 reviewer test plan) locked the merchant in a redirect loop. Fixed: an active subscription always grants access now; an unrecognized plan name falls back to Starter limits instead of denying entry.
- **R3** — compliance/uninstall webhooks 500'd for any shop whose token had gone stale before uninstalling — a confirmed, still-open Shopify framework bug (independently reported by another dev, staff-acknowledged, no fix shipped). Worked around with an independent HMAC self-verification fallback so our webhook still returns 200 when the framework's own token-refresh throws.
- **R4–R8** — three separate `Number("junk") → NaN → Prisma 500` crashes (bad History URL, bad formula pick, formula delete) plus a silent-duplicate-formula bug and an unvalidated-metal-code bug, all closed with one shared `parseRowId()` helper plus two small guards.

Verified with real test scripts against the actual code (26 assertions, deleted after running), not just read-through. Deployed, confirmed live (`SUCCESS`, clean deploy logs).

### Review bounce #1 (2026-07-27) — 2 fixes deployed, live confirmation still pending

**Flagged**: 1.2.3 "Allow pricing plan changes" — merchants must be able to upgrade/downgrade without contacting support or reinstalling. Reviewer's screencast showed the Settings page's "Upgrade to Pro" button rendering a blank screen/error instead of navigating to Shopify's plan-selection page.

**Attempt 1 — root cause**: our billing verification (2026-07-24) only ever tested the automatic "no active plan → redirect" flow (`app.tsx`'s layout loader). Changing an *already-active* plan is a genuinely different flow — a merchant clicking a button inside the app — and that button used a raw client-side `window.open(url, "_top")` instead of the framework's proven iframe-safe `redirect()`. Fixed by adding [app.settings_.change-plan.tsx](metalrate-sync/app/routes/app.settings_.change-plan.tsx), a resource route reusing that same proven redirect. Also closed the missing-downgrade gap: one "Change plan" button for every tier now, not an upgrade-only button. Deployed.

**Attempt 2 — user live-tested attempt 1 immediately, hit a NEW bug**: clicking "Change plan" produced `401 Unauthorized`. Root cause: the button used `useNavigate()`, which does a client-side JS *data-fetch* for the route's loader — but that loader's whole job is issuing an iframe-escaping redirect(), and (per the only previously-proven case) that's only ever actually run via a genuine full page navigation, never a nested SPA fetch. Fixed by switching to `window.location.assign()`, forcing a real navigation. Deployed 2026-07-27.

**Attempt 3 — cache theory, WRONG, but not wasted**: after attempt 2's fix, "Change plan" worked once (screenshot showed the real Shopify plan page, Pro correctly marked "Current"), then went blank on a later click — but worked in incognito. Railway deploy logs showed zero server errors and a real completed `charge_id` redirect earlier that same session, ruling out a server bug at the time. Guessed browser caching (worked in incognito fit that story) and added `Cache-Control: no-store` to `app.settings_.change-plan.tsx`'s response. Deployed 2026-07-28. **User retested in their normal browser and it was still blank** — theory wrong, said so directly and asked for the real fix via docs/source instead of another guess.

**Attempt 4 — the real root cause, found by reading the actual framework source**: `node_modules/@shopify/shopify-app-react-router`'s `redirect()` **throws** the Response for any `target` other than `"_self"` (ours uses `"_top"`) — meaning attempt 3's `Cache-Control` header, set on a `const response = redirect(...)` before `return`ing it, never ran in the first place; that code path was dead. The real bug: the framework's redirect only uses its proven iframe-escape mechanism (an App Bridge bounce page that does `window.open(url, "_top")`, confirmed by reading `render-app-bridge.js`) when it detects the request as **embedded** — checked via an `embedded=1` query param — or as a data-fetch. `window.location.assign("/app/settings/change-plan")` (from attempt 2) uses a bare path with **no query string**, so that detection fails every time, and the framework falls back to a plain HTTP redirect — which lands *inside our own iframe* and tries to load `admin.shopify.com` there, which the browser correctly refuses to render. Blank page, deterministically, cache or no cache — explaining both "worked once" (that one click likely still carried the params some other way) and "works in incognito" as red herrings, not the actual mechanism. **Fixed** in [app.settings.tsx](metalrate-sync/app/routes/app.settings.tsx): the button now forwards the current page's search params (`window.location.search`, which carries `embedded=1`/`shop`/`host`) onto the navigation, so the loader sees the same embedded context every normal page load already has. Confirmed against Shopify's own docs (`shopify.dev/docs/apps/launch/billing/shopify-app-pricing/redirect-plan-selection-page`) that this `redirect(url, {target:"_top"})` pattern is the sanctioned one — our root `app.tsx` gate already used it correctly and never had this bug because Shopify always supplies `embedded=1` on a real embedded page load; our button-triggered internal navigation was the one path that didn't. Typecheck + build clean, deployed 2026-07-28, deploy `SUCCESS`, zero errors in deploy logs, root route `HTTP 200` live.

**Also found while re-auditing (user asked directly, not something I'd have caught otherwise)**: a Pro merchant with >800 enabled SKUs downgrading to Starter kept ALL of them syncing forever — the SKU cap was only ever enforced when *enabling new* SKUs, never retroactively after a downgrade. **Fixed and verified with a real DB test** (seeded 801 SKUs on a Starter-tier shop, confirmed exactly 1 gets excluded and it's the correct oldest-first-wins one) — see `sync.server.ts`'s `buildPreview`. Deployed 2026-07-27, confirmed `HTTP 200` live.

**Attempt 5 — the actual root cause, and it's a Shopify framework bug, not ours**: fix #4 didn't work either. The decisive clue came from the user: *"when I double-triple click that button then it takes me to this pricing page."* An intermittent-but-eventually-works button is a race condition, not a routing bug — that reframed the whole search. Reading `render-app-bridge.js` in the framework source showed what `redirect(target:"_top")` actually does: it throws an **HTML bounce page** containing `<script src="app-bridge.js">` followed by an inline `<script>window.open(url, "_top")</script>`. That inline call only escapes the iframe if App Bridge has finished loading *and* patched `window.open` by the time it runs. When it loses that race, the call is a raw cross-origin top-level navigation, which browsers block as unsafe → **blank frame**. Multi-clicking "worked" because a warmed/cached App Bridge won the race on a later attempt. **This is a known, still-open Shopify bug**, not something specific to this app — confirmed in [community.shopify.dev/t/21332](https://community.shopify.dev/t/app-bridge-seems-to-not-overload-window-open-on-shopify-remix-redirect-in-safari/21332), reported *specifically for managed-pricing URLs*: "the redirect to the managed pricing page is no longer working for me in Safari 18.6 due to 'unsafe navigation'", with another dev confirming "Same issue here, and for me it happens also in Chrome. Even for a non-js app, so I guess it's related to the app bridge," and the diagnosis "the app bridge is not properly configuring the window object prior to the script redirection." The thread's confirmed workaround — "Moving the `open` call into a client side effect works fine" — is the same conclusion reached here independently. **Fixed** by deleting the bounce mechanism entirely: the Change plan control is now a plain `<s-button href={planUrl} target="_top">`, i.e. a real `<a target="_top">`. Top-level navigation from a genuine user click is browser-native — no App Bridge patching, no bounce page, no server round-trip, nothing to race. Also deleted the now-dead `app.settings_.change-plan.tsx` resource route, and added a guard so an empty `appHandle` can't silently build a `.../charges//pricing_plans` URL that 404s as its own blank page. Typecheck + build clean, deployed 2026-07-28.

Note this also means Shopify's own documented pattern for this ([redirect-plan-selection-page](https://shopify.dev/docs/apps/launch/billing/shopify-app-pricing/redirect-plan-selection-page), which prescribes exactly `redirect(url, {target:"_top"})`) is the thing that's broken — following the docs literally is what produced four failed fixes. Worth remembering for any *other* place this app needs to send a merchant out to the Shopify admin: prefer a real `target="_top"` link over a loader redirect. The one existing loader redirect that does still use this pattern is `app.tsx`'s no-active-plan gate — it has always worked in practice, but it's the same racy mechanism underneath, so if a merchant ever reports a blank screen on first install, that's the first place to look.

**✅ Confirmed working live 2026-07-28** — user single-clicked it, landed cleanly, "works smooth now." Five attempts total, but this is the actual close.

**What you need to do:**
- [x] Click through "Change plan" in the real admin — confirmed 2026-07-28, lands cleanly on Shopify's hosted plan-selection page, single click, no blank/401.
- [x] Resubmit for review, past both bounces — **approved 2026-08-05.**

### Post-launch (2026-08-05) — marketing site kept in sync with reality

- [x] Swapped every "Get notified" / "Launching soon" / "Ask for early access" CTA across the site for real install links to [apps.shopify.com/metalrate-sync](https://apps.shopify.com/metalrate-sync) — nav, hero, both pricing cards, final CTA, docs page nav. Dropped the "launch pricing may change" hedge now that pricing is live and real.
- [x] Fixed the in-page nav links (Features/Inside the app/Watch it work/Pricing) not scrolling to their sections — two independent bugs (a CSS `overflow` spec quirk disconnecting `body`'s scroll from `html`, and `scroll-behavior: smooth`/`scrollIntoView({behavior:"smooth"})` unreliably producing zero scroll). Fixed with an instant-scroll click interceptor. Full root-cause detail in architecture.md.
- [ ] **Waiting on you**: save the new hero image (the "METAL RATE SYNC" branded 4-metals graphic) somewhere on disk and give the path — can't pull image bytes out of a pasted screenshot, need the actual file to wire it in and fix the border styling around it.

**What's actually left now:**
- [ ] **Chris** (and anyone else) installs via the normal 14-day trial — see "Chris" section below, no private plan.
- [ ] Optional cleanup, not launch-blocking: split dev/prod DB, credential rotation follow-through if anything new gets exposed, the deferred Prisma major-version bump, L1 (Float→Decimal), the deferred `rateCity`/`GlobalRateCache.city` column drop (queued behind the Prisma upgrade).
- [ ] Real keyword-volume table + live competitor SEO comparison (Metal Updater, GoldSync, MetalpriceAPI's own app) — started during the SEO audit, interrupted by the Vercel outage discovery, not yet resumed.
- [ ] The blog/content-hub gap flagged in the SEO audit — biggest lever for organic growth, but a strategy decision, not a quick fix.

## 🚀 Path to launch — ONE track now (2026-07-19, simplified)

**Decision reversed from earlier the same day:** dropped the "second app + Custom distribution to fast-track Chris" plan entirely — too much overhead for what it bought. There is no platform shortcut that gets any external merchant, including Chris, into a Public-track app before it clears review — that's a Shopify rule, not something worth engineering around. So: **one app, one path, straight to real submission.** `metalrate-sync`'s distribution gets set to **Public** (not Custom) — do this as the first irreversible step, since it locks the app onto the App Store track for good, which is what's actually wanted now.

**Chris's access is simply: he installs like any merchant, once this is live.** Real 14-day trial via the normal App Store flow, no waiting on a separate app or Railway service. Afterward, hand him a **private plan** (Dev Dashboard → Pricing → add a private plan, up to 15 allowed per app) so he's free-for-life as design partner #1 — zero extra infrastructure, no billing code needed since nothing charges yet anyway. He gets full unrestricted access automatically today because there are no plan gates in the code (by design, see "Required builds" above) — that's not a workaround, that's just the current state.

Fact-checked against live shopify.dev docs 2026-07-19 (not memory — this stuff changes). Full detail in architecture.md "App Store submission checklist" — below is the flat version to work through, in order.

**1. Distribution (do first, irreversible):**
- [x] Partner Dashboard → `metalrate-sync` → Distribution → **Public distribution** — **done 2026-07-20**. Also registered the Partner account for App Store access ($19 one-time fee, Individual, no other associated accounts). This app is now locked onto the Public/App Store track — no second app needed.

**2. Configuration:**
- [x] App icon — 1200×1200px set in the Dev Dashboard (done 2026-07-19).
- [x] Emergency developer contact — email + phone number. **Confirmed done by user 2026-07-24.**
- [x] Double-check all app URLs avoid "Shopify"/"Example" — **re-verified 2026-07-24**: `metalrate-sync-app-production.up.railway.app` contains neither word.
- [x] Compliance webhooks (customers/data_request, customers/redact, shop/redact) — already built correctly.

**3. Billing + plan limits** — **fully done, code + Dashboard + live click-through, confirmed 2026-07-24.** Nothing left here.

**4. Listing content:**
- [x] Confirm "MetalRate Sync" doesn't collide with an existing app name — **verified clear via web search 2026-07-19**: no app by that name; closest are "Metal Updater" and two unrelated "GoldSync" apps. Note: MetalpriceAPI (the rate vendor) ships its own competing Shopify app — no naming conflict, just competitive awareness.
- [x] **App renamed to "Ounce: MetalRate Sync" — 2026-07-20**, per Shopify's own AI listing-review flag: app names can't be a pure functional descriptor, must lead with a distinctive brand word ("QTeck - Announcement Bar" not "Announcement Bar - QTeck"). "MetalRate Sync" alone is just metal+rate+sync — no brand. Picked "Ounce" (troy-ounce reference, checked clear on the App Store via web search). Only the formal listing/TOML name changed — domain (metalratesync.com), logo, and marketing-site copy all stay "MetalRate Sync" as the product's common name. `shopify.app.toml`'s `name` field updated and deployed live (`shopify app deploy`, version `ounce-metalrate-sync-4`).
- [x] 5 screenshots, exact 1600×900 — cropped from real captures (right-side empty admin whitespace trimmed, nothing meaningful lost): `asset/listing-screenshots/shot-{dashboard,formulas,import,history,settings}.png`.
- [x] Feature media — **fixed 2026-07-20** after Shopify's own AI listing review flagged the original pedestal illustration as "not informative... only includes a logo, icon, or illustration." Swapped to `asset/listing-screenshots/shot-dashboard.png` (real UI, live rates + last sync). The pedestal render stays on the marketing site hero instead, where illustration is fine.
- [x] Demo store URL — real products, submitted successfully as part of the listing.
- [x] Support email address → `metalratesync@gmail.com` (decided 2026-07-19, same address used everywhere).
- [x] Privacy policy URL → `https://metalratesync.com/privacy`, live.
- [x] Pricing entered only in the designated Pricing Details section of the form — **confirmed by submission itself 2026-07-24** (Shopify's form wouldn't accept it otherwise).
- [x] Sales-channel requirements → "My app doesn't require the Shopify Online Store or Shopify POS."
- [x] Protected customer data → opted out via "My app won't use customer data" + Request.

**5. Review prep:**
- [x] Full setup screencast for the reviewer — **confirmed done by user 2026-07-24.**
- [x] Review path for the live-rate feature: **corrected 2026-07-24 — no credential question at all.** `METALPRICEAPI_KEY` is one global env var on Railway shared by every shop (confirmed in `rates.server.ts`), not per-merchant — there's no separate key to hand the reviewer in the first place. Either mode works: **Live market rates** shows genuinely real prices with zero setup and proves the actual feature works, not just the mechanics; **Demo rates** works too if preferred. Recommend Live rates for the screencast/instructions since it's the stronger proof and costs nothing.
- [x] Run the Dev Dashboard's automated pre-submission checks, clear every flag — **AI self-review run twice**: [2026-07-20](research/app-store-self-review-2026-07-20.md) and [2026-07-21](research/app-store-self-review-2026-07-21.md). Both: 28 passing, 0 failing, only the same 3 billing items (1.2.1/1.2.2/1.2.3) flagged "needs review" because the tool can't check Dashboard-only state from source code. **Those 3 resolved 2026-07-22**: billing code live-deployed and enforcing, Starter/Pro plans confirmed live. The live "Automated checks for common errors" button in the Dashboard was also cleared — submission wouldn't have gone through otherwise.
- [x] Zero web errors and zero known UI bugs — B1/B2/B3 fixed and deployed live before submission.

**6. Submit for review — DONE 2026-07-24. App is now under Shopify review.**

**7. Once approved:** Chris (and anyone else) installs via the normal App Store trial. **Decided 2026-07-22: no private/free plan for Chris** — he hasn't replied to outreach, so there's no active relationship to justify special-casing him. He gets the same 14-day trial as any other merchant if/when he installs. Revisit a private plan only if he actually re-engages.

**Domain / SEO:**
- [x] Domain chosen: **metalratesync.com** (purchased 2026-07-19).
- [x] Marketing site built (2026-07-19 night) — Next.js in [website/](website/), dark premium design matching brand assets: hero with feature render, 4-metal ticker signature, trust pillars, 6 features, 5 real app screenshots, $30/$50 pricing, dealer FAQ, contact (metalratesync@gmail.com), /privacy + /terms, full SEO (per-route metadata + canonicals, OG/Twitter cards, SoftwareApplication JSON-LD, sitemap.xml, robots.txt). Static build clean, visually verified in browser.
- [x] **Deploy to Vercel + connect domain** — done. `https://metalratesync.com/` verified live all through this session (HTTP 200, real content, live ticker, /docs page, everything). Auto-deploys on every push to `master` now.
- [x] Privacy policy URL for the App Store form = `https://metalratesync.com/privacy` — verified live, HTTP 200, 2026-07-24.

**Credential hygiene (do before real merchants, not urgent today):**
- [x] Rotate all four credentials exposed in chat/screenshots during setup: MetalPriceAPI key, `SHOPIFY_API_SECRET`, the Railway Postgres password (visible in a 2026-07-19 dashboard screenshot), and treat `SHOPIFY_API_KEY` as public (it is by design). **Confirmed done by user 2026-07-24.**

**Deploy-workflow note (bit us 2026-07-19):** the Railway service deploys via `railway up` (CLI upload), NOT from GitHub — pushing to GitHub does nothing to production, and Railway's "Redeploy" button just restarts the old image. Either run `railway up` after every change that should ship, or (better) connect the service to the GitHub repo in Railway → Settings → Source so pushes auto-deploy.

---

## Chris — no separate plan needed anymore

Superseded 2026-07-19: no more second app, no second Railway service, no Custom distribution. Chris installs the one real app once it's Public and live, same flow as any merchant.

**Updated 2026-07-22**: also no private/free plan anymore — he never replied to the outreach emails, so there's no design-partner relationship active right now to build special-case infrastructure for. Normal 14-day trial like every other merchant if he ever installs. See "Path to launch" step 7 above.

**Updated 2026-08-26/27: he re-engaged.** Real email exchange this time — asked for a ticker (built, see architecture.md "Storefront rate ticker"), asked how to migrate his existing catalog to our app (already covered by the existing CSV export/import — he only needs to fill in `weight_grams` + `formula` per SKU, price becomes live-computed going forward), and flagged that his store (liquidgoldnuggets.com) runs Shopify's **Brooklyn theme (vintage, not Online Store 2.0)** — which doesn't support app blocks at all, the reason he originally had to hand-paste ticker HTML for his current provider. Fixed by adding a second block to the same theme extension targeting `body` (app embed, Shopify-confirmed vintage+OS2.0 compatible) alongside the existing `section`-targeted one — no code paste needed for him either way. **Still not installed anywhere but our own test store** — the app embed block was built and deployed (`ounce-metalrate-sync-7`) pre-emptively so it's ready the moment he installs, not because he's live yet. Still no private/free plan — normal trial applies whenever he installs.
