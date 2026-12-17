/**
 * Host half of dsh-infinite-genx-ui-hider.
 *
 * The three switches are volatile Config fields: dsh-settings projects them
 * into the configuration page of this plugin's row in Plugins, and changes
 * reach the browser half without remounting the Host plugin. The Host half
 * performs no UI work itself.
 */
import z from '@deepseek-ai/schemastery'

/** Live-editable switches; all default to on so the IG UI starts hidden. */
export const Config = z.object({
  hideDockBadge: z.boolean().default(true).volatile()
    .description('Hide the IG badge that IG-series plugins register above the input area.'),
  hideSidebarEntry: z.boolean().default(true).volatile()
    .description('Hide the IG-series global panel entry in the sidebar.'),
  hideViewTab: z.boolean().default(true).volatile()
    .description('Hide the IG-series View tab in conversations.'),
})

/**
 * The browser half owns the configuration page; suppress any generic form so
 * the row shows exactly the three switches described above.
 * @param ctx - Host plugin context.
 */
export function apply(ctx) {
  ctx.inject(['settings'], (sctx) => {
    sctx.effect(() => sctx.settings.configure({ auto: false }, ctx.fiber), 'genx-ui-hider: own configuration page')
  })
}
