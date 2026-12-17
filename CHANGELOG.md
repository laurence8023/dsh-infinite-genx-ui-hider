# Changelog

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
