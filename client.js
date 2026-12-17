/* ============================================================
   dsh-infinite-genx-ui-hider — browser half.

   Hides only interface elements that Infinite Gen (IG) series plugins
   contribute themselves:
     1. the badge above the input area  (conversation.input.dock)
     2. the global panel entry in the sidebar (sidebar.panellist)
     3. the conversation View tab       (conversation.view)

   Ownership is read from the live slot registry and from the
   `data-plugin` anchors the DSH renderer already emits; nothing is
   inferred from another plugin's stylesheet or private storage.
   ============================================================ */
window.__ModuleLoader__.load({
  id: 'dsh-infinite-genx-ui-hider',
  factory(require) {
    const React = require('react');
    const h = React.createElement;

    /** Host Loader entry id == settings namespace == row id in the bundle patch. */
    const ENTRY_ID = 'dsh-infinite-genx-ui-hider';
    const NS = 'genxUiHider';
    const ATTR = 'data-igx-ui-hider';
    const STYLE_ID = 'dsh-infinite-genx-ui-hider-style';

    const ZH = {
      summary: '隐藏 IG 系列插件自己贡献的界面：输入区上方的徽标、侧边栏的全局面板入口和会话 View 标签。默认全部开启隐藏。',
      loading: '正在读取配置…',
      unavailable: '无法读取本插件的配置。',
      readOnly: '当前配置为只读，无法修改。',
      saving: '正在保存…',
      saved: '已保存',
      saveRefused: '保存被拒绝，请重试。',
      saveFailed: '保存失败，请检查 DSH 配置是否可写。',
      dockTitle: '隐藏输入区上方的 IG 徽标',
      dockDesc: '隐藏 IG 系列插件注册在输入区上方的徽标；按插件归属匹配，不绑定具体版本。',
      sidebarTitle: '隐藏侧边栏的 IG 全局面板入口',
      sidebarDesc: '隐藏 IG 系列插件在侧边栏注册的全局面板入口（含折叠进“更多”菜单的同一入口）；DSH 会话列表、设置和其他插件入口照常显示。',
      viewTitle: '隐藏会话的 IG View 标签',
      viewDesc: '隐藏会话里的 IG View 标签（含折叠进“更多会话视图”的同一入口）；不切换、不关闭当前视图。',
    };
    const EN = {
      summary: 'Hides UI contributed by Infinite Gen (IG) series plugins: the IG badge above the input area, the IG global panel entry in the sidebar, and the IG View tab in conversations. All three switches are on by default.',
      loading: 'Loading configuration…',
      unavailable: 'This plugin’s configuration is unavailable.',
      readOnly: 'The configuration is read-only; nothing can be changed.',
      saving: 'Saving…',
      saved: 'Saved',
      saveRefused: 'The save was refused. Try again.',
      saveFailed: 'Save failed. Check that the DSH configuration accepts writes.',
      dockTitle: 'Hide the IG badge above the input area',
      dockDesc: 'Hides the badge IG-series plugins register above the input area; matched by plugin ownership, not by a specific version.',
      sidebarTitle: 'Hide the IG global panel entry in the sidebar',
      sidebarDesc: 'Hides the global panel entry IG-series plugins register in the sidebar, including the same entry folded into More; DSH sessions, Settings, and other plugins’ entries stay visible.',
      viewTitle: 'Hide the IG View tab in conversations',
      viewDesc: 'Hides the conversation View tab IG-series plugins register, including the same entry folded into More views; the current view is neither switched nor closed.',
    };

    const FIELDS = [
      { key: 'hideDockBadge', title: 'dockTitle', desc: 'dockDesc' },
      { key: 'hideSidebarEntry', title: 'sidebarTitle', desc: 'sidebarDesc' },
      { key: 'hideViewTab', title: 'viewTitle', desc: 'viewDesc' },
    ];

    /** One stylesheet holds the configuration page look and, when enabled, the hiding rules. */
    const PAGE_CSS = `
.igxuh-root{display:flex;flex-direction:column;gap:12px;min-width:0;color:var(--dsw-alias-label-primary);font:inherit;}
.igxuh-intro{margin:0;color:var(--dsw-alias-label-secondary);font-size:13px;line-height:1.6;}
.igxuh-list{display:flex;flex-direction:column;overflow:hidden;border:1px solid var(--dsw-alias-border-l2);border-radius:var(--dsw-radius-lg,12px);background:var(--dsw-alias-bg-layer-1);}
.igxuh-row{display:flex;align-items:center;justify-content:space-between;gap:16px;min-width:0;padding:14px 16px;cursor:pointer;}
.igxuh-row+.igxuh-row{border-top:1px solid var(--dsw-alias-border-l2);}
.igxuh-text{display:flex;flex-direction:column;gap:4px;min-width:0;}
.igxuh-title{font-size:13px;font-weight:600;line-height:1.5;color:var(--dsw-alias-label-primary);}
.igxuh-desc{font-size:12px;line-height:1.6;color:var(--dsw-alias-label-secondary);}
.igxuh-control{display:inline-flex;align-items:center;gap:8px;flex:none;}
.igxuh-saving{font-size:12px;line-height:1.5;color:var(--dsw-alias-label-secondary);white-space:nowrap;}
.igxuh-switch{width:18px;height:18px;margin:0;accent-color:var(--dsw-alias-brand-primary);cursor:pointer;}
.igxuh-switch:disabled{cursor:default;opacity:.5;}
.igxuh-switch:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px;}
.igxuh-note,.igxuh-ok,.igxuh-error{margin:0;font-size:12px;line-height:1.5;}
.igxuh-note{color:var(--dsw-alias-label-secondary);}
.igxuh-ok{color:var(--dsw-alias-state-success-primary);}
.igxuh-error{color:var(--dsw-alias-state-error-primary);}
@media (max-width:520px){.igxuh-row{padding:12px;}}
`;

    /* ---------- IG-series ownership ---------- */

    /**
     * Whether a plugin module/registrant name belongs to the IG series.
     * Accepts the versioned family names dsh-infinite-gen-N and dsh-igN
     * (scoped or with suffixes). Hider packages and unrelated names never match.
     */
    function isIgModule(value) {
      if (typeof value !== 'string') return false;
      let name = value.trim().toLowerCase();
      if (name.endsWith('/client')) name = name.slice(0, -7);
      const slash = name.lastIndexOf('/');
      if (slash >= 0) name = name.slice(slash + 1);
      if (!name || name.includes('hider') || name === ENTRY_ID) return false;
      return /^(?:dsh-)?(?:infinite-gen|ig)(?:[-_.]?\d+)(?:[-_.].*)?$/.test(name);
    }

    function isIgEntry(entry) {
      return isIgModule(entry && entry.module) || isIgModule(entry && entry.registrant);
    }

    function resolveLabel(options) {
      let label = options && options.label;
      if (typeof label === 'function') {
        try { label = label(); } catch (error) { label = undefined; }
      }
      if (typeof label !== 'string' || label.trim() === '') label = options && options.id;
      return typeof label === 'string' ? label.trim() : '';
    }

    /** Labels of IG-owned entries in one slot, read fresh from the live registry. */
    function igLabelsOfSlot(ctx, slotName) {
      const labels = new Set();
      try {
        for (const entry of ctx.slots.entries(slotName)) {
          if (!isIgEntry(entry)) continue;
          const label = resolveLabel(entry.options);
          if (label) labels.add(label);
        }
      } catch (error) { /* registry not ready yet; the next DOM mutation re-reads it */ }
      return labels;
    }

    /* ---------- DOM marking ---------- */

    function hasClassSuffix(el, suffix, excludeSuffix) {
      const raw = el && el.getAttribute && el.getAttribute('class');
      if (!raw) return false;
      return raw.split(/\s+/).some(token =>
        (token === suffix || token.endsWith('_' + suffix) || token.endsWith('-' + suffix))
        && !(excludeSuffix && (token === excludeSuffix || token.endsWith('_' + excludeSuffix) || token.endsWith('-' + excludeSuffix))));
    }

    /**
     * Tag current DOM carriers of IG-owned UI with `data-igx-ui-hider="<kind>"`.
     * Marks describe ownership only; CSS from the enabled switches decides visibility.
     */
    function markOwnedElements(ctx) {
      const matched = new Set();
      const mark = (el, kind) => {
        if (!el || el.nodeType !== 1) return;
        if (el.getAttribute(ATTR) !== kind) el.setAttribute(ATTR, kind);
        matched.add(el);
      };
      const doc = document;

      // 1. Input area dock: every entry of an IG-series module rendered in that slot.
      for (const anchor of doc.querySelectorAll('[data-slot="conversation.input.dock"] > [data-slot-item]')) {
        if (isIgModule(anchor.getAttribute('data-plugin'))) mark(anchor, 'dock-badge');
      }

      // 2a. Sidebar global panel rows: the row is the host wrapper around the IG panel glyph.
      for (const anchor of doc.querySelectorAll('nav[class*="panelList"] [data-slot="sidebar.panellist"] [data-slot-item]')) {
        if (!isIgModule(anchor.getAttribute('data-plugin'))) continue;
        const row = anchor.closest('[class*="panelEntry"]');
        if (row) mark(row, 'sidebar-entry');
      }
      // Fallback for rows whose inner anchor does not carry a module name: match IG panel labels.
      const igSidebarLabels = igLabelsOfSlot(ctx, 'sidebar.panellist');
      if (igSidebarLabels.size > 0) {
        for (const button of doc.querySelectorAll('nav[class*="panelList"] button[aria-label]')) {
          if (button.hasAttribute('aria-haspopup')) continue;
          if (!igSidebarLabels.has((button.getAttribute('aria-label') || '').trim())) continue;
          const row = button.closest('[class*="panelEntry"]');
          if (!row) continue;
          const inner = row.querySelector('[data-slot="sidebar.panellist"] [data-slot-item]');
          if (inner && inner.getAttribute('data-plugin')) continue; // a named owner was already decided above
          mark(row, 'sidebar-entry');
        }
      }

      // 3a. Conversation View tab strip: buttons carry labels only, so compare with IG view labels.
      const igViewLabels = igLabelsOfSlot(ctx, 'conversation.view');
      if (igViewLabels.size > 0) {
        for (const strip of doc.querySelectorAll('[data-conversation-tabs]')) {
          for (const button of strip.querySelectorAll('button[role="tab"]')) {
            if (igViewLabels.has((button.textContent || '').trim())) mark(button, 'view-tab');
          }
        }
      }

      // 2b/3b. Folding menus: an unpinned sidebar entry or a folded/overflowing View tab
      // leaves its strip and reappears as an entry-customization menu row. Those rows carry
      // no plugin marker either, so match labels inside the right region's menu only.
      for (const menu of doc.querySelectorAll('[role="menu"]')) {
        const isViewsMore = hasClassSuffix(menu, 'viewsMoreMenu');
        const isSidebarMore = !isViewsMore && hasClassSuffix(menu, 'moreMenu');
        if (!isViewsMore && !isSidebarMore) continue;
        const labels = isViewsMore ? igViewLabels : igSidebarLabels;
        if (labels.size === 0) continue;
        const kind = isViewsMore ? 'view-more-row' : 'sidebar-more-row';
        for (const button of menu.querySelectorAll('button[role="menuitem"]')) {
          const title = button.querySelector('[class*="entryTitle"]');
          if (!title) continue;
          if (!labels.has((title.textContent || '').trim())) continue;
          const wrapper = button.parentElement;
          if (wrapper && wrapper !== menu && menu.contains(wrapper)) mark(wrapper, kind);
          else mark(button, kind);
        }
      }

      // Marks are derived state: drop them from nodes that no longer carry IG UI.
      for (const el of doc.querySelectorAll('[' + ATTR + ']')) {
        if (!matched.has(el)) el.removeAttribute(ATTR);
      }
    }

    /* ---------- hiding rules ---------- */

    function hidingCss(value) {
      const v = value && typeof value === 'object' ? value : {};
      const selectors = [];
      if (v.hideDockBadge === true) selectors.push(`[${ATTR}="dock-badge"]`);
      if (v.hideSidebarEntry === true) selectors.push(`[${ATTR}="sidebar-entry"]`, `[${ATTR}="sidebar-more-row"]`);
      if (v.hideViewTab === true) selectors.push(`[${ATTR}="view-tab"]`, `[${ATTR}="view-more-row"]`);
      return selectors.length > 0 ? `${selectors.join(',')}{display:none !important;}` : '';
    }

    /**
     * Own the style element, the DOM observer, and the config subscription.
     * @returns disposer restoring the untouched page.
     */
    function mountHider(ctx, form) {
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.dataset.plugin = ENTRY_ID;
      const paint = (snapshot) => {
        const ready = snapshot && snapshot.status === 'ready' && snapshot.value && typeof snapshot.value === 'object';
        style.textContent = PAGE_CSS + (ready ? hidingCss(snapshot.value) : '');
      };
      paint(form.getSnapshot());
      document.head.appendChild(style);

      let scheduled = false;
      let frame = 0;
      const runMark = () => {
        try { markOwnedElements(ctx); } catch (error) { console.error('[dsh-infinite-genx-ui-hider] DOM marking failed:', error); }
      };
      const schedule = () => {
        if (scheduled) return;
        scheduled = true;
        const flush = () => { scheduled = false; frame = 0; runMark(); };
        if (typeof requestAnimationFrame === 'function') frame = requestAnimationFrame(flush);
        else frame = setTimeout(flush, 16);
      };
      const observer = new MutationObserver(schedule);
      observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
      const unsubscribe = form.subscribe(() => paint(form.getSnapshot()));
      runMark();

      return () => {
        unsubscribe();
        observer.disconnect();
        if (frame) {
          if (typeof cancelAnimationFrame === 'function') cancelAnimationFrame(frame);
          else clearTimeout(frame);
        }
        frame = 0;
        scheduled = false;
        style.remove();
        for (const el of document.querySelectorAll('[' + ATTR + ']')) el.removeAttribute(ATTR);
      };
    }

    /* ---------- configuration page ---------- */

    function apply(ctx) {
      ctx.effect(
        () => ctx.locale.register(NS, { zh: ZH, en: EN, ja: EN, es: EN, fr: EN, de: EN, ru: EN, pt: EN }),
        'genx-ui-hider: dictionaries',
      );

      const form = ctx.configForms.get(ENTRY_ID);
      const subscribeForm = (listener) => form.subscribe(listener);
      const getFormSnapshot = () => form.getSnapshot();

      function ConfigPage(props) {
        const t = typeof props.t === 'function' ? props.t : (key) => (EN[key] || key);
        const snapshot = React.useSyncExternalStore(subscribeForm, getFormSnapshot, getFormSnapshot);
        const [pending, setPending] = React.useState(null);
        const [notice, setNotice] = React.useState(null);

        if (props.view === 'summary') return h('span', null, t('summary'));

        const status = snapshot.status;
        const value = snapshot.value && typeof snapshot.value === 'object' ? snapshot.value : {};
        const writable = status === 'ready' && snapshot.writable === true;
        const onToggle = (field, next) => {
          if (pending !== null) return;
          setPending(field);
          setNotice(null);
          Promise.resolve()
            .then(() => form.set(field, next))
            .then((accepted) => {
              setPending(null);
              setNotice(accepted ? { kind: 'ok', text: t('saved') } : { kind: 'error', text: t('saveRefused') });
            })
            .catch(() => {
              setPending(null);
              setNotice({ kind: 'error', text: t('saveFailed') });
            });
        };

        const children = [];
        if (status === 'loading') {
          children.push(h('p', { key: 'loading', className: 'igxuh-note', role: 'status' }, t('loading')));
        } else if (status === 'unavailable') {
          children.push(h('p', { key: 'unavailable', className: 'igxuh-error', role: 'status' }, t('unavailable')));
        } else {
          if (!snapshot.writable) children.push(h('p', { key: 'readonly', className: 'igxuh-note', role: 'status' }, t('readOnly')));
          const rows = FIELDS.map((field) => {
            const text = h('span', { className: 'igxuh-text' },
              h('span', { className: 'igxuh-title' }, t(field.title)),
              h('span', { className: 'igxuh-desc' }, t(field.desc)));
            const saving = pending === field.key
              ? h('span', { className: 'igxuh-saving', 'aria-hidden': true }, t('saving'))
              : null;
            const toggle = h('input', {
              type: 'checkbox',
              role: 'switch',
              className: 'igxuh-switch',
              checked: value[field.key] === true,
              disabled: !writable || pending !== null,
              'aria-label': t(field.title),
              onChange: (event) => onToggle(field.key, event.target.checked),
            });
            const control = h('span', { className: 'igxuh-control' }, saving, toggle);
            return h('label', { key: field.key, className: 'igxuh-row' }, text, control);
          });
          children.push(h('div', { key: 'list', className: 'igxuh-list' }, rows));
        }
        if (notice !== null) {
          children.push(h('p', { key: 'notice', className: notice.kind === 'error' ? 'igxuh-error' : 'igxuh-ok', role: 'status', 'aria-live': 'polite' }, notice.text));
        }
        return h('div', { className: 'igxuh-root', 'data-igx-ui-hider-page': '' }, children);
      }

      ctx.effect(() => mountHider(ctx, form), 'genx-ui-hider: hiding rules');
      // Bundle-level configuration: visible as soon as this plugin's page is
      // opened in Plugins, between its description and its rows.
      ctx.effect(
        () => ctx.slots.inject('plugins.bundle.config', () => ctx.slots.register({
          name: 'plugins.bundle.config',
          key: ENTRY_ID,
          locale: NS,
        }, ConfigPage)),
        'genx-ui-hider: configuration page',
      );
    }

    return { inject: ['slots', 'configForms', 'locale'], apply };
  },
});
