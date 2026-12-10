/* ==========================================================================
   Reactive Demo & Real-App Engine (data-demo-* & data-app-*)
   Delegated events, focus/caret restoration, and hotspot isolation
   ========================================================================== */
(function (global) {
  'use strict';

  var HCIApp = global.HCIApp;
  var stageRecords = new WeakMap(); // .demo-stage -> { ex, state, scope }
  var realAppRecords = {};          // appId -> { app, state, activePin }
  var boundDemoContainers = new WeakSet();
  var boundRealAppContainers = new WeakSet();

  function hasBoundAncestor(el, boundSet) {
    var cur = el;
    while (cur) {
      if (boundSet.has(cur)) return true;
      cur = cur.parentElement;
    }
    return false;
  }

  function cloneState(obj) {
    if (!obj || typeof obj !== 'object') return {};
    try {
      return JSON.parse(JSON.stringify(obj));
    } catch (e) {
      var copy = {};
      Object.keys(obj).forEach(function (k) { copy[k] = obj[k]; });
      return copy;
    }
  }

  function parseKeyVal(raw) {
    var str = String(raw || '');
    var idx = str.indexOf(':');
    if (idx === -1) return { key: str, val: '' };
    return { key: str.slice(0, idx), val: str.slice(idx + 1) };
  }

  function coerceSetValue(rawVal, el, numAttrName) {
    if (rawVal === 'true') return true;
    if (rawVal === 'false') return false;
    if (el && (el.hasAttribute(numAttrName) || el.hasAttribute('data-demo-num') || el.hasAttribute('data-app-num'))) {
      var n = Number(rawVal);
      if (!isNaN(n)) return n;
    }
    return rawVal;
  }

  function applyStep(state, key, delta, el) {
    var cur = Number(state[key]);
    if (isNaN(cur)) cur = 0;
    var step = Number(el.getAttribute('data-step'));
    if (isNaN(step) || step === 0) step = 1;
    var next = cur + delta * step;
    if (el.hasAttribute('data-min')) {
      var minVal = Number(el.getAttribute('data-min'));
      if (!isNaN(minVal) && next < minVal) next = minVal;
    }
    if (el.hasAttribute('data-max')) {
      var maxVal = Number(el.getAttribute('data-max'));
      if (!isNaN(maxVal) && next > maxVal) next = maxVal;
    }
    state[key] = next;
  }

  function applyCycle(state, raw) {
    var parsed = parseKeyVal(raw);
    var opts = parsed.val.split(',').map(function (s) { return s.trim(); }).filter(Boolean);
    if (!opts.length) return;
    var curStr = String(state[parsed.key]);
    var idx = opts.indexOf(curStr);
    var nextStr = opts[(idx + 1) % opts.length];
    if (nextStr === 'true') state[parsed.key] = true;
    else if (nextStr === 'false') state[parsed.key] = false;
    else state[parsed.key] = nextStr;
  }

  function findExampleById(exId) {
    var list = HCIApp.allPrinciples || [];
    for (var i = 0; i < list.length; i++) {
      var exs = list[i].visualExamples || [];
      for (var j = 0; j < exs.length; j++) {
        if (exs[j] && exs[j].id === exId) return exs[j];
      }
    }
    return null;
  }

  function namespaceSearchSvgIds(html, exId) {
    if (!html || !exId) return html;
    // Prevent duplicate SVG gradient/clip/filter IDs when a card appears in search results
    var escaped = exId.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    return html
      .replace(new RegExp('id="' + escaped + '-([^"]+)"', 'g'), 'id="' + exId + '-srch-$1"')
      .replace(new RegExp('url\\(#' + escaped + '-([^)]+)\\)', 'g'), 'url(#' + exId + '-srch-$1)');
  }

  function renderStage(stageEl) {
    var rec = stageRecords.get(stageEl);
    if (!rec || !rec.ex || typeof rec.ex.render !== 'function') return;
    var html = rec.ex.render(rec.state);
    if (rec.scope === 'search') {
      html = namespaceSearchSvgIds(html, rec.ex.id);
    }
    stageEl.innerHTML = html;
  }

  function restoreFocus(container, selector, caretStart, caretEnd) {
    if (!container || !selector) return;
    var target = container.querySelector(selector);
    if (!target) return;
    try {
      target.focus({ preventScroll: true });
    } catch (e) {
      target.focus();
    }
    if (typeof caretStart === 'number' && typeof target.setSelectionRange === 'function') {
      try {
        target.setSelectionRange(caretStart, typeof caretEnd === 'number' ? caretEnd : caretStart);
      } catch (e) {}
    }
  }

  /* --------------------------------------------------------------------------
     1. Principle Visual Examples (data-demo-*)
     -------------------------------------------------------------------------- */
  function handleDemoClick(e) {
    var ctrl = e.target.closest(
      '[data-demo-toggle], [data-demo-set], [data-demo-inc], [data-demo-dec], [data-demo-cycle], [data-demo-act]'
    );
    if (!ctrl) return;
    var stageEl = ctrl.closest('.demo-stage');
    if (!stageEl) return;
    var rec = stageRecords.get(stageEl);
    if (!rec) return;

    var state = rec.state;
    if (ctrl.hasAttribute('data-demo-toggle')) {
      var tKey = ctrl.getAttribute('data-demo-toggle');
      state[tKey] = !state[tKey];
    } else if (ctrl.hasAttribute('data-demo-set')) {
      var kv = parseKeyVal(ctrl.getAttribute('data-demo-set'));
      state[kv.key] = coerceSetValue(kv.val, ctrl, 'data-demo-num');
    } else if (ctrl.hasAttribute('data-demo-inc')) {
      applyStep(state, ctrl.getAttribute('data-demo-inc'), 1, ctrl);
    } else if (ctrl.hasAttribute('data-demo-dec')) {
      applyStep(state, ctrl.getAttribute('data-demo-dec'), -1, ctrl);
    } else if (ctrl.hasAttribute('data-demo-cycle')) {
      applyCycle(state, ctrl.getAttribute('data-demo-cycle'));
    } else if (ctrl.hasAttribute('data-demo-act')) {
      var act = parseKeyVal(ctrl.getAttribute('data-demo-act'));
      if (typeof rec.ex.onAction === 'function') {
        var res = rec.ex.onAction(act.key, act.val, state, ctrl);
        if (res === false) return;
      }
    }

    renderStage(stageEl);
  }

  function handleDemoInputOrChange(e) {
    var ctrl = e.target.closest('[data-demo-input], [data-demo-range], [data-demo-select]');
    if (!ctrl) return;
    var stageEl = ctrl.closest('.demo-stage');
    if (!stageEl) return;
    var rec = stageRecords.get(stageEl);
    if (!rec) return;

    var state = rec.state;
    var selector = '';
    var selStart = null;
    var selEnd = null;

    if (ctrl.hasAttribute('data-demo-input') && e.type === 'input') {
      var iKey = ctrl.getAttribute('data-demo-input');
      state[iKey] = ctrl.value;
      selector = '[data-demo-input="' + iKey.replace(/"/g, '\\"') + '"]';
      selStart = typeof ctrl.selectionStart === 'number' ? ctrl.selectionStart : ctrl.value.length;
      selEnd = typeof ctrl.selectionEnd === 'number' ? ctrl.selectionEnd : selStart;
    } else if (ctrl.hasAttribute('data-demo-range') && (e.type === 'input' || e.type === 'change')) {
      var rKey = ctrl.getAttribute('data-demo-range');
      state[rKey] = Number(ctrl.value);
      selector = '[data-demo-range="' + rKey.replace(/"/g, '\\"') + '"]';
    } else if (ctrl.hasAttribute('data-demo-select') && e.type === 'change') {
      var sKey = ctrl.getAttribute('data-demo-select');
      state[sKey] = ctrl.value;
      selector = '[data-demo-select="' + sKey.replace(/"/g, '\\"') + '"]';
    } else {
      return;
    }

    renderStage(stageEl);
    restoreFocus(stageEl, selector, selStart, selEnd);
  }

  function bindDemoDelegation(containerEl) {
    if (!containerEl || hasBoundAncestor(containerEl, boundDemoContainers)) return;
    boundDemoContainers.add(containerEl);
    containerEl.addEventListener('click', handleDemoClick);
    containerEl.addEventListener('input', handleDemoInputOrChange);
    containerEl.addEventListener('change', handleDemoInputOrChange);
  }

  function mountDemos(rootEl, opts) {
    var root = rootEl || document;
    var scope = (opts && opts.scope) || 'block';
    var delegateTarget = document.getElementById('viewContainer') || (root === document ? document.body : root);
    bindDemoDelegation(delegateTarget);

    var stages = root.querySelectorAll('.demo-stage[data-ex-id]');
    for (var i = 0; i < stages.length; i++) {
      var stageEl = stages[i];
      var exId = stageEl.getAttribute('data-ex-id');
      var ex = findExampleById(exId);
      if (!ex) continue;
      if (!stageRecords.has(stageEl)) {
        stageRecords.set(stageEl, {
          ex: ex,
          state: cloneState(ex.initialState || {}),
          scope: scope
        });
      }
      renderStage(stageEl);
    }
  }

  /* --------------------------------------------------------------------------
     2. Real-World Apps Engine (data-app-* & Hotspot Isolation)
     -------------------------------------------------------------------------- */
  function syncRealAppPinUI(appId, pinNum) {
    var rec = realAppRecords[appId];
    if (!rec) return;
    rec.activePin = String(pinNum);

    var stage = document.querySelector('.realapp-stage[data-app-id="' + appId + '"]');
    if (!stage) return;

    var zones = stage.querySelectorAll('.app-hs-zone');
    for (var i = 0; i < zones.length; i++) {
      zones[i].classList.toggle('is-active', zones[i].getAttribute('data-pin') === rec.activePin);
    }
    var pins = stage.querySelectorAll('.app-hs-pin');
    for (var j = 0; j < pins.length; j++) {
      pins[j].classList.toggle('is-active', pins[j].getAttribute('data-pin') === rec.activePin);
    }

    var activeTitle = '';
    var activeDesc = '';
    var items = stage.querySelectorAll('.realapp-ins-item');
    for (var k = 0; k < items.length; k++) {
      var match = items[k].getAttribute('data-pin') === rec.activePin;
      items[k].classList.toggle('is-active', match);
      if (match) {
        var catEl = items[k].querySelector('.ins-cat');
        var titleEl = items[k].querySelector('.ins-title');
        var descEl = items[k].querySelector('.ins-desc');
        activeTitle = (catEl ? catEl.textContent + ' · ' : '') + (titleEl ? titleEl.textContent : '');
        activeDesc = descEl ? descEl.textContent : '';
      }
    }

    var note = document.getElementById('note-' + appId);
    if (note && activeTitle) {
      note.innerHTML = '<strong>' + HCIApp.escapeHtml(activeTitle) + '</strong><span>' + HCIApp.escapeHtml(activeDesc) + '</span>';
    }
  }

  function renderRealAppMockup(appId) {
    var rec = realAppRecords[appId];
    if (!rec || !rec.app || typeof rec.app.renderMockup !== 'function') return;
    var mockupEl = document.querySelector('.realapp-mockup[data-app-id="' + appId + '"]');
    if (!mockupEl) return;
    mockupEl.innerHTML = rec.app.renderMockup(rec.state, rec.activePin);
    syncRealAppPinUI(appId, rec.activePin);
  }

  function selectRealAppPin(appId, pinNum) {
    if (!realAppRecords[appId]) return;
    syncRealAppPinUI(appId, pinNum);
  }

  function handleRealAppClick(e) {
    var stage = e.target.closest('.realapp-stage[data-app-id]');
    if (!stage) return;
    var appId = stage.getAttribute('data-app-id');
    var rec = realAppRecords[appId];
    if (!rec) return;

    // 0) Jump back to principle card link inside inspector
    var jumpBtn = e.target.closest('[data-nav-principle]');
    if (jumpBtn) {
      e.stopPropagation();
      var pid = jumpBtn.getAttribute('data-nav-principle');
      if (typeof HCIApp.navigateToPrinciple === 'function') {
        HCIApp.navigateToPrinciple(pid);
      }
      return;
    }

    // 1) Explicit pin badge click selects hotspot pin
    var pinBtn = e.target.closest('.app-hs-pin[data-pin]');
    if (pinBtn) {
      e.stopPropagation();
      selectRealAppPin(appId, pinBtn.getAttribute('data-pin'));
      return;
    }

    // 2) Inspector item click selects hotspot pin
    var insItem = e.target.closest('.realapp-ins-item[data-pin]');
    if (insItem) {
      selectRealAppPin(appId, insItem.getAttribute('data-pin'));
      return;
    }

    // 3) Interactive app control isolation inside .realapp-mockup
    var appCtrl = e.target.closest(
      '[data-app-toggle], [data-app-set], [data-app-inc], [data-app-dec], [data-app-cycle], [data-app-act]'
    );
    if (appCtrl) {
      e.stopPropagation();
      var state = rec.state;
      if (appCtrl.hasAttribute('data-app-toggle')) {
        var tKey = appCtrl.getAttribute('data-app-toggle');
        state[tKey] = !state[tKey];
      } else if (appCtrl.hasAttribute('data-app-set')) {
        var kv = parseKeyVal(appCtrl.getAttribute('data-app-set'));
        state[kv.key] = coerceSetValue(kv.val, appCtrl, 'data-app-num');
      } else if (appCtrl.hasAttribute('data-app-inc')) {
        applyStep(state, appCtrl.getAttribute('data-app-inc'), 1, appCtrl);
      } else if (appCtrl.hasAttribute('data-app-dec')) {
        applyStep(state, appCtrl.getAttribute('data-app-dec'), -1, appCtrl);
      } else if (appCtrl.hasAttribute('data-app-cycle')) {
        applyCycle(state, appCtrl.getAttribute('data-app-cycle'));
      } else if (appCtrl.hasAttribute('data-app-act')) {
        var act = parseKeyVal(appCtrl.getAttribute('data-app-act'));
        if (typeof rec.app.onAction === 'function') {
          var res = rec.app.onAction(act.key, act.val, state, appCtrl);
          if (res === false) return;
        }
      }
      renderRealAppMockup(appId);
      return;
    }

    // Also isolate native inputs/selects/textareas inside .app-hs-zone so focusing/typing doesn't hijack pin
    var nativeCtrl = e.target.closest('[data-app-input], [data-app-range], [data-app-select], input, select, textarea');
    if (nativeCtrl && nativeCtrl.closest('.realapp-mockup')) {
      e.stopPropagation();
      return;
    }

    // 4) Clicking non-control area of .app-hs-zone selects its annotation pin
    var zone = e.target.closest('.app-hs-zone[data-pin]');
    if (zone) {
      e.stopPropagation();
      selectRealAppPin(appId, zone.getAttribute('data-pin'));
    }
  }

  function handleRealAppInputOrChange(e) {
    var ctrl = e.target.closest('[data-app-input], [data-app-range], [data-app-select]');
    if (!ctrl) return;
    var stage = ctrl.closest('.realapp-stage[data-app-id]');
    if (!stage) return;
    var appId = stage.getAttribute('data-app-id');
    var rec = realAppRecords[appId];
    if (!rec) return;

    e.stopPropagation();
    var state = rec.state;
    var selector = '';
    var selStart = null;
    var selEnd = null;

    if (ctrl.hasAttribute('data-app-input') && e.type === 'input') {
      var iKey = ctrl.getAttribute('data-app-input');
      state[iKey] = ctrl.value;
      selector = '[data-app-input="' + iKey.replace(/"/g, '\\"') + '"]';
      selStart = typeof ctrl.selectionStart === 'number' ? ctrl.selectionStart : ctrl.value.length;
      selEnd = typeof ctrl.selectionEnd === 'number' ? ctrl.selectionEnd : selStart;
    } else if (ctrl.hasAttribute('data-app-range') && (e.type === 'input' || e.type === 'change')) {
      var rKey = ctrl.getAttribute('data-app-range');
      state[rKey] = Number(ctrl.value);
      selector = '[data-app-range="' + rKey.replace(/"/g, '\\"') + '"]';
    } else if (ctrl.hasAttribute('data-app-select') && e.type === 'change') {
      var sKey = ctrl.getAttribute('data-app-select');
      state[sKey] = ctrl.value;
      selector = '[data-app-select="' + sKey.replace(/"/g, '\\"') + '"]';
    } else {
      return;
    }

    renderRealAppMockup(appId);
    var mockupEl = stage.querySelector('.realapp-mockup[data-app-id="' + appId + '"]');
    restoreFocus(mockupEl, selector, selStart, selEnd);
  }

  function handleRealAppMouseOver(e) {
    var target = e.target;
    if (!target || !target.closest) return;
    var stage = target.closest('.realapp-stage');
    if (!stage) return;
    var appId = stage.getAttribute('data-app-id');
    var pinHolder = target.closest('.app-hs-zone[data-pin], .app-hs-pin[data-pin], .realapp-ins-item[data-pin]');
    if (!pinHolder) return;
    var pinNum = pinHolder.getAttribute('data-pin');
    var rec = realAppRecords[appId];
    if (rec && rec.activePin !== String(pinNum)) {
      selectRealAppPin(appId, pinNum);
    }
  }

  function bindRealAppDelegation(containerEl) {
    if (!containerEl || hasBoundAncestor(containerEl, boundRealAppContainers)) return;
    boundRealAppContainers.add(containerEl);
    containerEl.addEventListener('click', handleRealAppClick);
    containerEl.addEventListener('mouseover', handleRealAppMouseOver);
    containerEl.addEventListener('input', handleRealAppInputOrChange);
    containerEl.addEventListener('change', handleRealAppInputOrChange);
  }

  function mountRealApps(rootEl) {
    var root = rootEl || document;
    var delegateTarget = document.getElementById('viewContainer') || (root === document ? document.body : root);
    bindRealAppDelegation(delegateTarget);

    var apps = HCIApp.realAppsData || [];
    for (var i = 0; i < apps.length; i++) {
      var app = apps[i];
      if (!app || !app.id) continue;
      if (!realAppRecords[app.id]) {
        var defaultPin = (app.annotations && app.annotations[0] && app.annotations[0].pin) || 1;
        realAppRecords[app.id] = {
          app: app,
          state: cloneState(app.initialState || {}),
          activePin: String(defaultPin)
        };
      }
      renderRealAppMockup(app.id);
    }
  }

  HCIApp.demoEngine = {
    mountDemos: mountDemos,
    mountRealApps: mountRealApps,
    selectRealAppPin: selectRealAppPin,
    renderRealAppMockup: renderRealAppMockup
  };
})(window);
