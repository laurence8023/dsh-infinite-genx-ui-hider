# dsh-infinite-genx-ui-hider

[简体中文（默认）](README.md)

Hides UI that **Infinite Gen (IG) series plugins** contribute themselves. It is a narrow hiding tool for the IG family, not a general DSH UI manager.

IG5 and IGN are two **different plugins** in the same family; this hider gives each its own independent set of switches.

## What it hides

| Switch on this plugin's page in Plugins | Default | Effect when on |
| --- | --- | --- |
| IG5 · Hide the badge above the input area | On | Hides only the badge IG5 registers above the input area (`conversation.input.dock`). |
| IG5 · Hide the global panel entry in the sidebar | On | Hides only the global panel entry IG5 registers in the sidebar (`sidebar.panellist`), including the same entry folded into More. |
| IG5 · Hide the View tab in conversations | On | Hides only the View tab IG5 registers in conversations (`conversation.view`), including the same entry folded into More views. It does not switch or close the current view. |
| IGN · Hide the badge above the input area | On | Hides only the status badge IGN (`dsh-infinite-gen-n`) registers above the input area. |
| IGN · Hide the global panel entry in the sidebar | On | Hides only the workbench entry IGN registers in the sidebar, including its More-menu row. |
| IGN · Hide the View tab in conversations | On | Hides only the workbench View tab IGN registers in conversations, including its More-views row. |

The original three switches are now explicitly labelled **IG5** and control IG5 only; the three new switches are labelled **IGN** and control IGN only. All six default to on and are shown directly on this plugin's page; clearing one restores that UI immediately and saves the choice, with no reinstall. The two sets are independent: turning off an IG5 switch never affects IGN, and vice versa.

Native DSH controls, other plugins' UI, and the rest of the sidebar or tab row are left alone.

## How ownership is recognized

- **IG5**: numeric generations — `dsh-infinite-gen-5`, `dsh-infinite-gen-6`, `dsh-ig5` (optional `dsh-` prefix, optional suffix).
- **IGN**: `dsh-infinite-gen-n` (letter n; `dsh-ig-n` style names are also accepted).
- Ownership comes from the live slot registry and DSH's own `data-plugin` anchors; labels are only a fallback. IG5/IGN code, data and configuration are never read or modified.

## Requirements

- No DSH host version is declared: DSH updates frequently, so install it on a current DSH release that loads the plugin.
- An IG-series plugin that actually contributes the corresponding UI. With only one of IG5 / IGN installed, the other group's switches simply have nothing to hide and nothing breaks.

## Install

In DSH: **Plugins → Add plugin**, point at this package directory (or install it as a bundle). Then open this plugin in **Plugins → Installed**: the six switches are shown directly on its page. All are on by default; clear any switch to restore that UI.

## Scope

- Does not read, modify, or reconfigure IG plugins or any other plugin.
- Does not patch files; hiding is CSS driven by the live slot ownership registry and DSH's own `data-plugin` slot anchors.
- No network access, no build step, no runtime data collection.

## License

[MIT](LICENSE)
