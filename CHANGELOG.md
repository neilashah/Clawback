# Changelog

Append-only. Newest at the bottom.

## 2026 (pre-Nov) — v1
- Single-file `index.html`: benefit grid, annual-fee recoup bars, optional Supabase blob sync, PWA install. Now in `legacy/index.html`.

## Nov 10, 2026, 8:47 AM ET — v2 rewrite
- Rewrote as a Next.js 16 + TypeScript app hosted on Vercel.
- Added Supabase magic-link login with per-user RLS tables (`cards`, `benefits`, `claims`) and an `ALLOWED_EMAILS` allowlist.
- Added Plaid Transactions integration: Link, encrypted access tokens, `/transactions/sync` with cursor, verified webhooks, disconnect.
- Added auto-detection of used credits from statement-credit descriptions (per-benefit phrases), a review list for unmatched credits, and dismissible auto claims.
- Added import from v1 via device-link code, plus a sandbox tool to post fake statement credits.
- Unit tests for detection (`npm test`).

## Nov 10, 2026, 2:54 PM ET — Security policy
- Added `SECURITY.md`: written information security policy (access control, encryption, secrets, monitoring, incident response, retention).

## Nov 10, 2026, 3:51 PM ET — Replace Plaid with SimpleFIN + CSV
- Removed Plaid (routes, SDK, OAuth page). Production approval required a business-grade security review.
- Added SimpleFIN Bridge: paste a setup token, access URL stored encrypted, sync on app open (12h throttle), "Sync now", and a daily Vercel Cron job.
- Added CSV upload for Chase and Amex exports, with stable IDs and dedupe against SimpleFIN rows.
- Migration `0002_simplefin_csv.sql`: drops Plaid tables; adds `bank_connections`, `bank_accounts`, `transactions`; renames `cards.plaid_account_id` → `account_id`; claim source `plaid` → `auto`.
- Updated README, SECURITY.md, `.env.example` (`ENCRYPTION_KEY`, `CRON_SECRET`). Tests: 22 passing.

## Nov 10, 2026, 9:14 PM ET — Dark mode
- Added a dark theme. Follows the system setting by default; a header button cycles system → light → dark, and the choice is saved per device.
- A small script in `<head>` applies a saved choice before first paint, so there is no light flash on load.
- Replaced hard-coded whites and reds in `globals.css` with theme tokens; card colors used as text blend toward the ink color in dark mode so dark card colors (e.g. slate) stay readable.
- Browser chrome color follows the system scheme (brand green in light, near-black in dark).

## Nov 11, 2026, 8:42 AM ET — Marriott Brilliant + known-card picker
- Added Marriott Bonvoy Brilliant preset: $650 fee, $25/mo dining credit (auto-detect), annual Free Night Award ✦ (manual, $0). Excluded the per-stay $100 property credit and Global Entry/TSA PreCheck.
- Cards sheet: **Add a known card** lists presets not yet added; "Load my 3 cards" now loads only the starter set.
- Grid fits 4+ cards on phones: column names wrap to two lines; AUTO label moved under the credit name.

## Nov 13, 2026, 11:50 PM ET — Partial use of credits
- Press-and-hold a credit (or right-click) to record a partial use; uses add up within the period. Sheet also offers "Mark fully used" and "Clear".
- Partly used credits stay under Available showing the remaining amount with a progress bar; they move to Claimed only when fully used.
- Totals and per-card "left" now use remaining dollars; fee recouped counts partial amounts (manual and auto).
- Fix: auto-detected partial credits (e.g. $120 of a $300 hotel credit) no longer show as fully used.
- New `lib/usage.ts` helpers with tests (27 passing). One-time tip explains the gesture.

## Nov 13, 2026, 11:58 PM ET — Benefit audit + "Check for benefit updates"
- Presets verified Nov 14, 2026: Sapphire Reserve DoorDash $25 → $35/mo; Amex Platinum CLEAR $209 → $219; Hotel credit renamed **Lodging credit (FHR / THC / Airbnb Luxe)** with new phrases; added Delta Reserve **Delta Stays credit** ($200/yr); Select hotel credit (2026) marked to end Dec 31, 2026.
- New Cards → **Check for benefit updates**: compares your cards with the latest presets and lets you tick which changes to apply (fees, values, renames, phrases, new and ended credits). Custom cards/credits are left alone.
- `lib/presetSync.ts` + tests (31 passing).

## Nov 14, 2026, 12:05 AM ET — Keep your own value on variable credits
- Benefit update check no longer suggests resetting the value of variable-worth credits (Companion Certificate ✦, Free Night Award ✦) to the $0 placeholder. New `variable` flag on presets; other updates (renames, phrases, frequency) still apply. Tests: 33 passing.

## Nov 14, 2026, 12:22 AM ET — Email reminders
- Daily email (via Resend) when a credit with money left is about to reset: 5 days before for monthly credits, 14 days for the rest. One heads-up per credit per period, bundled into one email; ✦ and $0 credits skipped.
- Footer switch to turn reminders on/off and a "Send a test reminder email" button.
- Migration `0003_reminders.sql` (`user_settings`, `reminders_sent`); new env `RESEND_API_KEY`, optional `REMINDER_FROM`. Tests: 40 passing.

## Nov 16, 2026, 8:40 PM ET — Card anniversary dates
- Cards have a **Renewal date** (card editor; shown in the Cards list and fee bars). Stored once from the issuer's notice and rolled forward each year.
- ✦ credits (Companion Certificate, Free Night Award, CSR Travel credit) reset on the card anniversary instead of Jan 1; ✦ tiles show the reset date. Auto-detection files them in the right card year.
- "Annual fee recouped" counts by card year when a renewal date is set.
- Renewal reminder emails 60 and 30 days before each renewal, listing unused ✦ credits; bundled into the daily reminder email and the test email.
- Migration `0004_anniversary.sql` (`cards.renews_on`, `renewal_reminders_sent`). Tests: 55 passing.

## Dec 15, 2026, 6:29 PM ET — Bonus category multipliers
- New **Earning** row at the bottom of the benefit grid lists each card's bonus categories (e.g. "8× Chase Travel", "3× Dining") under its column, for quick reference at checkout. Hidden in edit mode.
- Rates live in the preset catalog (`earn` in `lib/preset.ts`) and match cards by name, like the update check; custom cards show a dot. No migration. Tests: 58 passing.

## Dec 21, 2026, 1:18 PM ET — The Edit credit split; newest transaction per account
- Sapphire Reserve's **The Edit hotel credit** is now $250 semiannual (Jan–Jun, Jul–Dec) instead of $500 annual, in the preset and `legacy/index.html`. Existing cards pick it up via "Check for benefit updates".
- Bank screen lists each SimpleFIN account on its own line with its **newest transaction** date, so a stale or lagging bank feed is easy to spot. No migration. Tests: 58 passing.
