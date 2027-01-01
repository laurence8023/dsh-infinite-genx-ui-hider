# Changelog

## [Unreleased]

- README layout: `README.md` is now the Chinese README (default on GitHub); the English README moved to `README.en.md`; `README.zh.md` is kept as a tiny compatibility page pointing at the new files. `package.json.files` now ships `README.en.md` too.

## [0.1.3] — 2026-12-29

### Added

- Support for the IGN plugin `dsh-infinite-gen-n` ("无限N代") in the same three places: its badge above the input area, its sidebar global panel entry (including the folded "More" row) and its conversation View tab (including the folded "More views" row).
- Three new independent switches on the plugin page with an **IGN ·** prefix: `hideIgNDockBadge`, `hideIgNSidebarEntry`, `hideIgNViewTab`. All default to `true`; the bundle patch (`cordis.patch.yml`) sets them too.

### Changed

- Ownership detection now returns the plugin family: numeric generations (`dsh-infinite-gen-5`, `dsh-ig6`, …) are **IG5**, the letter-n generation (`dsh-infinite-gen-n`, `dsh-ig-n`, …) is **IGN**. DOM marks are namespaced per family (`ig5-*` / `ign-*`).
- The original three switches (`hideDockBadge`, `hideSidebarEntry`, `hideViewTab`) are unchanged, now labelled **IG5 ·** and hiding only IG5 entries. They no longer erroneously claim to cover IGN; IGN entries are hidden only by the new IGN switches. Six switches in total, all default on.
- Locale, docs and READMEs updated to describe both families.

## [0.1.2] — 2026-12-17

### Changed

- Added localized detail documents: Chinese users see `docs/DETAIL.zh.md` and other languages fall back to `docs/DETAIL.md` (English), selected by the Plugins page through `meta.detail`.
- Shortened the detail page text: the plugin description is three sentences, each detail document is four sentences, and the configuration intro repeats neither; only short per-switch labels remain.
- Removed the `dsh.engines.dsh` host version declaration: DSH updates quickly, so the plugin no longer pins a tested host version; README requirements updated to match.

## [0.1.1] — 2026-12-17

### Changed

- All three switches now default to **on** (`true`), so installing the plugin hides the IG badge, sidebar panel entry, and View tab immediately. Each can still be turned off on the plugin's page to restore its UI without reinstalling.
- Updated metadata, configuration page copy, READMEs, and the bundle patch defaults to match.

## [0.1.0] — 2026-12-17

### Added

- New long-lived IG-series UI hiding plugin `dsh-infinite-genx-ui-hider` (MIT).
- Three independently switchable, persisted preferences shown directly on the plugin's page in Plugins (all off in this first release; made on by default in 0.1.1):
  - hide the IG badge above the input area (`conversation.input.dock`);
  - hide the IG global panel entry in the sidebar (`sidebar.panellist`);
  - hide the IG View tab in conversations (`conversation.view`).
- Ownership-based selectors: hides only entries registered by IG-series modules, including their folded More-menu rows, leaving native and third-party UI untouched.
- English and Simplified Chinese metadata; original SVG icon.
