/* ==========================================================================
   window.HCIApp Namespace & Shared Helpers (Classic Script / file:// Safe)
   ========================================================================== */
(function (global) {
  'use strict';

  var BLOCK_ORDER = ['norman', 'nielsen', 'brown', 'inclusive', 'humanai'];

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function normText(str) {
    if (str === null || str === undefined) return '';
    var s = String(str);
    if (typeof s.normalize === 'function') {
      s = s.normalize('NFD').replace(/[\u0300-\u036f]/g, '');
    }
    return s.toLowerCase();
  }

  function rebuildAllPrinciples(app) {
    var list = [];
    var seenIds = {};
    var i, j, blockId, arr;

    for (i = 0; i < BLOCK_ORDER.length; i++) {
      blockId = BLOCK_ORDER[i];
      arr = app.principlesByBlock[blockId];
      if (Array.isArray(arr)) {
        for (j = 0; j < arr.length; j++) {
          if (arr[j] && arr[j].id && !seenIds[arr[j].id]) {
            seenIds[arr[j].id] = true;
            list.push(arr[j]);
          }
        }
      }
    }

    // Include any additional blocks registered outside BLOCK_ORDER
    Object.keys(app.principlesByBlock).forEach(function (k) {
      if (BLOCK_ORDER.indexOf(k) === -1 && Array.isArray(app.principlesByBlock[k])) {
        app.principlesByBlock[k].forEach(function (p) {
          if (p && p.id && !seenIds[p.id]) {
            seenIds[p.id] = true;
            list.push(p);
          }
        });
      }
    });

    app.allPrinciples = list;
  }

  var HCIApp = global.HCIApp || {};

  HCIApp.blocksMeta = HCIApp.blocksMeta || {};
  HCIApp.principlesByBlock = HCIApp.principlesByBlock || {};
  HCIApp.allPrinciples = HCIApp.allPrinciples || [];
  HCIApp.screensData = HCIApp.screensData || [];
  HCIApp.principleMapData = HCIApp.principleMapData || [];
  HCIApp.realAppsData = HCIApp.realAppsData || [];
  HCIApp.flashcardsData = HCIApp.flashcardsData || [];
  HCIApp.checklistData = HCIApp.checklistData || [];

  HCIApp.escapeHtml = escapeHtml;
  HCIApp.normText = normText;

  HCIApp.registerBlock = function (meta, principles) {
    if (!meta || !meta.id) return;
    HCIApp.blocksMeta[meta.id] = meta;
    HCIApp.principlesByBlock[meta.id] = Array.isArray(principles) ? principles.slice() : [];
    rebuildAllPrinciples(HCIApp);
  };

  global.HCIApp = HCIApp;
})(window);
