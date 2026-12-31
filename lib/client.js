window.__ModuleLoader__.load({
  id: "@lm317379829/runse",
  factory: (require) => {
    var module = { exports: {} };
    var exports = module.exports;
    Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
    'use strict';
    
    const React = require('react');
    const { createPortal } = require('react-dom');
    const h = React.createElement;
    const NS = 'runse';
    const STYLE_ID = 'dsh-runse-client-styles';
    
    const CSS = `
    .dsh-runse-root { position: relative; display: inline-flex; }
    
    /* ── trigger ───────────────────────────────────────────────────────── */
    .dsh-runse-trigger {
      display: inline-flex; align-items: center; justify-content: center; gap: 5px;
      height: 28px; padding: 0 10px 0 8px; border: 0; border-radius: 14px;
      color: var(--dsw-alias-label-secondary, currentColor);
      background: transparent; cursor: pointer; font: inherit; line-height: 1;
      transition: background-color .12s ease, color .12s ease;
    }
    .dsh-runse-trigger[aria-expanded="true"] {
      color: var(--dsw-alias-label-primary, inherit);
      background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.16));
    }
    .dsh-runse-trigger:hover { background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.16)); }
    .dsh-runse-trigger-icon { font-size: 15px; line-height: 1; }
    .dsh-runse-trigger-label { font-size: 12px; line-height: 1; white-space: nowrap; }
    
    .dsh-runse-trigger:focus-visible, .dsh-runse-option:focus-visible,
    .dsh-runse-action:focus-visible {
      outline: 2px solid var(--dsw-alias-state-business-primary, #4c84f4); outline-offset: 2px;
    }
    
    /* ── panel shell ───────────────────────────────────────────────────── */
    .dsh-runse-panel {
      position: fixed; z-index: 10000; box-sizing: border-box;
      width: min(406px, calc(100vw - 24px)); max-height: min(460px, calc(100vh - 24px));
      display: flex; flex-direction: column;
      color: var(--dsw-alias-label-primary, #e6e8ee);
      background: var(--dsw-specific-tip, #202126);
      border: .5px solid var(--dsw-alias-border-l1, rgba(127,127,127,.35));
      border-radius: 14px;
      box-shadow: 0 12px 32px rgba(0,0,0,.30), 0 2px 8px rgba(0,0,0,.18);
      overflow: hidden;
      animation: dsh-runse-in .14s cubic-bezier(.2,.8,.3,1);
    }
    @keyframes dsh-runse-in {
      from { opacity: 0; transform: translateY(4px) scale(.985); }
      to   { opacity: 1; transform: none; }
    }
    @media (prefers-reduced-motion: reduce) {
      .dsh-runse-panel { animation: none; }
    }
    
    /* ── header ────────────────────────────────────────────────────────── */
    .dsh-runse-head {
      display: flex; align-items: center; gap: 8px;
      flex: none; padding: 12px 14px 8px;
    }
    .dsh-runse-head-icon { font-size: 15px; line-height: 1; }
    .dsh-runse-heading {
      margin: 0; font-size: 13px; font-weight: 600; letter-spacing: .01em;
      color: var(--dsw-alias-label-primary, inherit);
    }
    .dsh-runse-head-close {
      margin-left: auto; width: 24px; height: 24px; padding: 0;
      display: inline-flex; align-items: center; justify-content: center;
      border: 0; border-radius: 6px; cursor: pointer;
      color: var(--dsw-alias-label-tertiary, #92959d);
      background: transparent; font: inherit; font-size: 15px; line-height: 1;
    }
    .dsh-runse-head-close:hover {
      color: var(--dsw-alias-label-primary, inherit);
      background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.16));
    }
    
    /* ── options ───────────────────────────────────────────────────────── */
    .dsh-runse-body { flex: 1 1 auto; min-height: 0; padding: 0 10px 10px; overflow-y: auto; }
    .dsh-runse-options { display: flex; flex-direction: column; gap: 2px; }
    .dsh-runse-option {
      display: grid; grid-template-columns: 22px 1fr; align-items: start;
      column-gap: 10px; row-gap: 1px;
      width: 100%; padding: 9px 11px;
      border: .5px solid transparent; border-radius: 9px;
      color: var(--dsw-alias-label-primary, inherit);
      background: transparent; text-align: left; cursor: pointer; font: inherit;
      transition: background-color .1s ease, border-color .1s ease;
    }
    .dsh-runse-option:hover { background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.13)); }
    .dsh-runse-option[aria-checked="true"] {
      border-color: var(--dsw-alias-state-business-primary, #4c84f4);
      box-shadow: inset 0 0 0 1px var(--dsw-alias-state-business-primary, #4c84f4);
      background-image: linear-gradient(
          var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.14)),
          var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.14)));
    }
    /* The icon doubles as the selection marker: muted when idle, tinted and
       ringed when chosen, so each row reads as one visual unit. */
    .dsh-runse-option-icon {
      display: inline-flex; align-items: center; justify-content: center;
      width: 22px; height: 22px; border-radius: 6px; font-size: 12px;
      line-height: 1; margin-top: 1px;
      color: var(--dsw-alias-label-tertiary, #92959d);
      background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.10));
      transition: color .12s ease, background-color .12s ease;
    }
    .dsh-runse-option[aria-checked="true"] .dsh-runse-option-icon {
      color: #fff;
      background: var(--dsw-alias-state-business-primary, #4c84f4);
    }
    .dsh-runse-option-title { grid-column: 2; font-size: 13px; font-weight: 500; line-height: 1.35; }
    .dsh-runse-option[aria-checked="true"] .dsh-runse-option-title { font-weight: 600; }
    .dsh-runse-option-desc {
      grid-column: 2; color: var(--dsw-alias-label-tertiary, #92959d);
      font-size: 11.5px; line-height: 1.55;
      display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical;
      overflow: hidden;
      /* CJK breaks between characters by default, which can orphan a final glyph
         on its own line. text-wrap balances the block instead. keep-all would be
         wrong here: it would stop Chinese from wrapping at all. */
      text-wrap: pretty;
    }
    
    /* ── feedback + footer ─────────────────────────────────────────────── */
    .dsh-runse-feedback {
      margin: 8px 10px 0; padding: 7px 9px; border-radius: 7px;
      color: var(--dsw-alias-state-error-primary, #e88484);
      background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.12));
      border-left: 2px solid var(--dsw-alias-state-error-primary, #e88484);
      font-size: 11.5px; line-height: 1.5;
    }
    .dsh-runse-footer {
      display: flex; justify-content: flex-end; gap: 8px;
      flex: none; padding: 10px 14px 12px; margin-top: 2px;
      border-top: .5px solid var(--dsw-alias-border-l1, rgba(127,127,127,.22));
      background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.06));
    }
    .dsh-runse-action {
      min-height: 30px; padding: 6px 13px; border: 0; border-radius: 8px;
      color: var(--dsw-alias-label-primary, inherit);
      background: var(--dsw-alias-interactive-bg-hover, rgba(127,127,127,.16));
      cursor: pointer; font: inherit; font-size: 12px; font-weight: 500;
      transition: filter .1s ease, background-color .1s ease;
    }
    .dsh-runse-action:hover:not(:disabled) { filter: brightness(1.12); }
    .dsh-runse-action:disabled { opacity: .4; cursor: default; }
    .dsh-runse-action-primary {
      color: #fff; background: var(--dsw-alias-button-info-fill, #3f76e1);
      box-shadow: 0 1px 2px rgba(0,0,0,.18);
    }
    `;
    
    const zh = {
      'button.label': '润色',
      'button.title': '润色模式',
      'panel.title': '选择模式',
      'mode.audit': '检查',
      'mode.audit.description': '只检查并给建议；询问能否提交时补充结论，不改原文。',
      'mode.revise': '润色',
      'mode.revise.description': '改善表达，保留原意、事实和引用。',
      'mode.compose': '起草',
      'mode.compose.description': '根据现有材料起草，不补充材料外的事实。',
      'prompt.audit': '请用润色技能（runse）检查文本，只指出问题和建议，不要直接修改。',
      'prompt.revise': '请用润色技能（runse）润色文本，保留原意、事实、数据和引用。',
      'prompt.compose': '请用润色技能（runse）根据材料起草文本，不要补充材料中没有的事实。',
      'button.cancel': '取消',
      'button.insert': '插入到输入框',
      'error.busy': '输入框正在提交，请稍后再试。',
      'error.references': '为保留文件或命令引用，此版本 DSH 无法安全插入。请先移除引用，或更新 DSH。',
      'error.changed': '草稿刚刚发生变化，未插入指令。请再试一次。',
      'error.unavailable': '当前输入框不支持插入操作。',
    };
    
    const en = {
      'button.label': '润色',
      'button.title': '润色 modes',
      'panel.title': 'Choose a mode',
      'mode.audit': 'Check',
      'mode.audit.description': 'Review without edits; add a readiness verdict when asked.',
      'mode.revise': 'Polish',
      'mode.revise.description': 'Improve wording while keeping the meaning and facts.',
      'mode.compose': 'Draft',
      'mode.compose.description': 'Draft from the supplied material; add no new facts.',
      'prompt.audit': 'Use the 润色 skill (runse) to check the text. List issues and suggestions without editing it.',
      'prompt.revise': 'Use the 润色 skill (runse) to polish the text while preserving its meaning, facts, data, and citations.',
      'prompt.compose': 'Use the 润色 skill (runse) to draft from the material. Do not add facts that are not provided.',
      'button.cancel': 'Cancel',
      'button.insert': 'Insert into input box',
      'error.busy': 'The composer is busy. Try again when it is idle.',
      'error.references': 'This DSH version cannot safely insert text without changing file or command references. Remove the references or update DSH first.',
      'error.changed': 'The draft changed before insertion. Nothing was added; please try again.',
      'error.unavailable': 'This composer does not support text insertion.',
    };
    
    const ja = {
      'button.label': '润色',
      'button.title': '润色のモード',
      'panel.title': 'モードを選択',
      'mode.audit': '確認',
      'mode.audit.description': '文章は変更せず確認します。提出可否を尋ねられた場合は判定も示します。',
      'mode.revise': '推敲',
      'mode.revise.description': '意味や事実を保ちながら表現を整えます。',
      'mode.compose': '草稿',
      'mode.compose.description': '提供された資料に基づき、事実を加えずに起草します。',
      'prompt.audit': 'テキストを「润色」スキル（runse）で確認してください。文章は変更せず、問題点と提案を示してください。',
      'prompt.revise': 'テキストを「润色」スキル（runse）で推敲してください。意味、事実、数値、引用を保ってください。',
      'prompt.compose': '資料に基づき、「润色」スキル（runse）で文章を作成してください。資料にない事実は加えないでください。',
      'button.cancel': 'キャンセル',
      'button.insert': '入力欄に挿入',
      'error.busy': '入力欄は送信中です。完了してからもう一度お試しください。',
      'error.references': 'この DSH バージョンでは、ファイルやコマンドの参照を保ったまま挿入できません。参照を外すか DSH を更新してください。',
      'error.changed': '草稿が変更されたため、指示を挿入しませんでした。もう一度お試しください。',
      'error.unavailable': 'この入力欄ではテキストを挿入できません。',
    };
    
    const MODES = ['audit', 'revise', 'compose'];
    const MODE_ICONS = { audit: '\u2318', revise: '\u270e', compose: '\u270d' };
    
    function getPosition(anchor) {
      if (!anchor || typeof window === 'undefined') return null;
      const rect = anchor.getBoundingClientRect();
      const panelHeight = Math.min(420, window.innerHeight * 0.7);
      const rightLimit = Math.max(12, window.innerWidth - 406 - 12);
      const right = Math.min(Math.max(12, window.innerWidth - rect.right), rightLimit);
      if (rect.top >= panelHeight + 20) {
        return { right, bottom: Math.max(12, window.innerHeight - rect.top + 8) };
      }
      return { right, top: Math.min(rect.bottom + 8, Math.max(12, window.innerHeight - 120)) };
    }
    
    function ModePicker(props) {
      const { t, useInput, inputActions } = props;
      const input = useInput((state) => state);
      const [open, setOpen] = React.useState(false);
      const [selected, setSelected] = React.useState(null);
      const [feedback, setFeedback] = React.useState('');
      const [position, setPosition] = React.useState(null);
      const triggerRef = React.useRef(null);
      const panelRef = React.useRef(null);
    
      const dismiss = (restoreFocus) => {
        setOpen(false);
        setSelected(null);
        setFeedback('');
        if (restoreFocus) requestAnimationFrame(() => triggerRef.current && triggerRef.current.focus());
      };
    
      const openPicker = () => {
        setPosition(getPosition(triggerRef.current));
        setSelected(null);
        setFeedback('');
        setOpen(true);
      };
    
      React.useEffect(() => {
        if (!open) return undefined;
        const place = () => setPosition(getPosition(triggerRef.current));
        const onPointerDown = (event) => {
          if (panelRef.current && panelRef.current.contains(event.target)) return;
          if (triggerRef.current && triggerRef.current.contains(event.target)) return;
          dismiss(false);
        };
        const onKeyDown = (event) => {
          if (event.isComposing) return;
          if (event.key === 'Escape') {
            event.preventDefault();
            event.stopPropagation();
            dismiss(true);
            return;
          }
          // Arrow keys move the selection, as a radiogroup should. Only when focus
          // is inside the panel, so the composer keeps its own caret keys.
          const inside = panelRef.current && panelRef.current.contains(document.activeElement);
          if (!inside) return;
          const step = event.key === 'ArrowDown' || event.key === 'ArrowRight' ? 1
            : event.key === 'ArrowUp' || event.key === 'ArrowLeft' ? -1
            : 0;
          if (step === 0) return;
          event.preventDefault();
          event.stopPropagation();
          setFeedback('');
          setSelected((current) => {
            const at = current ? MODES.indexOf(current) : -1;
            const next = at < 0 ? (step > 0 ? 0 : MODES.length - 1)
                                : (at + step + MODES.length) % MODES.length;
            const mode = MODES[next];
            // Keep the DOM focus in step with the visual selection.
            requestAnimationFrame(() => {
              const el = panelRef.current && panelRef.current.querySelector(`[data-mode="${mode}"]`);
              if (el) el.focus();
            });
            return mode;
          });
        };
        document.addEventListener('pointerdown', onPointerDown, true);
        document.addEventListener('keydown', onKeyDown, true);
        window.addEventListener('resize', place);
        window.addEventListener('scroll', place, true);
        const firstOption = panelRef.current && panelRef.current.querySelector('[data-mode]');
        if (firstOption) firstOption.focus();
        return () => {
          document.removeEventListener('pointerdown', onPointerDown, true);
          document.removeEventListener('keydown', onKeyDown, true);
          window.removeEventListener('resize', place);
          window.removeEventListener('scroll', place, true);
        };
      }, [open]);
    
      const insert = () => {
        if (!selected) return;
        if (input && input.phase && input.phase !== 'plain') {
          setFeedback(t('error.busy'));
          return;
        }
        const draft = input && typeof input.draft === 'string' ? input.draft : '';
        const prefix = t(`prompt.${selected}`);
        const insertion = `${prefix}${draft.length > 0 ? '\n\n' : ''}`;
        const actions = inputActions || {};
    
        // Newer DSH releases expose a revision-guarded splice. It inserts at [0, 0]
        // and leaves the rest of the draft, including reference chips, intact.
        if (typeof actions.insertText === 'function') {
          let captured = {};
          if (typeof actions.captureInsertion === 'function') {
            try { captured = actions.captureInsertion() || {}; } catch { captured = {}; }
          }
          const span = { ...captured, start: 0, end: 0 };
          // A host action is not this plugin's contract to trust: a throw here would
          // escape the click handler, and React answers that by unmounting the slot
          // entry, taking the composer button with it. A refusal is recoverable.
          let applied = false;
          try {
            applied = actions.insertText(insertion, span) === true;
          } catch {
            setFeedback(t('error.unavailable'));
            return;
          }
          if (!applied) {
            setFeedback(t('error.changed'));
            return;
          }
          dismiss(false);
          return;
        }
    
        // Older DSH exposes only setDraft, which flattens rich references. Keep
        // ordinary text intact, but refuse that fallback when references are present.
        const occurrences = input && Array.isArray(input.occurrences) ? input.occurrences : [];
        if (occurrences.length > 0) {
          setFeedback(t('error.references'));
          return;
        }
        if (typeof actions.setDraft !== 'function') {
          setFeedback(t('error.unavailable'));
          return;
        }
        try {
          actions.setDraft(`${insertion}${draft}`);
        } catch {
          setFeedback(t('error.unavailable'));
          return;
        }
        dismiss(false);
      };
    
      const options = MODES.map((mode) => h('button', {
        key: mode,
        type: 'button',
        className: 'dsh-runse-option',
        role: 'radio',
        'aria-checked': selected === mode,
        'data-mode': mode,
        onClick: () => { setSelected(mode); setFeedback(''); },
      },
      h('span', { className: 'dsh-runse-option-icon', 'aria-hidden': true }, MODE_ICONS[mode]),
      h('span', { className: 'dsh-runse-option-title' }, t(`mode.${mode}`)),
      h('span', { className: 'dsh-runse-option-desc' }, t(`mode.${mode}.description`))));
    
      const panel = open && position ? createPortal(h('section', {
        ref: panelRef,
        className: 'dsh-runse-panel',
        role: 'dialog',
        'aria-label': t('panel.title'),
        style: position,
      },
      h('header', { className: 'dsh-runse-head' },
        h('span', { className: 'dsh-runse-head-icon', 'aria-hidden': true }, '⭐'),
        h('h2', { className: 'dsh-runse-heading' }, t('panel.title')),
        h('button', {
          type: 'button',
          className: 'dsh-runse-head-close',
          'aria-label': t('button.cancel'),
          title: t('button.cancel'),
          onClick: () => dismiss(true),
        }, '\u00d7'),
      ),
      h('div', { className: 'dsh-runse-body' },
        h('div', { className: 'dsh-runse-options', role: 'radiogroup', 'aria-label': t('panel.title') }, options),
        feedback ? h('p', { className: 'dsh-runse-feedback', role: 'alert' }, feedback) : null,
      ),
      h('footer', { className: 'dsh-runse-footer' },
        h('button', { type: 'button', className: 'dsh-runse-action', onClick: () => dismiss(true) }, t('button.cancel')),
        h('button', { type: 'button', className: 'dsh-runse-action dsh-runse-action-primary', disabled: !selected, onClick: insert }, t('button.insert')),
      )), document.body) : null;
    
      return h(React.Fragment, null,
        h('span', { className: 'dsh-runse-root' },
          h('button', {
            ref: triggerRef,
            type: 'button',
            className: 'dsh-runse-trigger',
            title: t('button.title'),
            'aria-label': t('button.title'),
            'aria-haspopup': 'dialog',
            'aria-expanded': open,
            onClick: () => open ? dismiss(false) : openPicker(),
          }, h('span', { className: 'dsh-runse-trigger-icon', 'aria-hidden': true }, '⭐'),
            h('span', { className: 'dsh-runse-trigger-label' }, t('button.label'))),
        ),
        panel,
      );
    }
    
    function apply(ctx) {
      // The web shell fails the whole boot when an apply throws, and the locale and
      // slot surfaces are optional in a given profile. Every wiring step is
      // therefore caught: a missing surface costs the button, never the GUI.
      ctx.effect(() => {
        try {
          const style = document.createElement('style');
          style.id = STYLE_ID;
          style.textContent = CSS;
          document.head.appendChild(style);
          return () => style.remove();
        } catch {
          return () => {};
        }
      }, 'runse: composer styles');
    
      ctx.inject(['locale'], (localeCtx) => {
        // One effect per dictionary, each guarded on its own, so a single rejection
        // cannot cost the others. A profile with no locale service renders
        // dictionary keys instead of copy: degraded, not broken.
        const registerCopy = (...args) => {
          const label = typeof args[1] === 'string' ? args[1] : 'zh/en';
          ctx.effect(() => {
            try {
              return localeCtx.locale.register(...args);
            } catch {
              return () => {};
            }
          }, `runse: ${label} copy`);
        };
        registerCopy(NS, { zh, en });
        // DSH language packs can add Japanese. Registering this dictionary lets
        // the UI follow that locale without changing the user's global language list.
        registerCopy(NS, 'ja', ja);
        registerCopy(NS, 'ja-JP', ja);
      });
    
      ctx.inject(['slots'], (slotsCtx) => {
        const slots = slotsCtx.slots;
        return slots.inject('conversation.input.right', () => {
          try {
            return slots.register({
              name: 'conversation.input.right',
              id: 'runse-mode-picker',
              order: 65,
              locale: NS,
            }, ModePicker);
          } catch {
            return () => {};
          }
        });
      });
    }
    
    exports.name = 'runse';
    exports.inject = [];
    exports.apply = apply;
    
    return module.exports;
  }
});
