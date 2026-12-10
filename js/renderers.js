/* ==========================================================================
   UI Renderers — Home, 5 Principle Blocks, Search, Screens, Real Apps, Flashcards
   ========================================================================== */
(function (global) {
  'use strict';

  var HCIApp = global.HCIApp;

  function esc(str) {
    return HCIApp.escapeHtml(str);
  }

  // Escapes HTML while preserving safe inline emphasis tags used in definitions
  function formatInline(str) {
    var safe = esc(str);
    return safe
      .replace(/&lt;strong&gt;/g, '<strong>')
      .replace(/&lt;\/strong&gt;/g, '</strong>')
      .replace(/&lt;em&gt;/g, '<em>')
      .replace(/&lt;\/em&gt;/g, '</em>')
      .replace(/&lt;code&gt;/g, '<code>')
      .replace(/&lt;\/code&gt;/g, '</code>');
  }

  var BLOCK_NAV = {
    norman: {
      prevView: 'view-home',
      prevLabel: '← Volver al Inicio',
      nextView: 'view-nielsen',
      nextLabel: 'Siguiente: 2. Usabilidad (Nielsen) →'
    },
    nielsen: {
      prevView: 'view-norman',
      prevLabel: '← Anterior: Interacción (Norman)',
      nextView: 'view-brown',
      nextLabel: 'Siguiente: 3. Arquitectura (Brown) →'
    },
    brown: {
      prevView: 'view-nielsen',
      prevLabel: '← Anterior: Usabilidad (Nielsen)',
      nextView: 'view-inclusive',
      nextLabel: 'Siguiente: 4. Diseño Inclusivo →'
    },
    inclusive: {
      prevView: 'view-brown',
      prevLabel: '← Anterior: Arquitectura (Brown)',
      nextView: 'view-humanai',
      nextLabel: 'Siguiente: 5. Human-AI & Emergentes →'
    },
    humanai: {
      prevView: 'view-inclusive',
      prevLabel: '← Anterior: Diseño Inclusivo',
      nextView: 'view-screens',
      nextLabel: 'Siguiente: 6. Pantallas Anotadas (47/47) →'
    }
  };

  var BLOCK_LABELS = {
    norman: { label: '1. Interacción · Don Norman', dot: 'var(--norman)' },
    nielsen: { label: '2. Usabilidad · Jakob Nielsen', dot: 'var(--nielsen)' },
    brown: { label: '3. Arquitectura · Dan Brown', dot: 'var(--brown)' },
    inclusive: { label: '4. Diseño Inclusivo · UPC', dot: 'var(--inclusive)' },
    humanai: { label: '5. Human-AI & Interfaces Emergentes', dot: 'var(--humanai)' }
  };

  var SCREEN_SHORT_NAMES = {
    'scr-1': 'CampusRide',
    'scr-2': 'Billetera Ágil',
    'scr-3': 'VitalRuta',
    'scr-4': 'AulaAbierta',
    'scr-5': 'MercadoDirecto',
    'scr-6': 'ViajeSeguro'
  };

  function buildSearchIndex(p) {
    var parts = [
      p.title,
      p.subtitle,
      p.summary,
      p.badge,
      p.author,
      p.num
    ];
    if (Array.isArray(p.realLifeExamples)) {
      p.realLifeExamples.forEach(function (ex) {
        parts.push(ex.place, ex.detail);
      });
    }
    if (Array.isArray(p.visualExamples)) {
      p.visualExamples.forEach(function (vx) {
        parts.push(vx.tag, vx.title, vx.caption);
      });
    }
    return parts.filter(Boolean).join(' ');
  }

  function renderPrincipleCard(p, opts) {
    var isSearch = !!(opts && opts.isSearch);
    var idAttr = isSearch ? '' : ' id="' + esc(p.id) + '"';
    var searchText = buildSearchIndex(p);

    var realLifeHtml = '';
    if (Array.isArray(p.realLifeExamples) && p.realLifeExamples.length) {
      realLifeHtml =
        '<div class="p-card-examples">' +
          '<div class="ex-title">Ejemplos cotidianos en la vida real (' + p.realLifeExamples.length + ')</div>' +
          '<div class="real-life-grid">' +
            p.realLifeExamples.map(function (item) {
              return (
                '<div class="real-life-item">' +
                  '<strong>' + esc(item.place) + '</strong>' +
                  '<span>' + formatInline(item.detail) + '</span>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>';
    }

    var visualHtml = '';
    if (Array.isArray(p.visualExamples) && p.visualExamples.length) {
      visualHtml =
        '<div class="visual-examples-grid">' +
          p.visualExamples.map(function (vx, idx) {
            return (
              '<div class="visual-demo-box" data-ex-id="' + esc(vx.id) + '">' +
                '<div class="vdemo-head">' +
                  '<span class="vdemo-badge">Ej. ' + (idx + 1) + ' · ' + esc(vx.tag) + '</span>' +
                  '<strong class="vdemo-title">' + esc(vx.title) + '</strong>' +
                '</div>' +
                '<div class="demo-stage" data-ex-id="' + esc(vx.id) + '" data-principle-id="' + esc(p.id) + '"' +
                  (isSearch ? ' data-demo-scope="search"' : '') + '></div>' +
                '<p class="vdemo-caption">' + esc(vx.caption) + '</p>' +
              '</div>'
            );
          }).join('') +
        '</div>';
    }

    return (
      '<article class="p-card"' + idAttr +
        ' data-principle-id="' + esc(p.id) + '"' +
        ' data-section="' + esc(p.section) + '"' +
        ' data-subgroup="' + esc(p.subgroup || '') + '"' +
        ' data-search="' + esc(searchText) + '">' +
        '<div class="p-card-head">' +
          '<div class="p-card-meta">' +
            '<span class="badge badge-' + esc(p.section) + '">' + esc(p.badge) + '</span>' +
            '<span class="card-num">' + esc(p.num || '') + '</span>' +
          '</div>' +
          '<button type="button" class="master-btn" data-master-id="' + esc(p.id) + '" aria-pressed="false" title="Marcar como dominado">' +
            '<span class="m-check">○</span> <span class="m-lbl">Por repasar</span>' +
          '</button>' +
        '</div>' +
        '<div class="p-card-title-row">' +
          '<h3 class="p-card-title">' + esc(p.title) + '</h3>' +
          '<p class="p-card-sub">' + esc(p.subtitle) + '</p>' +
        '</div>' +
        '<div class="p-card-def">' + formatInline(p.summary) + '</div>' +
        realLifeHtml +
        visualHtml +
        '<div class="p-card-foot">' +
          '<span class="p-card-author-note">Autoría / Fuente: <strong>' + esc(p.author || p.badge) + '</strong></span>' +
          '<button type="button" class="jump-screen-btn" data-jump-principle="' + esc(p.id) + '">👁 Ver en pantalla anotada →</button>' +
        '</div>' +
      '</article>'
    );
  }

  function renderBlockView(blockId) {
    var meta = HCIApp.blocksMeta[blockId];
    var list = HCIApp.principlesByBlock[blockId];
    var viewEl = document.getElementById('view-' + blockId);
    if (!viewEl) return;

    if (!meta || !Array.isArray(list)) {
      viewEl.innerHTML =
        '<div class="sec-banner"><div><h2>Bloque "' + esc(blockId) + '"</h2>' +
        '<p>Los datos de este bloque aún no están cargados.</p></div></div>';
      return;
    }

    var nav = BLOCK_NAV[blockId] || {};
    var html = '';

    html +=
      '<div class="sec-banner">' +
        '<div>' +
          '<h2>' + esc(meta.title) + '</h2>' +
          '<p>' + esc(meta.subtitle) + '</p>' +
        '</div>' +
        '<span class="sec-pill-count">' + esc(meta.pillCount || (list.length + ' principios')) + '</span>' +
      '</div>';

    if (meta.callout) {
      html += '<div class="callout-banner">' + meta.callout + '</div>';
    }

    if (Array.isArray(meta.subgroups) && meta.subgroups.length) {
      html += '<div class="subtabs" role="tablist" aria-label="Subbloques Human-AI">';
      meta.subgroups.forEach(function (sg, idx) {
        html +=
          '<button type="button" class="subtab-btn' + (idx === 0 ? ' active' : '') + '"' +
          ' data-sub="' + esc(sg.panelId) + '" role="tab" aria-selected="' + (idx === 0 ? 'true' : 'false') + '">' +
          esc(sg.label) + '</button>';
      });
      html += '</div>';

      meta.subgroups.forEach(function (sg, idx) {
        var subItems = list.filter(function (p) { return p.subgroup === sg.id; });
        html +=
          '<div class="subpanel' + (idx === 0 ? ' active' : '') + '" id="' + esc(sg.panelId) + '">' +
            '<div class="cards-grid">' +
              subItems.map(function (p) { return renderPrincipleCard(p, { isSearch: false }); }).join('') +
            '</div>' +
          '</div>';
      });
    } else {
      html += '<div class="cards-grid">';
      html += list.map(function (p) { return renderPrincipleCard(p, { isSearch: false }); }).join('');
      html += '</div>';
    }

    html +=
      '<div class="sec-footer-nav">' +
        '<button type="button" class="btn-secondary" data-goto="' + esc(nav.prevView || 'view-home') + '">' + esc(nav.prevLabel || '← Anterior') + '</button>' +
        '<button type="button" class="btn-primary" data-goto="' + esc(nav.nextView || 'view-screens') + '">' + esc(nav.nextLabel || 'Siguiente →') + '</button>' +
      '</div>';

    viewEl.innerHTML = html;
  }

  function renderAllBlocks() {
    ['norman', 'nielsen', 'brown', 'inclusive', 'humanai'].forEach(renderBlockView);
    if (HCIApp.demoEngine && typeof HCIApp.demoEngine.mountDemos === 'function') {
      HCIApp.demoEngine.mountDemos(document.getElementById('viewContainer') || document, { scope: 'block' });
    }
  }

  function renderSearchResults(matches, query) {
    var grid = document.getElementById('searchResultsGrid');
    var summary = document.getElementById('searchSummary');
    if (!grid || !summary) return;

    if (!matches.length) {
      grid.innerHTML =
        '<div class="demo-card" style="padding:16px;text-align:center;">' +
          'No encontramos principios que coincidan con <strong>"' + esc(query) + '"</strong>. Prueba términos como <em>affordance</em>, <em>revelación</em>, <em>deshacer</em> o <em>agéntica</em>.' +
        '</div>';
      summary.textContent = '0 coincidencias para "' + query + '".';
      return;
    }

    grid.innerHTML = matches.map(function (p) {
      return renderPrincipleCard(p, { isSearch: true });
    }).join('');

    summary.textContent = 'Mostrando ' + matches.length + ' coincidencia(s) para "' + query + '".';

    if (HCIApp.demoEngine && typeof HCIApp.demoEngine.mountDemos === 'function') {
      HCIApp.demoEngine.mountDemos(grid, { scope: 'search' });
    }
  }

  function renderScreens() {
    var viewEl = document.getElementById('view-screens');
    if (!viewEl) return;

    var screens = HCIApp.screensData || [];
    var mapData = HCIApp.principleMapData || [];
    if (!screens.length) {
      viewEl.innerHTML =
        '<div class="sec-banner"><div><h2>6 · Pantallas Reales Anotadas (47 / 47)</h2>' +
        '<p>Cargando pantallas de muestra y mapa interactivo...</p></div></div>';
      return;
    }

    // Build quick num lookup from allPrinciples
    var numById = {};
    (HCIApp.allPrinciples || []).forEach(function (p) {
      numById[p.id] = p.num || '';
    });

    // Group map entries by 5 HCI blocks
    var grouped = { norman: [], nielsen: [], brown: [], inclusive: [], humanai: [] };
    mapData.forEach(function (entry) {
      if (grouped[entry.cat]) grouped[entry.cat].push(entry);
    });

    var mapGroupsHtml = ['norman', 'nielsen', 'brown', 'inclusive', 'humanai'].map(function (cat) {
      var entries = grouped[cat] || [];
      var info = BLOCK_LABELS[cat];
      if (!entries.length) return '';
      return (
        '<div class="cov-block-group">' +
          '<div class="cov-block-head">' +
            '<span class="cov-block-title"><i class="nav-dot" style="background:' + info.dot + '"></i>' + esc(info.label) + '</span>' +
            '<span>' + entries.length + ' principios</span>' +
          '</div>' +
          '<div class="cov-block-grid">' +
            entries.map(function (e) {
              var scrShort = SCREEN_SHORT_NAMES[e.scr] || e.scr;
              var numTag = numById[e.id] ? '<span class="cov-num">' + esc(numById[e.id]) + '</span>' : '';
              return (
                '<button type="button" class="cov-card" data-cat="' + esc(e.cat) + '"' +
                  ' data-jump-scr="' + esc(e.scr) + '" data-jump-pin="' + esc(e.pin) + '" data-pid="' + esc(e.id) + '">' +
                  '<div class="cov-card-top">' +
                    '<span class="cov-card-name">' + esc(e.name) + '</span>' +
                    '<span class="cov-done-dot" aria-hidden="true">○</span>' +
                  '</div>' +
                  '<div class="cov-card-meta">' +
                    '<span class="cov-scr-tag">' + esc(scrShort) + ' · Pin ' + esc(e.pin) + '</span>' +
                    numTag +
                  '</div>' +
                '</button>'
              );
            }).join('') +
          '</div>' +
        '</div>'
      );
    }).join('');

    var tabsHtml = screens.map(function (s, idx) {
      return '<button type="button" class="scr-tab' + (idx === 0 ? ' active' : '') + '" data-scr="' + esc(s.id) + '">' + esc(s.tabLabel) + '</button>';
    }).join('') + '<button type="button" class="scr-tab" data-scr="ALL">Ver las 6 juntas</button>';

    var panelsHtml = screens.map(function (s, idx) {
      var mockupFrame = '';
      if (s.device === 'mobile') {
        mockupFrame =
          '<div class="real-phone">' +
            '<div class="phone-status"><span>' + esc(s.statusLeft || '09:00') + '</span><span>' + esc(s.statusRight || '5G · 90%') + '</span></div>' +
            (s.mockupHtml || '') +
          '</div>';
      } else {
        mockupFrame =
          '<div class="real-desktop">' +
            '<div class="win-bar"><div class="win-dots"><span></span><span></span><span></span></div><div class="win-url">' + esc(s.url || 'app.hci.local') + '</div></div>' +
            '<div class="win-body">' + (s.mockupHtml || '') + '</div>' +
          '</div>';
      }

      var pinsHtml = (s.pins || []).map(function (pinObj) {
        return (
          '<button type="button" class="ins-item" data-scr="' + esc(s.id) + '" data-pin="' + esc(pinObj.pin) + '" data-cat="' + esc(pinObj.cat) + '">' +
            '<span class="ins-num cat-' + esc(pinObj.cat) + '">' + esc(pinObj.pin) + '</span>' +
            '<div class="ins-body">' +
              '<span class="ins-cat">' + esc(pinObj.catLabel) + '</span>' +
              '<strong class="ins-title">' + esc(pinObj.title) + '</strong>' +
              '<p class="ins-desc">' + esc(pinObj.desc) + '</p>' +
            '</div>' +
          '</button>'
        );
      }).join('');

      return (
        '<div class="screen-panel' + (idx === 0 ? ' active' : '') + '" id="' + esc(s.id) + '">' +
          '<div class="screen-studio">' +
            '<div class="screen-studio-head">' +
              '<div>' +
                '<span class="badge ' + esc(s.badgeClass || 'badge-norman') + '">' + esc(s.badge) + '</span>' +
                '<h3>' + esc(s.title) + '</h3>' +
                '<p>' + esc(s.subtitle) + '</p>' +
              '</div>' +
            '</div>' +
            '<div class="screen-split">' +
              '<div class="mockup-stage">' +
                mockupFrame +
                '<div class="stage-live-note" id="note-' + esc(s.id) + '">' +
                  '<strong>Toca o pasa el cursor sobre cualquier zona numerada</strong>' +
                  '<span>' + esc(s.noteHint || 'Aquí verás exactamente qué principio aplica en esa zona.') + '</span>' +
                '</div>' +
              '</div>' +
              '<div class="inspector-list" id="legend-' + esc(s.id) + '">' + pinsHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    viewEl.innerHTML =
      '<div class="sec-banner">' +
        '<div>' +
          '<h2>6 · Pantallas Reales Anotadas (Cobertura Completa 47 / 47)</h2>' +
          '<p>Selecciona cualquier principio en el mapa agrupado o inspecciona las <strong>6 pantallas de muestra (3 Mobile + 3 Desktop)</strong> para ver los 47 principios en acción.</p>' +
        '</div>' +
        '<span class="sec-pill-count">6 pantallas · 47/47 cubiertos</span>' +
      '</div>' +
      '<div class="coverage-bar-card">' +
        '<div class="cov-header">' +
          '<strong>Mapa interactivo 47 / 47 (Agrupado por bloque — clic directo al pin):</strong>' +
          '<button type="button" class="cov-toggle-btn" id="toggleCovBtn">Ocultar mapa ▴</button>' +
        '</div>' +
        '<div class="cov-map-blocks" id="covMatrix">' + mapGroupsHtml + '</div>' +
      '</div>' +
      '<div class="screen-tabs-row">' +
        '<div class="screen-tabs" id="screenTabs">' + tabsHtml + '</div>' +
        '<button type="button" class="hover-mode-toggle" id="hoverModeBtn">Modo panel: Todas visibles</button>' +
      '</div>' +
      '<div id="screensStageContainer">' + panelsHtml + '</div>' +
      '<div class="sec-footer-nav">' +
        '<button type="button" class="btn-secondary" data-goto="view-humanai">← Anterior: Human-AI</button>' +
        '<button type="button" class="btn-primary" data-goto="view-realapps">Siguiente: 7. Apps Reales en Acción →</button>' +
      '</div>';
  }

  function renderRealApps() {
    var viewEl = document.getElementById('view-realapps');
    if (!viewEl) return;

    var apps = HCIApp.realAppsData || [];
    if (!apps.length) {
      viewEl.innerHTML =
        '<div class="sec-banner"><div><h2>7 · Aplicaciones Reales en Acción</h2>' +
        '<p>Cargando capturas reales anotadas de plataformas...</p></div></div>';
      return;
    }

    var tabsHtml = apps.map(function (a, idx) {
      return (
        '<button type="button" class="realapp-tab' + (idx === 0 ? ' active' : '') + '" data-app="' + esc(a.id) + '">' +
          esc(a.name) +
        '</button>'
      );
    }).join('') + '<button type="button" class="realapp-tab" data-app="ALL">Ver todas (' + apps.length + ')</button>';

    var panelsHtml = apps.map(function (a, idx) {
      var inspectorHtml = (a.annotations || []).map(function (ann) {
        return (
          '<div class="realapp-ins-item" data-app="' + esc(a.id) + '" data-pin="' + esc(ann.pin) + '" data-cat="' + esc(ann.cat) + '" role="button" tabindex="0">' +
            '<span class="ins-num cat-' + esc(ann.cat) + '">' + esc(ann.pin) + '</span>' +
            '<div class="ins-body">' +
              '<span class="ins-cat">' + esc(ann.catLabel) + '</span>' +
              '<strong class="ins-title">' + esc(ann.title) + '</strong>' +
              '<p class="ins-desc">' + esc(ann.desc) + '</p>' +
              '<button type="button" class="realapp-jump-btn" data-nav-principle="' + esc(ann.principleId) + '">Ir al principio →</button>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      return (
        '<div class="realapp-panel' + (idx === 0 ? ' active' : '') + '" id="panel-' + esc(a.id) + '">' +
          '<div class="realapp-studio">' +
            '<div class="realapp-head">' +
              '<div>' +
                '<span class="badge badge-realapps">' + esc(a.category || 'App Real') + '</span>' +
                '<h3>' + esc(a.name) + ' — Captura real anotada</h3>' +
                '<p>' + esc(a.tagline || '') + '</p>' +
              '</div>' +
              '<span class="sec-pill-count">' + ((a.annotations || []).length) + ' principios señalados</span>' +
            '</div>' +
            '<div class="realapp-stage" data-app-id="' + esc(a.id) + '">' +
              '<div class="realapp-mockup-wrap">' +
                '<div class="realapp-window">' +
                  '<div class="realapp-browser-bar">' +
                    '<div class="win-dots"><span></span><span></span><span></span></div>' +
                    '<div class="win-url">' + esc(a.url || '') + '</div>' +
                  '</div>' +
                  '<div class="realapp-mockup" data-app-id="' + esc(a.id) + '"></div>' +
                '</div>' +
                '<div class="stage-live-note" id="note-' + esc(a.id) + '">' +
                  '<strong>Pasa el cursor o toca cualquier zona / pin numerado en la captura</strong>' +
                  '<span>Cada pin señala un elemento real de la plataforma y explica qué principio HCI aplica.</span>' +
                '</div>' +
              '</div>' +
              '<div class="realapp-inspector" id="inspector-' + esc(a.id) + '">' + inspectorHtml + '</div>' +
            '</div>' +
          '</div>' +
        '</div>'
      );
    }).join('');

    viewEl.innerHTML =
      '<div class="sec-banner">' +
        '<div>' +
          '<h2>7 · Aplicaciones Reales en Acción</h2>' +
          '<p>Explora <strong>capturas reales</strong> de <strong>YouTube, Figma, WhatsApp Web, Wikipedia, GitHub, Duolingo, Pinterest, Notion y Airbnb</strong>. Pasa el mouse o haz clic en las zonas marcadas para identificar cada principio HCI.</p>' +
        '</div>' +
        '<span class="sec-pill-count">' + apps.length + ' capturas reales</span>' +
      '</div>' +
      '<div class="realapp-tabs-row">' +
        '<div class="realapp-tabs" id="realAppTabs">' + tabsHtml + '</div>' +
      '</div>' +
      '<div id="realAppsContainer">' + panelsHtml + '</div>' +
      '<div class="sec-footer-nav">' +
        '<button type="button" class="btn-secondary" data-goto="view-screens">← Anterior: Pantallas Anotadas</button>' +
        '<button type="button" class="btn-primary" data-goto="view-flash">Siguiente: 8. Flashcards &amp; Checklist UI →</button>' +
      '</div>';

    if (HCIApp.demoEngine && typeof HCIApp.demoEngine.mountRealApps === 'function') {
      HCIApp.demoEngine.mountRealApps(viewEl);
    }
  }

  function renderFlashcards() {
    var viewEl = document.getElementById('view-flash');
    if (!viewEl) return;

    var cards = HCIApp.flashcardsData || [];
    var checks = HCIApp.checklistData || [];

    var checkHtml = checks.map(function (c) {
      return (
        '<label>' +
          '<input type="checkbox" class="ui-check-item" data-chk-id="' + esc(c.id) + '">' +
          '<span><strong>' + esc(c.title) + ':</strong> ' + formatInline(c.detail) + '</span>' +
        '</label>'
      );
    }).join('');

    viewEl.innerHTML =
      '<div class="sec-banner">' +
        '<div>' +
          '<h2>8 · Repaso Activo: Flashcards, Regla 60-30-10 y Checklist UI</h2>' +
          '<p>Practica conceptos clave con recuerdo activo y verifica tu propia interfaz con criterios de diseño HCI.</p>' +
        '</div>' +
        '<span class="sec-pill-count">' + (cards.length || 10) + ' tarjetas clave</span>' +
      '</div>' +
      '<div class="flash-box">' +
        '<div id="flashCounter" style="font-size:0.78rem;font-weight:800;color:var(--accent);">Tarjeta 1 de ' + (cards.length || 0) + '</div>' +
        '<div class="flash-q" id="flashQuestion"></div>' +
        '<div class="flash-a" id="flashAnswer"></div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:8px;">' +
          '<button type="button" id="flipFlashBtn" class="btn-primary">Ver respuesta</button>' +
          '<button type="button" id="prevFlashBtn" class="btn-secondary">← Anterior</button>' +
          '<button type="button" id="nextFlashBtn" class="btn-secondary">Siguiente →</button>' +
        '</div>' +
      '</div>' +
      '<div class="flash-box">' +
        '<h3 style="margin:0 0 6px;font-size:1.02rem;font-weight:800;">Regla 60-30-10 en Diseño Visual de Interfaces</h3>' +
        '<div class="rule-bar">' +
          '<div style="width:60%;background:#F4F7FB;color:#0F172A;">60% Superficie clara (#F4F7FB)</div>' +
          '<div style="width:30%;background:#0F172A;color:#FFFFFF;">30% Estructura e Ink (#0F172A)</div>' +
          '<div style="width:10%;background:#2563EB;color:#FFFFFF;">10% CTA</div>' +
        '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin:10px 0 8px;">' +
          '<h3 style="margin:0;font-size:1.02rem;font-weight:800;">Checklist de Autoevaluación de Diseño UI</h3>' +
          '<span class="demo-pill is-ok" id="checklistProgress">0 / ' + checks.length + ' revisados</span>' +
        '</div>' +
        '<div class="check-list" id="uiChecklist">' +
          (checkHtml || '<p style="color:var(--ink-muted);font-size:0.84rem;">Checklist cargándose...</p>') +
        '</div>' +
      '</div>' +
      '<div class="sec-footer-nav">' +
        '<button type="button" class="btn-secondary" data-goto="view-realapps">← Anterior: Apps Reales</button>' +
        '<button type="button" class="btn-primary" data-goto="view-home">Volver al Inicio 🏠</button>' +
      '</div>';
  }

  HCIApp.renderers = {
    renderPrincipleCard: renderPrincipleCard,
    renderBlockView: renderBlockView,
    renderAllBlocks: renderAllBlocks,
    renderSearchResults: renderSearchResults,
    renderScreens: renderScreens,
    renderRealApps: renderRealApps,
    renderFlashcards: renderFlashcards
  };
})(window);
