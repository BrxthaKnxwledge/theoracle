# The Oracle — Paper-Only Parlay Lab

Private reference tool. Eye theme. It sees the price before the game speaks. (Motto: Right legs. Right price. Or no bet.)

**ESPN lines only — no API key.** The Odds API key flow, book-props feed,
quota, line-movement and CLV were removed 2026-12-25 at the owner's
direction; any previously saved key/settings are deleted from device
storage on load. Lines are generated free from ESPN: upcoming NBA/NFL
games (scoreboard) → rosters (leaders/position priority, capped) →
each player/team's last-10 game logs. Line = last-10 median (rounded
to .5; TD lines 0.5), fair odds from the shrunk hit rate, hit rate x/n,
average, median and per-game values shown. Player stats: NBA
points/rebounds/assists/threes/PRA; NFL by position (pass/rush/receiving/
receptions/TDs/kicking). Team points + game total from last-10 schedules.
These are **our ESPN-generated lines, not book prices** — never presented
as FanDuel/DraftKings lines. ESPN endpoints are unofficial and may change;
failures show unavailable, never guessed.

**Tabs (6, bottom bar): Picks / Board / News / Injuries / Record / Learn.**
Eye header kept as the owner's screenshot over the dark plum/gold
Space-replica body; Picks opens first.

**Picks:** Best 3/4/5/2 parlays from ESPN lines (player + team mixed,
one leg per game), ranked by combined adjusted chance — last-10 history
plus injury/news downgrades and the context engine (matchup, pace proxy,
rest, home/away, form, blowout risk, volatility; ±4 pts/leg cap, every
factor labeled). SAFEST = highest chance, VALUE = biggest
context/injury-adjusted lift over the raw last-10 rate, LONG SHOT = 5-leg,
plus Safest/Value singles. Cards show chance, loses-out-of-10, risk
meter, fair odds, paper payout at fair, most worth paying, timing window.
Best odds on this board — never guaranteed money. Out/Doubtful/suspended
and "ruled out" headline legs are excluded (listed with reason);
Questionable −8, Day-To-Day −6, Probable −2, other listed/news-risk −4,
reserve/depth-chart −2, team legs downgraded by team injury load.

**Board:** the full ESPN-lines list with league filter, best last-10 hit
rate first (the old Last 10 tab folded in — every line already shows its
x/n, values and dots).

**News / Injuries:** ESPN NBA+NFL headlines and injury report (one fetch,
5-min auto-refresh), filters/search, players on ESPN lines flagged ⚠.

**Record:** the **server settlement record** (Oracle Space server paper
cards, graded vs ESPN finals, hourly+daily server refresh) is canonical
(owner direction 2026-12-25) and is the Record-tab headline. This static
GitHub app cannot read it yet — Space actions are in-app only and no
dedicated Oracle record feed/worker is published (the Prophet record
worker is Prophet-schema/secret-gated and was not widened) — so the
headline shows unavailable with that blocker and no invented numbers.
Feed-ready: publish a dedicated oracle-record summary JSON
(schema 1, source the-oracle-space, canonical/paper_only, hits/misses/
pushes/pending, paper_pl, pending_reasons, updated_at) and set
`ORACLE_SERVER_RECORD_URL`; validation is strict, failures show
unavailable. Below it, the device-local record is secondary only: paper
cards save on-device when first shown pre-game, graded HIT! / MISS /
PUSH from ESPN results, nothing backfilled, never merged into the
server record; record by tag and size, context helped/hurt +
calibration. Legacy book-price cards from before the ESPN-only switch
stay listed separately if any exist. Pre-tip alerts opt-in
(20/60/150 min), app-open only, no push server.

