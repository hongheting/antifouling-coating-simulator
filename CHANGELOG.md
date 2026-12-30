# Changelog

All notable changes to MarineCoatSim. The **web version** is versioned
independently of the desktop/mobile installers (still v0.6.0).

## [v0.9.1] - 2026-12-31 — Module 3D form-restore/export integrity fix (web)

- Fixed browser back/forward form-restore mismatch in Module 3D
  (workbench and /schedules/): calculation saves a normalized full
  input snapshot (preset, kind, times, bounds, J, k, units/scenario,
  source) and display/export read only that snapshot; input change,
  preset switch or calculation failure invalidates the old result;
  pageshow/history navigation re-checks and recomputes from the
  current form; export re-reads and compares the full form against
  the snapshot and blocks on mismatch.
- Preset switching now preserves user J and k (explicit reset to
  J=7, k=1 added); out-of-range k shows the allowed range and pauses
  export.
- JSON export keeps existing numeric fields/precision and adds web
  build, stable preset ID/name, source DOI, chemical basis, units,
  uncertainty scenario, and custom/edited flags; both entries agree.
- i18n completed for 3D (English description/hints/source/
  interpretation; Chinese result table 是/否）; negative result
  stated as mathematical criterion not guaranteed, not antifouling
  efficacy; J=7 labelled example input. Homepage/model details now
  state 3D is online; Cite/BibTeX synced to v0.9.1 with fixed
  release link, frozen v0.8.2 baseline retained.
- Data **V1.0-global**, **core-1** and schedule-1 formulas unchanged.
  Frozen v0.8.2/v0.8.8/v0.9.0 tags untouched. Web only.

## [v0.9.0] - 2026-12-30 — Module 3D sampling sensitivity analysis (web)

- New Module 3D — Sampling Sensitivity Analysis after 3C
  (`#calc-3d`, standalone path `/schedules/`): tests whether the
  "full-exposure mean meets target J while at least one interval
  falls below J" discrepancy persists when up to k interior sampling
  boundaries/time points are omitted, over all admissible schedules
  and bound combinations. Decision B < J ≤ M (left-open,
  right-closed); empty when B ≥ M. 38 literature presets
  (Lagerström et al. 2025, CC BY 4.0; Earley et al. 2014,
  CC BY 3.0), exact-rational schedule-1 core separate from core-1,
  protection status (already/restored/none) with omitted dates for
  both extremes, JSON export with exact fractions, input-change
  invalidation, zh/en toggle.
- Benchmarks: Tjärnö C4, J=7, k=1 => (9.25, 11.65], protection
  day 119; k=0 => (3.90, 11.65]; Ablative dissolved ±1 SD, J=7,
  k=2 extremes omit 30/45 and 5/7 days.
- Data **V1.0-global** and calculation **core-1** unchanged.
  Frozen SCI-paper baseline remains **v0.8.2** (tag/Release/source
  untouched). Web only; installers remain v0.6.0.

## [v0.8.8] - 2026-12-29 — module 3 desktop layout, endpoint warning (web)

- Module 3 desktop layout: 3A/3B now share the full content width
  55:45 (3C full row below) instead of an auto-fit grid that left an
  empty third track and ~1/3 right-side whitespace at 1363px. Grid
  items and inputs use min-width:0 / width:100% / border-box, so no
  input crosses its card edge; below 900px the calculators stack.
- 3A interval table fits its card without horizontal scrolling at
  1366/1440px and at 390px (fixed table layout, wrapping parameter
  and unit labels, fluid bound inputs; the 500px minimum width is
  gone). Parameter, current value, low, high, unit and fixed state
  are all visible in one view, Chinese and English.
- The orange out-of-range note now appears only when an actual
  scenario endpoint leaves the nominal input range, naming the
  variable, endpoint and allowed range (e.g. D2 h/ρ ±2% at
  156.8–163.2 µm shows no warning). The generic 588–612 µm example
  moved into Basis; hand-entered nominal validation is unchanged.
- Formulas, data **V1.0-global**, calculation **core-1** and legacy
  JSON import unchanged. Frozen SCI-paper baseline remains **v0.8.2**
  (tag/Release/source untouched). Web only; installers remain v0.6.0.

## [v0.8.7] - 2026-12-29 — calculator deep links, D2 scenarios, CA/Cu units (web)

- External deep links `#calc-3a` / `#calc-3b` / `#calc-3c` now work on
  first load, refresh, internal anchors and back/forward through one
  shared hash-navigation path: the simulator workbench and module 3 are
  activated, then the page scrolls to the calculator title after layout
  (requestAnimationFrame/ResizeObserver, no fixed delay) with
  scroll-margin reserving the sticky nav height. No hash still shows
  the overview; navigation and language switches never reset inputs,
  and arriving at 3A does not auto-fill the CA loading a.
- 3A interval scenarios are named, highlighted and judged from the
  actual bounds (manual edits that leave a preset become Custom;
  language switches and JSON imports re-judge from the bounds). D1/D2
  still default to η only (70%–80%); a new "Vary h and ρ only (±2%) /
  仅膜厚和密度各 ±2%" preset joins the existing all-seven ±2%.
  D2 checks: nominal +215.19, η-only −310.51 to +740.89, h/ρ-only
  −97.07 to +533.76, all ±2% −852.31 to +1339.65 µg Cu/cm².
- CA/Cu substance labelling throughout 3A: CA mode names w as the
  composite-particle mass fraction in the dry film and a as the
  cinnamaldehyde mass fraction in the composite particles (Cu₂O/Cu
  wording restored in Cu mode); results, demand, interval, chart axis,
  sensitivity spans and exports use µg CA/cm² or µg Cu/cm² and
  µg CA·cm⁻²·d⁻¹ or µg Cu·cm⁻²·d⁻¹. Blank CA loading a still pauses
  calculation and export. New JSON exports carry substance-labelled
  units plus `interval_scenario`; legacy generic-unit files still
  import. Chinese homepage no longer repeats "模拟 ≠ 实测"; D1/D2
  notes and interval buttons are single-language per interface.
- Data **V1.0-global** and calculation **core-1** unchanged; formulas
  unchanged. Frozen SCI-paper baseline remains **v0.8.2** (tag/Release/
  source untouched). Web only; installers remain v0.6.0.

## [v0.8.6] - 2026-12-29 — nominal vs scenario decisions, terminology (web)

- 3C distinguishes the nominal-density decision from the endpoint-density
  sensitivity scenario: explicit nominal sentence plus a scenario line
  (crosses reference / always different / always agree, from unrounded
  endpoint booleans; equality counts as meeting). Suppressed for zero
  remaining thickness or negative loss; custom nominal endpoint density
  notes the scan stays centred on initial density. JSON/CSV export
  nominal_decision and scenario_decision; old exports still import and
  are recomputed. Four Honma day-307 acceptance cases in check.mjs.
- 3A terminology: Target flux J (scenario assumption) / 目标通量 J
  （情景假设）, basis-aware units (Cu / cinnamaldehyde), accessible
  fraction η, preset buttons renamed to Cu2O/CA examples without
  efficacy claims, w/a definitions beside inputs.
- Homepage and Cite dialog distinguish current web build from the
  frozen research-reproduction v0.8.2, with separate citations; offline
  analyses (areal-mass constraint, period summaries, robust
  disagreement intervals) labelled as not deployed on the web.
- D2 example (h=160 µm) added beside D1, with nominal margin and the
  two separately named ±2% scenarios. Workbench description split by
  module (mass balance / empirical / teaching scores); uncalibrated
  adhesion interval collapsed by default.
- Includes the v0.8.5 industry-feed update. Data V1.0-global, calc
  core-1 unchanged. v0.8.2 tag/Release/source untouched.

## [v0.8.4] - 2026-12-27 — 3A summary/interval consistency (web)

- 3A top summary now uses the exact core-1 decimal calculation for the
  36/60-month critical DFT and inventory ratio, so an exactly-satisfied
  boundary shows 150/250 µm instead of a float-rounded 151/251 µm;
  whole-µm values are verified by re-evaluating mass balance at the
  candidate thickness (a real small deficit still rounds up).
- Switching material presets clears the previous example's parent_case /
  modified attribution (manual edits of an example keep it).
- The ±2% stress_endpoints label is dropped when nominal inputs move
  away from the preset bounds (bounds themselves are kept); imports
  claiming stress_endpoints=true with mismatched bounds, or an explicit
  null, are rejected. Omitting the optional flag stays valid.
- README container examples unified to coating-simulator-web:0.8.4.
- Data **V1.0-global** and calculation **core-1** unchanged. Frozen
  SCI-paper baseline remains **v0.8.2**; v0.8.3 tag/Release retained.
  Web only; installers remain v0.6.0.

## [v0.8.3] - 2026-12-27 — 3A import validation / 3C precision display (web)

- 3A JSON import: reject unsupported `calc_version` (only `core-1`),
  reject non-Cu/CA `basis` instead of defaulting to Cu, reject missing
  fields / null version / string booleans with bilingual messages;
  CA-basis files export as `custom` without the copper example identity.
- 3A import failure now rolls back completely (inputs, bounds, locks,
  results, chart, export state), including late recompute failures.
- 3C: when Jh/Jp round to the same 4-decimal value as the reference,
  show unrounded values with comparison signs; decisions unchanged.
- Data **V1.0-global** and calculation **core-1** unchanged. The frozen
  SCI-paper baseline remains **v0.8.2** (tag/Release/source archive
  untouched). Web only; installers remain v0.6.0.

## [v0.8.2] - 2026-12-27 — Frozen SCI-paper baseline (web)

- Data version **V1.0-global**, calculation core **core-1**.
- Verified: live site https://simulator.jassyhong.top web files
  (`ui/index.html`, `ui/core.mjs`, `ui/check.mjs`, `ui/sensitivity.mjs`,
  `web/Dockerfile`, `web/nginx.conf.template`) are MD5-identical to
  GitHub commit `2ae4f7956023f12c54fbf8228cf375bec04d9a19`.
- 3C import attribution recomputed from inputs (form / example / JSON
  import share one judgement; edited observations become
  `case=custom` with parent case recorded); English labels completed.
- Regression: `node ui/check.mjs` PASS (26 point cases, 3328 corners,
  60 paired copper-loss comparisons, density, boundary, 3C
  attribution); `node ui/sensitivity.mjs` PASS.
- Scope: web only. Windows/Android installers remain v0.6.0;
  iOS/miniprogram not synchronised. No new features after this
  baseline until the paper version is superseded.

## [v0.8.1] - 2026-12-27 (web)

- Validation consistency (invalid inputs clear results and disable
  export), density-scan sorting, complete parameter restore,
  adaptive chart axes, JSON import with recomputation, reproducible
  CSV/JSON exports, bilingual completion.

## [v0.8.0] - 2026-12-27 (web)

- Module 3 interval screening (7 parameters, four presets),
  single-point + interval judgement, G(h) chart, sensitivity ranking,
  3C paired copper-loss module, JSON/CSV exports.

## [v0.7.9] - 2026-12-27 (web)

- Inventory-ratio precision (R with full float precision),
  bilingual polish, ISO 10890:2010 in standards catalogue.

## [v0.7.8] - 2026-12-27 (web)

- Retest fixes: strict input validation, supply-limit wording,
  diagnosis follows material/conditions.

## [v0.7.7] - 2026-12-27 (web)

- Scientific-reliability phase 1: logic fixes (zero-filler BYK,
  no-active release N/A), loading-rate assumptions removed,
  Model Details, teaching-demonstration labelling, evidence tiers.

## [v0.7.6] - 2026-12-26 (web)

- Removed unpublished lab/recommendations sections from public UI.

## [v0.6.2] - web panel; [v0.6.0] - desktop/Android installers

- Earlier public panel and installer releases. Installers have not
  been rebuilt since v0.6.0.
