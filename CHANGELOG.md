# Changelog

All notable changes to MarineCoatSim. The **web version** is versioned
independently of the desktop/mobile installers (still v0.6.0).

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