**Live / freshness (2026-12-26):** ESPN lines auto-load on open, refresh
every 30 min while visible; news/injuries every 5 min; sticky LIVE bar
with Pause/Resume plus ↻ Board / ↻ News manual refresh. Freshness is
always visible — last-updated local 12-hour time, age ("3m ago"), next
auto-refresh, and a FRESH / STALE / REFRESHING / PARTIAL / NO DATA badge
in the LIVE bar and on Picks/Board/News/Injuries. Manual/pull refresh
bypasses the in-memory ESPN response caches; ESPN fetches are no-store
with a 15s timeout. The next board/news set is built off to the side:
the last good set stays up during a refresh and survives an empty or
failed one (labeled STALE with its real timestamp, never blanked or
re-dated); a partial news failure keeps the failed league's last good
slice (PARTIAL). Failures auto-retry in about 60–90 seconds instead of
waiting out the full interval. Returning to the tab (visibility/focus),
reconnecting (online), and pageshow/bfcache restore catch up when due;
hidden tabs pause — no fake background updates. The saved on-device
snapshot restores with its true age/STALE label and refreshes live.

**Context upgrades (2026-12-25):** weather (Open-Meteo forecast for
outdoor NFL games; wind/precip/cold downgrade passing/kicking/Overs,
indoor labeled neutral), travel (away team crossing 2+ time zones),
referee named from ESPN summary (tendencies unavailable, never guessed,
moves nothing), usage/minutes trend (NBA minutes, NFL targets+touches,
last-3 vs last-10), defense (opponent points allowed), streaks and
splits (hit/miss streak, last-5 vs prior-5, home/away) — all inside the
±4 pts/leg capped context. Correlation: one leg per game plus combined
chance shrink for Overs-stacked/one-league cards, labeled on the card.
Share button on every card (Web Share/clipboard). Widget preview in
Record + compact `?widget=1` view (real Home Screen widget needs the
App Store app). Record export/import (2026-12-26): JSON (schema 2) and
CSV include graded + pending cards, HIT/MISS/PUSH, tags, legs with
ESPN-generated (not book) labeling, chance/fair odds, the $1-per-card
paper book at fair odds (graded staked/returned/net/ROI, pending paper
at risk, push returns stake; summary overall + by source + by size),
board/news freshness at export, and local 12-hour timestamps (export,
start, saved, graded) alongside ISO; Copy summary pastes the headline
record + paper book + recent graded/pending. Board CSV carries the
board's updated time, age and freshness. Export filenames are dated.
Import restores only sanitized card/leg fields (enriched export fields
never enter the ledger), merges by signature, a graded HIT/MISS/PUSH is
never overwritten by any imported copy, a pending duplicate keeps its
first-seen legs, and a pending card can only gain its grade from the
file. The export is the device-local secondary record only — it never
claims or merges into the canonical server settlement record. Alerts
also fire on
injury exclusion / ESPN line change for saved cards. ESPN fetch,
game-log and schedule parsers restored (they were missing from source).

**Boundaries:** paper/reference only, no orders, no trade links, no
guaranteed/lock language, no fictional/synthetic props, players or teams.

Deploy: replace `index.html` + `sw.js` (+ `manifest.webmanifest` if
changed) in repo root (`BrxthaKnxwledge/theoracle`, main), GitHub Pages.
Cache `the-oracle-v24`.

**UI layer (2026-12-25):** sticky Best strip + sticky Board toolbar;
Board search, kind/hit-rate filters, sort, ★ favorites (persisted),
⚖ compare up to 3 lines, last-10 sparklines; swipe between tabs,
pull-to-refresh with the eye, haptics (toggleable); themes
Plum/Stone/Midnight/Parchment, large text, high contrast, reduce
motion, skip link, ARIA tabs/labels, 44px+ targets; landscape
two-column; offline banner + last ESPN lines/news snapshot restored
from device storage (labeled, refreshed on reconnect); Record/Board
export JSON/CSV + copy record; first-open onboarding (replayable in
⚙️/Learn); on-device history (tabs/favorites/compare/exports) in
Record with a record-trend sparkline. Display/device only — no line,
chance, record or grading math changed.
