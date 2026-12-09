/* ==========================================================================
   Main Application Controller — Navigation, Search, Progress, Undo & Wiring
   ========================================================================== */
(function (global) {
  'use strict';

  var HCIApp = global.HCIApp;

  var STORAGE_KEYS = {
    mastered: 'hci_guide_mastered',
    showNums: 'hci_guide_show_nums',
    density: 'hci_guide_density',
    sidebar: 'hci_guide_sidebar_collapsed',
    checklist: 'hci_guide_checklist'
  };

  function safeGet(key, fallback) {
    try {
      var val = localStorage.getItem(key);
      return val === null ? fallback : val;
    } catch (e) {
      return fallback;
    }
  }

  function safeSet(key, val) {
    try {
      localStorage.setItem(key, val);
    } catch (e) {}
  }

  function initApp() {
    // 1. Render modular views from registered data
    if (HCIApp.renderers) {
      HCIApp.renderers.renderAllBlocks();
      HCIApp.renderers.renderScreens();
      HCIApp.renderers.renderRealApps();
      HCIApp.renderers.renderFlashcards();
    }

    var views = Array.prototype.slice.call(document.querySelectorAll('.view-panel'));
    var sideBtns = Array.prototype.slice.call(document.querySelectorAll('.nav-btn[data-view]'));
    var mobBtns = Array.prototype.slice.call(document.querySelectorAll('.m-nav-pill[data-view]'));
    var currentView = 'view-home';
    var lastNonSearchView = 'view-home';

    // Update sidebar counts dynamically if principles loaded
    var blockCounts = {
      norman: (HCIApp.principlesByBlock.norman || []).length,
      nielsen: (HCIApp.principlesByBlock.nielsen || []).length,
      brown: (HCIApp.principlesByBlock.brown || []).length,
      inclusive: (HCIApp.principlesByBlock.inclusive || []).length,
      humanai: (HCIApp.principlesByBlock.humanai || []).length
    };
    Object.keys(blockCounts).forEach(function (bid) {
      if (blockCounts[bid] > 0) {
        var el = document.getElementById('navCount-' + bid);
        if (el) el.textContent = String(blockCounts[bid]);
      }
    });

    /* ------------------------------------------------------------------------
       Toast with Undo (Norman Feedback + Nielsen H3 Control y libertad)
       ------------------------------------------------------------------------ */
    var toastEl = document.getElementById('appToast');
    var toastMsgEl = document.getElementById('toastMsg');
    var toastUndoBtn = document.getElementById('toastUndoBtn');
    var toastCloseBtn = document.getElementById('toastCloseBtn');
    var toastTimer = null;
    var activeUndoFn = null;

    function hideToast() {
      if (toastTimer) {
        clearTimeout(toastTimer);
        toastTimer = null;
      }
      if (toastEl) toastEl.classList.remove('is-visible');
      activeUndoFn = null;
    }

    function showToast(message, undoFn) {
      if (!toastEl || !toastMsgEl) return;
      if (toastTimer) clearTimeout(toastTimer);
      toastMsgEl.textContent = message;
      activeUndoFn = typeof undoFn === 'function' ? undoFn : null;
      if (toastUndoBtn) {
        toastUndoBtn.style.display = activeUndoFn ? 'inline-block' : 'none';
      }
      toastEl.classList.add('is-visible');
      toastTimer = setTimeout(hideToast, 4600);
    }

    if (toastUndoBtn) {
      toastUndoBtn.addEventListener('click', function () {
        var fn = activeUndoFn;
        hideToast();
        if (typeof fn === 'function') fn();
      });
    }
    if (toastCloseBtn) {
      toastCloseBtn.addEventListener('click', hideToast);
    }
    HCIApp.showToast = showToast;

    /* ------------------------------------------------------------------------
       View Switching & Subtabs
       ------------------------------------------------------------------------ */
    function showView(viewId, opts) {
      var exists = document.getElementById(viewId);
      if (!exists) return;
      currentView = viewId;
      if (viewId !== 'view-search') lastNonSearchView = viewId;

      views.forEach(function (v) { v.classList.toggle('active', v.id === viewId); });
      sideBtns.forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-view') === viewId); });
      mobBtns.forEach(function (b) { b.classList.toggle('active', b.getAttribute('data-view') === viewId); });

      if (!opts || !opts.skipScroll) {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    function activateHumanAiSubtab(panelId) {
      var view = document.getElementById('view-humanai');
      if (!view) return;
      var subBtns = view.querySelectorAll('.subtab-btn[data-sub]');
      var subPanels = view.querySelectorAll('.subpanel');
      for (var i = 0; i < subBtns.length; i++) {
        var match = subBtns[i].getAttribute('data-sub') === panelId;
        subBtns[i].classList.toggle('active', match);
        subBtns[i].setAttribute('aria-selected', String(match));
      }
      for (var j = 0; j < subPanels.length; j++) {
        subPanels[j].classList.toggle('active', subPanels[j].id === panelId);
      }
    }

    document.addEventListener('click', function (e) {
      var navBtn = e.target.closest('.nav-btn[data-view], .m-nav-pill[data-view]');
      if (navBtn) {
        showView(navBtn.getAttribute('data-view'));
        return;
      }
      var gotoBtn = e.target.closest('[data-goto]');
      if (gotoBtn) {
        showView(gotoBtn.getAttribute('data-goto'));
        return;
      }
      var subBtn = e.target.closest('.subtab-btn[data-sub]');
      if (subBtn) {
        activateHumanAiSubtab(subBtn.getAttribute('data-sub'));
      }
    });

    /* ------------------------------------------------------------------------
       Collapsible Sidebar, Optional Hashtags (# Etiquetas) & Compact Density
       ------------------------------------------------------------------------ */
    var sidebarCollapseBtn = document.getElementById('sidebarCollapseBtn');
    function applySidebarCollapsed(collapsed) {
      document.body.classList.toggle('sidebar-collapsed', collapsed);
      if (sidebarCollapseBtn) {
        sidebarCollapseBtn.setAttribute('aria-expanded', String(!collapsed));
        sidebarCollapseBtn.textContent = collapsed ? '»' : '«';
        sidebarCollapseBtn.title = collapsed ? 'Expandir menú lateral' : 'Colapsar menú lateral';
      }
      safeSet(STORAGE_KEYS.sidebar, String(collapsed));
    }
    if (sidebarCollapseBtn) {
      sidebarCollapseBtn.addEventListener('click', function () {
        applySidebarCollapsed(!document.body.classList.contains('sidebar-collapsed'));
      });
      if (safeGet(STORAGE_KEYS.sidebar, 'false') === 'true') {
        applySidebarCollapsed(true);
      }
    }

    var toggleNumsBtn = document.getElementById('toggleNumsBtn');
    var labNumsQuickBtn = document.getElementById('labNumsQuickBtn');
    function applyShowNums(show) {
      document.body.classList.toggle('hide-nums', !show);
      if (toggleNumsBtn) {
        toggleNumsBtn.setAttribute('aria-pressed', String(show));
        toggleNumsBtn.textContent = show ? '# Etiquetas: ON' : '# Etiquetas: OFF';
      }
      if (labNumsQuickBtn) {
        labNumsQuickBtn.setAttribute('aria-pressed', String(show));
        labNumsQuickBtn.textContent = show ? '# Etiquetas visibles' : '# Etiquetas ocultas';
      }
      safeSet(STORAGE_KEYS.showNums, String(show));
    }
    function toggleNums() {
      var currentlyShowing = !document.body.classList.contains('hide-nums');
      applyShowNums(!currentlyShowing);
    }
    if (toggleNumsBtn) toggleNumsBtn.addEventListener('click', toggleNums);
    if (labNumsQuickBtn) labNumsQuickBtn.addEventListener('click', toggleNums);
    applyShowNums(safeGet(STORAGE_KEYS.showNums, 'true') !== 'false');

    var toggleDensityBtn = document.getElementById('toggleDensityBtn');
    var labDensityQuickBtn = document.getElementById('labDensityQuickBtn');
    function applyCompactDensity(compact) {
      document.body.classList.toggle('density-compact', compact);
      if (toggleDensityBtn) {
        toggleDensityBtn.setAttribute('aria-pressed', String(compact));
        toggleDensityBtn.textContent = compact ? 'Vista compacta: ON' : 'Vista compacta';
      }
      if (labDensityQuickBtn) {
        labDensityQuickBtn.setAttribute('aria-pressed', String(compact));
        labDensityQuickBtn.textContent = compact ? 'Densidad: Compacta' : 'Densidad: Estándar';
      }
      safeSet(STORAGE_KEYS.density, compact ? 'compact' : 'normal');
    }
    function toggleDensity() {
      applyCompactDensity(!document.body.classList.contains('density-compact'));
    }
    if (toggleDensityBtn) toggleDensityBtn.addEventListener('click', toggleDensity);
    if (labDensityQuickBtn) labDensityQuickBtn.addEventListener('click', toggleDensity);
    applyCompactDensity(safeGet(STORAGE_KEYS.density, 'normal') === 'compact');

    /* ------------------------------------------------------------------------
       Home Live Practice Lab ("HCI en Esta Página")
       ------------------------------------------------------------------------ */
    var labLikeBtn = document.getElementById('labLikeBtn');
    var labStatusLine = document.getElementById('labStatusLine');
    var labLiked = false;
    function syncLabLikeUI() {
      if (labLikeBtn) {
        labLikeBtn.classList.toggle('is-active', labLiked);
        labLikeBtn.setAttribute('aria-pressed', String(labLiked));
        labLikeBtn.textContent = labLiked ? '★ Guardado en favoritos' : '☆ Probar Feedback';
      }
    }
    if (labLikeBtn) {
      labLikeBtn.addEventListener('click', function () {
        var prev = labLiked;
        labLiked = !labLiked;
        syncLabLikeUI();
        if (labStatusLine) {
          labStatusLine.textContent = labLiked
            ? 'Feedback + H3: Acción confirmada. Puedes revertirla desde el aviso flotante.'
            : 'Estado revertido: sin cambios pendientes.';
        }
        showToast(labLiked ? 'Práctica guardada con Feedback inmediato' : 'Práctica desmarcada', function () {
          labLiked = prev;
          syncLabLikeUI();
          if (labStatusLine) labStatusLine.textContent = 'Acción deshecha (H3 Control y libertad).';
        });
      });
    }

    var labDecBtn = document.getElementById('labDecBtn');
    var labIncBtn = document.getElementById('labIncBtn');
    var labCountVal = document.getElementById('labCountVal');
    var labCount = 2;
    function syncLabStepper() {
      if (labCountVal) labCountVal.textContent = labCount + ' / 5';
      if (labDecBtn) labDecBtn.disabled = labCount <= 1;
      if (labIncBtn) labIncBtn.disabled = labCount >= 5;
    }
    if (labDecBtn) {
      labDecBtn.addEventListener('click', function () {
        if (labCount > 1) {
          labCount--;
          syncLabStepper();
          if (labStatusLine) labStatusLine.textContent = 'Constraint activa: meta diaria ajustada a ' + labCount + ' principios (límite 1–5).';
        }
      });
    }
    if (labIncBtn) {
      labIncBtn.addEventListener('click', function () {
        if (labCount < 5) {
          labCount++;
          syncLabStepper();
          if (labStatusLine) labStatusLine.textContent = 'Constraint activa: meta diaria ajustada a ' + labCount + ' principios (límite 1–5).';
        }
      });
    }
    syncLabStepper();

    var labRevealBtn = document.getElementById('labRevealBtn');
    var labRevealPanel = document.getElementById('labRevealPanel');
    if (labRevealBtn && labRevealPanel) {
      labRevealBtn.addEventListener('click', function () {
        var open = labRevealPanel.style.display !== 'none';
        labRevealPanel.style.display = open ? 'none' : 'block';
        labRevealBtn.setAttribute('aria-expanded', String(!open));
        labRevealBtn.textContent = open ? 'Revelar paleta 60-30-10 ▾' : 'Ocultar paleta 60-30-10 ▴';
      });
    }

    /* ------------------------------------------------------------------------
       Mastery Progress Tracking + Undo Toast (Synchronized Across Views & Search)
       ------------------------------------------------------------------------ */
    var masteredSet = new Set();
    try {
      var savedMastered = JSON.parse(safeGet(STORAGE_KEYS.mastered, '[]'));
      if (Array.isArray(savedMastered)) {
        savedMastered.forEach(function (id) { masteredSet.add(id); });
      }
    } catch (e) {}

    function saveMastered() {
      safeSet(STORAGE_KEYS.mastered, JSON.stringify(Array.from(masteredSet)));
    }

    function syncProgress() {
      var total = (HCIApp.allPrinciples && HCIApp.allPrinciples.length) || 47;
      var count = masteredSet.size;
      var pct = total > 0 ? Math.round((count / total) * 100) : 0;

      var progressText = document.getElementById('progressText');
      var progressFill = document.getElementById('progressFill');
      var progressPct = document.getElementById('progressPct');
      var topbarChip = document.getElementById('topbarProgressChip');

      if (progressText) progressText.textContent = count + ' / ' + total;
      if (progressFill) progressFill.style.width = pct + '%';
      if (progressPct) progressPct.textContent = pct + '% completado';
      if (topbarChip) topbarChip.textContent = '✓ ' + count + '/' + total;

      var masterBtns = document.querySelectorAll('.master-btn[data-master-id]');
      for (var i = 0; i < masterBtns.length; i++) {
        var btn = masterBtns[i];
        var id = btn.getAttribute('data-master-id');
        var on = masteredSet.has(id);
        btn.setAttribute('aria-pressed', String(on));
        var chk = btn.querySelector('.m-check');
        var lbl = btn.querySelector('.m-lbl');
        if (chk) chk.textContent = on ? '✓' : '○';
        if (lbl) lbl.textContent = on ? 'Dominado' : 'Por repasar';
      }

      var cards = document.querySelectorAll('.p-card[data-principle-id]');
      for (var j = 0; j < cards.length; j++) {
        var pid = cards[j].getAttribute('data-principle-id');
        cards[j].classList.toggle('is-mastered', masteredSet.has(pid));
      }

      var covCards = document.querySelectorAll('.cov-card[data-pid]');
      for (var k = 0; k < covCards.length; k++) {
        var cpid = covCards[k].getAttribute('data-pid');
        var cOn = masteredSet.has(cpid);
        covCards[k].classList.toggle('is-mastered', cOn);
        var dot = covCards[k].querySelector('.cov-done-dot');
        if (dot) dot.textContent = cOn ? '✓' : '○';
      }
    }

    document.addEventListener('click', function (e) {
      var mBtn = e.target.closest('.master-btn[data-master-id]');
      if (!mBtn) return;
      var id = mBtn.getAttribute('data-master-id');
      var wasMastered = masteredSet.has(id);
      if (wasMastered) masteredSet.delete(id);
      else masteredSet.add(id);
      saveMastered();
      syncProgress();

      showToast(wasMastered ? 'Principio marcado "Por repasar"' : 'Principio marcado como "Dominado ✓"', function () {
        if (wasMastered) masteredSet.add(id);
        else masteredSet.delete(id);
        saveMastered();
        syncProgress();
      });
    });

    var resetProgressBtn = document.getElementById('progressResetBtn');
    if (resetProgressBtn) {
      resetProgressBtn.addEventListener('click', function () {
        if (masteredSet.size === 0) {
          showToast('Tu progreso ya está en 0.');
          return;
        }
        var snapshot = Array.from(masteredSet);
        masteredSet.clear();
        saveMastered();
        syncProgress();
        showToast('Progreso reiniciado (' + snapshot.length + ' marcados)', function () {
          snapshot.forEach(function (id) { masteredSet.add(id); });
          saveMastered();
          syncProgress();
        });
      });
    }

    syncProgress();

    /* ------------------------------------------------------------------------
       Global Live Search (Fresh Renderers + Demo Engine Mount + State Sync)
       ------------------------------------------------------------------------ */
    var searchInput = document.getElementById('globalSearch');
    var clearSearchBtn = document.getElementById('clearGlobalSearch');
    var exitSearchBtn = document.getElementById('exitSearchBtn');

    function closeSearch() {
      if (searchInput) searchInput.value = '';
      if (clearSearchBtn) clearSearchBtn.classList.remove('is-visible');
      showView(lastNonSearchView || 'view-home');
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        var raw = searchInput.value.trim();
        var q = HCIApp.normText(raw);
        if (clearSearchBtn) clearSearchBtn.classList.toggle('is-visible', !!q);

        if (!q) {
          if (currentView === 'view-search') showView(lastNonSearchView || 'view-home');
          return;
        }

        showView('view-search');
        var list = HCIApp.allPrinciples || [];
        var matches = list.filter(function (p) {
          var haystack = [
            p.title,
            p.subtitle,
            p.summary,
            p.badge,
            p.author,
            p.num
          ];
          if (Array.isArray(p.realLifeExamples)) {
            p.realLifeExamples.forEach(function (ex) {
              haystack.push(ex.place, ex.detail);
            });
          }
          if (Array.isArray(p.visualExamples)) {
            p.visualExamples.forEach(function (vx) {
              haystack.push(vx.tag, vx.title, vx.caption);
            });
          }
          return HCIApp.normText(haystack.join(' ')).indexOf(q) !== -1;
        });

        if (HCIApp.renderers) {
          HCIApp.renderers.renderSearchResults(matches, raw);
        }
        syncProgress();
      });

      searchInput.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
          closeSearch();
        }
      });
    }

    if (clearSearchBtn) clearSearchBtn.addEventListener('click', closeSearch);
    if (exitSearchBtn) exitSearchBtn.addEventListener('click', closeSearch);

    /* ------------------------------------------------------------------------
       Section 6: Annotated Screens & 47/47 Coverage Map
       ------------------------------------------------------------------------ */
    var hoverOnlyMode = false;
    var principleMap = new Map();
    (HCIApp.principleMapData || []).forEach(function (entry) {
      principleMap.set(entry.id, entry);
    });

    function activateScreenTab(scrId) {
      var scrTabs = document.querySelectorAll('#screenTabs .scr-tab[data-scr]');
      var scrPanels = document.querySelectorAll('#screensStageContainer .screen-panel');
      for (var i = 0; i < scrTabs.length; i++) {
        scrTabs[i].classList.toggle('active', scrTabs[i].getAttribute('data-scr') === scrId);
      }
      for (var j = 0; j < scrPanels.length; j++) {
        if (scrId === 'ALL') {
          scrPanels[j].classList.remove('active');
          scrPanels[j].classList.add('show-all-screens');
        } else {
          scrPanels[j].classList.remove('show-all-screens');
          scrPanels[j].classList.toggle('active', scrPanels[j].id === scrId);
        }
      }
    }

    function selectScreenPin(scrId, pinNum) {
      var panel = document.getElementById(scrId);
      if (!panel) return;
      var pinStr = String(pinNum);

      var zones = panel.querySelectorAll('.hs-zone');
      for (var i = 0; i < zones.length; i++) {
        zones[i].classList.toggle('is-active', zones[i].getAttribute('data-pin') === pinStr);
      }
      var pins = panel.querySelectorAll('.hs-pin');
      for (var j = 0; j < pins.length; j++) {
        pins[j].classList.toggle('is-active', pins[j].getAttribute('data-pin') === pinStr);
      }

      var activeTitle = '';
      var activeDesc = '';
      var items = panel.querySelectorAll('.ins-item');
      for (var k = 0; k < items.length; k++) {
        var match = items[k].getAttribute('data-pin') === pinStr;
        items[k].classList.toggle('is-active', match);
        if (match) {
          var catEl = items[k].querySelector('.ins-cat');
          var titleEl = items[k].querySelector('.ins-title');
          var descEl = items[k].querySelector('.ins-desc');
          activeTitle = (catEl ? catEl.textContent + ' · ' : '') + (titleEl ? titleEl.textContent : '');
          activeDesc = descEl ? descEl.textContent : '';
        }
      }

      var note = document.getElementById('note-' + scrId);
      if (note && activeTitle) {
        note.innerHTML = '<strong>' + HCIApp.escapeHtml(activeTitle) + '</strong><span>' + HCIApp.escapeHtml(activeDesc) + '</span>';
      }
    }

    function jumpToScreenPrinciple(pid, scrollToStage) {
      var entry = principleMap.get(pid);
      if (!entry) return;
      showView('view-screens');
      activateScreenTab(entry.scr);
      selectScreenPin(entry.scr, entry.pin);
      var covCards = document.querySelectorAll('.cov-card[data-pid]');
      for (var i = 0; i < covCards.length; i++) {
        covCards[i].classList.toggle('is-active', covCards[i].getAttribute('data-pid') === pid);
      }
      if (scrollToStage) {
        var scrEl = document.getElementById(entry.scr);
        if (scrEl) scrEl.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }
    }

    document.addEventListener('click', function (e) {
      var scrTab = e.target.closest('#screenTabs .scr-tab[data-scr]');
      if (scrTab) {
        activateScreenTab(scrTab.getAttribute('data-scr'));
        return;
      }

      var covCard = e.target.closest('.cov-card[data-pid]');
      if (covCard) {
        jumpToScreenPrinciple(covCard.getAttribute('data-pid'), true);
        return;
      }

      var jumpScrBtn = e.target.closest('.jump-screen-btn[data-jump-principle]');
      if (jumpScrBtn) {
        jumpToScreenPrinciple(jumpScrBtn.getAttribute('data-jump-principle'), false);
        return;
      }

      var hsZone = e.target.closest('.hs-zone[data-scr][data-pin]');
      if (hsZone) {
        e.stopPropagation();
        selectScreenPin(hsZone.getAttribute('data-scr'), hsZone.getAttribute('data-pin'));
        return;
      }

      var insItem = e.target.closest('#screensStageContainer .ins-item[data-scr][data-pin]');
      if (insItem) {
        selectScreenPin(insItem.getAttribute('data-scr'), insItem.getAttribute('data-pin'));
        return;
      }

      if (e.target.closest('#toggleCovBtn')) {
        var covMatrix = document.getElementById('covMatrix');
        var toggleBtn = document.getElementById('toggleCovBtn');
        if (covMatrix && toggleBtn) {
          var hidden = covMatrix.style.display === 'none';
          covMatrix.style.display = hidden ? 'flex' : 'none';
          toggleBtn.textContent = hidden ? 'Ocultar mapa ▴' : 'Mostrar mapa (47) ▾';
        }
        return;
      }

      if (e.target.closest('#hoverModeBtn')) {
        hoverOnlyMode = !hoverOnlyMode;
        var hBtn = document.getElementById('hoverModeBtn');
        if (hBtn) {
          hBtn.textContent = hoverOnlyMode ? 'Modo panel: Solo detalle activo' : 'Modo panel: Todas visibles';
        }
        var lists = document.querySelectorAll('#screensStageContainer .inspector-list');
        for (var i = 0; i < lists.length; i++) {
          lists[i].classList.toggle('hover-only', hoverOnlyMode);
        }
      }
    });

    // Hover exploration for screens (delegated via mouseover)
    var screensStage = document.getElementById('screensStageContainer');
    if (screensStage) {
      screensStage.addEventListener('mouseover', function (e) {
        var hsZone = e.target.closest('.hs-zone[data-scr][data-pin]');
        if (hsZone) {
          selectScreenPin(hsZone.getAttribute('data-scr'), hsZone.getAttribute('data-pin'));
          return;
        }
        var insItem = e.target.closest('.ins-item[data-scr][data-pin]');
        if (insItem) {
          selectScreenPin(insItem.getAttribute('data-scr'), insItem.getAttribute('data-pin'));
        }
      });
    }

    (HCIApp.screensData || []).forEach(function (scr) {
      selectScreenPin(scr.id, 1);
    });

    /* ------------------------------------------------------------------------
       Section 7: Real-World Apps Tabs & Cross-Subtab Jump Navigation
       ------------------------------------------------------------------------ */
    function activateRealAppTab(appId) {
      var tabs = document.querySelectorAll('#realAppTabs .realapp-tab[data-app]');
      var panels = document.querySelectorAll('#realAppsContainer .realapp-panel');
      for (var i = 0; i < tabs.length; i++) {
        tabs[i].classList.toggle('active', tabs[i].getAttribute('data-app') === appId);
      }
      for (var j = 0; j < panels.length; j++) {
        if (appId === 'ALL') {
          panels[j].classList.remove('active');
          panels[j].classList.add('show-all-apps');
        } else {
          panels[j].classList.remove('show-all-apps');
          panels[j].classList.toggle('active', panels[j].id === 'panel-' + appId);
        }
      }
    }

    document.addEventListener('click', function (e) {
      var appTab = e.target.closest('#realAppTabs .realapp-tab[data-app]');
      if (appTab) {
        activateRealAppTab(appTab.getAttribute('data-app'));
      }
    });

    var SUBGROUP_TO_PANEL = {
      'ai-cap': 'sub-cap',
      'emerging': 'sub-em',
      'control': 'sub-ctrl'
    };

    function navigateToPrinciple(pid) {
      var p = (HCIApp.allPrinciples || []).find(function (item) { return item.id === pid; });
      if (!p) {
        var fallbackEl = document.getElementById(pid);
        if (!fallbackEl) return;
        var parentView = fallbackEl.closest('.view-panel');
        if (parentView) showView(parentView.id, { skipScroll: true });
        fallbackEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
        return;
      }

      showView('view-' + p.section, { skipScroll: true });
      if (p.section === 'humanai' && p.subgroup && SUBGROUP_TO_PANEL[p.subgroup]) {
        activateHumanAiSubtab(SUBGROUP_TO_PANEL[p.subgroup]);
      }

      var card = document.getElementById(pid);
      if (card) {
        var prevHighlighted = document.querySelectorAll('.p-card.is-highlighted');
        for (var i = 0; i < prevHighlighted.length; i++) {
          prevHighlighted[i].classList.remove('is-highlighted');
        }
        card.classList.add('is-highlighted');
        setTimeout(function () {
          card.classList.remove('is-highlighted');
        }, 2200);
        card.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }

    HCIApp.navigateToPrinciple = navigateToPrinciple;
    HCIApp.jumpToScreenPrinciple = jumpToScreenPrinciple;

    /* ------------------------------------------------------------------------
       Section 8: Flashcards & Persistent UI Checklist
       ------------------------------------------------------------------------ */
    var flashcards = HCIApp.flashcardsData || [];
    var flashIdx = 0;
    var flashCounter = document.getElementById('flashCounter');
    var flashQuestion = document.getElementById('flashQuestion');
    var flashAnswer = document.getElementById('flashAnswer');
    var flipFlashBtn = document.getElementById('flipFlashBtn');

    function renderActiveFlashcard() {
      if (!flashcards.length) {
        if (flashQuestion) flashQuestion.textContent = 'Tarjetas de repaso cargándose...';
        return;
      }
      var item = flashcards[flashIdx];
      if (flashCounter) flashCounter.textContent = 'Tarjeta ' + (flashIdx + 1) + ' de ' + flashcards.length;
      if (flashQuestion) flashQuestion.textContent = item.q;
      if (flashAnswer) {
        flashAnswer.textContent = item.a;
        flashAnswer.classList.remove('visible');
      }
      if (flipFlashBtn) flipFlashBtn.textContent = 'Ver respuesta';
    }

    if (flipFlashBtn) {
      flipFlashBtn.addEventListener('click', function () {
        if (!flashAnswer) return;
        var vis = flashAnswer.classList.toggle('visible');
        flipFlashBtn.textContent = vis ? 'Ocultar respuesta' : 'Ver respuesta';
      });
    }
    var prevFlashBtn = document.getElementById('prevFlashBtn');
    var nextFlashBtn = document.getElementById('nextFlashBtn');
    if (prevFlashBtn) {
      prevFlashBtn.addEventListener('click', function () {
        if (!flashcards.length) return;
        flashIdx = (flashIdx - 1 + flashcards.length) % flashcards.length;
        renderActiveFlashcard();
      });
    }
    if (nextFlashBtn) {
      nextFlashBtn.addEventListener('click', function () {
        if (!flashcards.length) return;
        flashIdx = (flashIdx + 1) % flashcards.length;
        renderActiveFlashcard();
      });
    }
    renderActiveFlashcard();

    // Persistent UI Checklist
    var checkedSet = new Set();
    try {
      var savedChk = JSON.parse(safeGet(STORAGE_KEYS.checklist, '[]'));
      if (Array.isArray(savedChk)) savedChk.forEach(function (id) { checkedSet.add(id); });
    } catch (e) {}

    function syncChecklist() {
      var boxes = document.querySelectorAll('#uiChecklist .ui-check-item[data-chk-id]');
      var done = 0;
      for (var i = 0; i < boxes.length; i++) {
        var id = boxes[i].getAttribute('data-chk-id');
        var on = checkedSet.has(id);
        boxes[i].checked = on;
        if (on) done++;
      }
      var badge = document.getElementById('checklistProgress');
      if (badge) badge.textContent = done + ' / ' + boxes.length + ' revisados';
    }

    document.addEventListener('change', function (e) {
      var chk = e.target.closest('#uiChecklist .ui-check-item[data-chk-id]');
      if (!chk) return;
      var id = chk.getAttribute('data-chk-id');
      if (chk.checked) checkedSet.add(id);
      else checkedSet.delete(id);
      safeSet(STORAGE_KEYS.checklist, JSON.stringify(Array.from(checkedSet)));
      syncChecklist();
    });
    syncChecklist();

    /* ------------------------------------------------------------------------
       Optional URL Hash Deep Link
       ------------------------------------------------------------------------ */
    if (global.location && global.location.hash) {
      var h = global.location.hash.replace('#', '');
      var targetEl = document.getElementById(h);
      if (targetEl && targetEl.classList.contains('view-panel')) {
        showView(h, { skipScroll: true });
      } else if (h) {
        navigateToPrinciple(h);
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
  } else {
    initApp();
  }
})(window);
