/**
 * Host half of dsh-infinite-genx-ui-hider.
 *
 * The three switches are volatile Config fields: dsh-settings projects them
 * into the configuration page of this plugin's row in Plugins, and changes
 * reach the browser half without remounting the Host plugin. The Host half
 * performs no UI work itself.
 */
import z from '@deepseek-ai/schemastery'

/** Live-editable switches; all default to on so the IG5 and IGN UI starts hidden. */
export const Config = z.object({
  hideDockBadge: z.boolean().default(true).volatile()
    .description('IG5: Hide the badge IG5 registers above the input area.'),
  hideSidebarEntry: z.boolean().default(true).volatile()
    .description('IG5: Hide the IG5 global panel entry in the sidebar.'),
  hideViewTab: z.boolean().default(true).volatile()
    .description('IG5: Hide the IG5 View tab in conversations.'),
  hideIgNDockBadge: z.boolean().default(true).volatile()
    .description('IGN: Hide the badge IGN registers above the input area.'),
  hideIgNSidebarEntry: z.boolean().default(true).volatile()
    .description('IGN: Hide the IGN global panel entry in the sidebar.'),
  hideIgNViewTab: z.boolean().default(true).volatile()
    .description('IGN: Hide the IGN View tab in conversations.'),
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
