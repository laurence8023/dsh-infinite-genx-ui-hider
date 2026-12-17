# dsh-infinite-genx-ui-hider

[中文说明](README.zh.md)

Hides UI that **Infinite Gen (IG) series plugins** contribute themselves. It is a narrow hiding tool for the IG family, not a general DSH UI manager.

## What it hides

| Switch on this plugin's page in Plugins | Default | Effect when on |
| --- | --- | --- |
| Hide the IG badge above the input area | On | Hides the badge IG plugins register above the input area (`conversation.input.dock`), matched by plugin ownership rather than by a specific version. |
| Hide the IG global panel entry in the sidebar | On | Hides only the global panel entry IG plugins register in the sidebar (`sidebar.panellist`), including the same entry folded into the sidebar's More menu. |
| Hide the IG View tab in conversations | On | Hides only the View tab IG plugins register in conversations (`conversation.view`), including the same entry folded into More views. It does not switch or close the current view. |

Native DSH controls, other plugins' UI, and the rest of the sidebar or tab row are left alone. Turning a switch off restores the UI immediately; nothing needs reinstalling. Changes are saved to this plugin's own configuration.

## Requirements

- No DSH host version is declared: DSH updates frequently, so install it on a current DSH release that loads the plugin.
- An IG-series plugin that actually contributes the corresponding UI. With no IG plugin installed there is nothing to hide and nothing breaks.

## Install

In DSH: **Plugins → Add plugin**, point at this package directory (or install it as a bundle). Then open this plugin in **Plugins → Installed**: the three switches are shown directly on its page. All are on by default; clear any switch to restore that UI.

## Scope

- Does not read, modify, or reconfigure IG plugins or any other plugin.
- Does not patch files; hiding is CSS driven by the live slot ownership registry and DSH's own `data-plugin` slot anchors.
- No network access, no build step, no runtime data collection.

## License

[MIT](LICENSE)
