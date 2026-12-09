/* ============================================================================
   js/data-realapps.js
   5 Interactive Real-World App Recreations (YouTube, Facebook, Figma, WhatsApp, Spotify)
   ============================================================================ */
(function (HCI) {
  "use strict";

  function esc(val) {
    if (typeof HCI.escapeHtml === "function") return HCI.escapeHtml(val);
    return String(val == null ? "" : val)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function isAct(activePin, pin) {
    return Number(activePin) === pin ? " is-active" : "";
  }

  function pinBtn(appId, pin, cat) {
    return (
      '<button type="button" class="app-hs-pin cat-' + cat + ' pin-inline" data-app="' + appId + '" data-pin="' + pin + '" style="position:static;display:inline-grid;place-items:center;flex-shrink:0;margin:0;" aria-label="Principio ' + pin + '">' +
      pin +
      "</button>"
    );
  }

  /* Static catalogs for YouTube, WhatsApp, Spotify */
  var YT_VIDEOS = [
    { id: "v1", title: "Affordance y Signifiers en productos reales", ch: "UX Lab · 12:40", cat: "Diseño UX", bg: "#DBEAFE", fg: "#1E40AF" },
    { id: "v2", title: "Diseño Inclusivo: Subtítulos y contraste AA", ch: "AccesoDigital · 08:15", cat: "Accesibilidad", bg: "#D1FAE5", fg: "#065F46" },
    { id: "v3", title: "Human-in-the-loop en interfaces con IA", ch: "AI Design · 15:20", cat: "IA", bg: "#FFEDD5", fg: "#9A3412" },
    { id: "v4", title: "Las 10 heurísticas de Nielsen explicadas", ch: "HCI Studio · 10:05", cat: "Diseño UX", bg: "#EDE9FE", fg: "#5B21B6" }
  ];

  var WA_CHATS = [
    { name: "Equipo UX", preview: "Nota de voz · 0:24", time: "15:40", unread: 2 },
    { name: "Prof. Laura · HCI", preview: "Revisemos la arquitectura", time: "14:12", unread: 0 },
    { name: "Grupo Proyecto", preview: "Prototipo listo en Figma", time: "Ayer", unread: 0 }
  ];

  var SP_TRACKS = [
    { title: "Deep Focus Waves", artist: "Lo-Fi Studio", duration: "3:42", ai: false, reason: "" },
    { title: "Midnight Syntax", artist: "Synthwave Lab", duration: "4:08", ai: true, reason: "Sugerida por IA: tempo 92 BPM afín a tu sesión de estudio" },
    { title: "Cafe Rain Ambient", artist: "Acoustic Flow", duration: "2:55", ai: false, reason: "" }
  ];

  HCI.realAppsData = [
    /* ======================================================================
       1. YOUTUBE
       ====================================================================== */
    {
      id: "app-youtube",
      name: "YouTube",
      category: "Video & Streaming",
      accent: "#FF0033",
      url: "youtube.com/watch?v=hci-ux-design",
      tagline: "Reproductor multimodal, subtítulos inclusivos, control de ritmo y recomendación filtrable.",
      initialState: {
        playing: false,
        cc: true,
        speed: "1x",
        liked: false,
        likes: 1420,
        subscribed: false,
        filter: "Todos",
        progress: 38
      },
      onAction: function (action, payload, state) {
        if (action === "toggleLike") {
          state.liked = !state.liked;
          state.likes = state.liked ? Number(state.likes || 1420) + 1 : Math.max(0, Number(state.likes || 1421) - 1);
        } else if (action === "toggleSub") {
          state.subscribed = !state.subscribed;
        }
      },
      renderMockup: function (state, activePin) {
        var id = "app-youtube";
        var prog = Math.max(0, Math.min(100, Number(state.progress) || 0));
        var totalSec = 760;
        var curSec = Math.round((prog / 100) * totalSec);
        var curMin = Math.floor(curSec / 60);
        var curRem = curSec % 60;
        var curStr = curMin + ":" + (curRem < 10 ? "0" : "") + curRem;
        var filters = ["Todos", "Diseño UX", "IA", "Accesibilidad"];
        var filteredVideos = YT_VIDEOS.filter(function (v) {
          return state.filter === "Todos" || v.cat === state.filter;
        });

        var waveBars = "";
        var barHeights = state.playing ? [18, 30, 22, 34, 16, 28, 24] : [8, 10, 8, 12, 8, 10, 8];
        for (var i = 0; i < barHeights.length; i++) {
          waveBars += '<rect x="' + (120 + i * 16) + '" y="' + (76 - barHeights[i]) + '" width="8" height="' + barHeights[i] + '" rx="4" fill="' + (state.playing ? "#FF0033" : "#475569") + '" opacity="0.88"/>';
        }

        return (
          '<div class="ra-yt-layout">' +
            '<div style="display:flex;flex-direction:column;gap:8px;min-width:0;">' +
              /* Top Mini Bar */
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 2px;flex-wrap:wrap;">' +
                '<div style="display:inline-flex;align-items:center;gap:6px;font-weight:800;font-size:0.86rem;color:#0F172A;">' +
                  '<svg width="24" height="17" viewBox="0 0 24 17" aria-hidden="true">' +
                    '<defs><linearGradient id="' + id + '-ytgrad" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#FF0033"/><stop offset="100%" stop-color="#CC0029"/></linearGradient></defs>' +
                    '<rect width="24" height="17" rx="4.5" fill="url(#' + id + '-ytgrad)"/>' +
                    '<polygon points="10,4.5 16.5,8.5 10,12.5" fill="#FFFFFF"/>' +
                  '</svg>' +
                  '<span>YouTube</span>' +
                '</div>' +
                '<span style="font-size:0.71rem;color:#475569;background:#F1F5F9;padding:3px 9px;border-radius:999px;border:1px solid #CBD5E1;">🔍 Principios HCI en práctica</span>' +
              '</div>' +

              /* Video Stage + CC + Player Controls */
              '<div style="background:#0F172A;border-radius:10px;overflow:hidden;color:#FFFFFF;border:1px solid #1E293B;">' +
                '<div style="position:relative;">' +
                  '<svg viewBox="0 0 340 132" width="100%" style="display:block;background:#0F172A;" role="img" aria-label="Reproductor de video YouTube">' +
                    '<defs>' +
                      '<linearGradient id="' + id + '-stage" x1="0" y1="0" x2="1" y2="1">' +
                        '<stop offset="0%" stop-color="#0F172A"/>' +
                        '<stop offset="100%" stop-color="#1E293B"/>' +
                      '</linearGradient>' +
                    '</defs>' +
                    '<rect width="340" height="132" fill="url(#' + id + '-stage)"/>' +
                    waveBars +
                    '<circle cx="170" cy="60" r="22" fill="' + (state.playing ? "rgba(255,0,51,0.9)" : "rgba(255,255,255,0.16)") + '" stroke="#FFFFFF" stroke-width="1.5"/>' +
                    (state.playing
                      ? '<rect x="163" y="51" width="5" height="18" rx="1.5" fill="#FFFFFF"/><rect x="172" y="51" width="5" height="18" rx="1.5" fill="#FFFFFF"/>'
                      : '<polygon points="165,50 181,60 165,70" fill="#FFFFFF"/>') +
                    '<text x="12" y="20" font-size="9.5" font-weight="700" fill="#CBD5E1">' + (state.playing ? "▶ Reproduciendo · " : "⏸ En pausa · ") + esc(state.speed) + '</text>' +
                  '</svg>' +
                  '<div class="app-hs-zone' + isAct(activePin, 1) + '" data-app="' + id + '" data-pin="1" data-cat="inclusive" style="position:absolute;left:8px;right:8px;bottom:6px;background:' + (state.cc ? "rgba(2,6,23,0.88)" : "rgba(15,23,42,0.75)") + ';color:' + (state.cc ? "#F8FAFC" : "#CBD5E1") + ';padding:4px 8px;border-radius:6px;font-size:0.71rem;display:flex;align-items:center;justify-content:center;gap:6px;border:' + (state.cc ? "1px solid rgba(255,255,255,0.22)" : "1px dashed rgba(255,255,255,0.3)") + ';">' +
                    pinBtn(id, 1, "inclusive") +
                    '<span>' + (state.cc ? "[CC] «El significante guía al usuario hacia la acción exacta.»" : "Subtítulos CC desactivados (pulsa [CC] para reactivar)") + '</span>' +
                  '</div>' +
                '</div>' +

                /* Player Controls Row */
                '<div style="padding:7px 9px;background:#1E293B;display:flex;flex-direction:column;gap:6px;">' +
                  '<div class="app-hs-zone' + isAct(activePin, 3) + '" data-app="' + id + '" data-pin="3" data-cat="norman" style="display:flex;align-items:center;gap:6px;padding:2px 4px;">' +
                    '<button type="button" class="ra-btn" data-app-toggle="playing" style="background:#FF0033;color:#FFFFFF;border-color:#FF0033;padding:3px 9px;flex-shrink:0;">' +
                      (state.playing ? "⏸ Pausar" : "▶ Play") +
                    '</button>' +
                    '<input type="range" min="0" max="100" value="' + prog + '" data-app-range="progress" aria-label="Progreso del video" style="flex:1;accent-color:#FF0033;cursor:pointer;">' +
                    '<span style="font-size:0.69rem;color:#E2E8F0;font-weight:700;white-space:nowrap;">' + curStr + ' / 12:40</span>' +
                    pinBtn(id, 3, "norman") +
                  '</div>' +

                  '<div class="app-hs-zone' + isAct(activePin, 2) + '" data-app="' + id + '" data-pin="2" data-cat="inclusive" style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;padding:2px 4px;">' +
                    '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                      '<button type="button" class="ra-btn' + (state.cc ? " is-active" : "") + '" data-app-toggle="cc" style="' + (state.cc ? "background:#059669;border-color:#059669;color:#FFFFFF;" : "") + '">CC ' + (state.cc ? "ON" : "OFF") + '</button>' +
                      '<label style="display:inline-flex;align-items:center;gap:4px;font-size:0.7rem;color:#E2E8F0;font-weight:700;">Vel:' +
                        '<select data-app-select="speed" aria-label="Velocidad de reproducción" style="background:#0F172A;color:#FFFFFF;border:1px solid #475569;border-radius:6px;padding:2px 6px;font-size:0.71rem;font-weight:700;">' +
                          '<option value="0.75x"' + (state.speed === "0.75x" ? " selected" : "") + '>0.75x</option>' +
                          '<option value="1x"' + (state.speed === "1x" ? " selected" : "") + '>1x</option>' +
                          '<option value="1.25x"' + (state.speed === "1.25x" ? " selected" : "") + '>1.25x</option>' +
                          '<option value="1.5x"' + (state.speed === "1.5x" ? " selected" : "") + '>1.5x</option>' +
                          '<option value="2x"' + (state.speed === "2x" ? " selected" : "") + '>2x</option>' +
                        '</select>' +
                      '</label>' +
                    '</div>' +
                    '<span style="display:inline-flex;align-items:center;gap:6px;font-size:0.68rem;color:#CBD5E1;">Ritmo configurable ' + pinBtn(id, 2, "inclusive") + '</span>' +
                  '</div>' +
                '</div>' +
              '</div>' +

              /* Title & Feedback Action Bar */
              '<div class="ra-pane app-hs-zone' + isAct(activePin, 4) + '" data-app="' + id + '" data-pin="4" data-cat="norman" style="background:#FFFFFF;">' +
                '<div style="display:flex;align-items:flex-start;justify-content:space-between;gap:8px;margin-bottom:6px;">' +
                  '<div style="font-weight:800;font-size:0.84rem;color:#0F172A;">Principios de Interacción y Usabilidad en Interfaces Reales</div>' +
                  pinBtn(id, 4, "norman") +
                '</div>' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">' +
                  '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                    '<span style="width:26px;height:26px;border-radius:50%;background:#2563EB;color:#FFFFFF;display:grid;place-items:center;font-weight:800;font-size:0.72rem;flex-shrink:0;">UX</span>' +
                    '<div><strong style="font-size:0.75rem;display:block;">Canal HCI Studio</strong><span style="font-size:0.68rem;color:#475569;">48.2K suscriptores</span></div>' +
                    '<button type="button" class="ra-btn' + (state.subscribed ? " is-active" : "") + '" data-app-act="toggleSub">' +
                      (state.subscribed ? "✓ Suscrito" : "Suscribirse") +
                    '</button>' +
                  '</div>' +
                  '<div style="display:flex;align-items:center;gap:5px;">' +
                    '<button type="button" class="ra-btn' + (state.liked ? " is-active" : "") + '" data-app-act="toggleLike" style="' + (state.liked ? "background:#2563EB;border-color:#2563EB;color:#FFFFFF;" : "") + '">' +
                      (state.liked ? "👍 Me gusta ✓" : "👍 Me gusta") + ' · ' + Number(state.likes) +
                    '</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +
            '</div>' +

            /* Right Column: Up Next Filters + AI Recommendations */
            '<div style="display:flex;flex-direction:column;gap:8px;min-width:0;">' +
              '<div class="ra-pane app-hs-zone' + isAct(activePin, 5) + '" data-app="' + id + '" data-pin="5" data-cat="brown">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:5px;">' +
                  '<span style="font-weight:800;font-size:0.75rem;">A continuación (Filtrar):</span>' +
                  pinBtn(id, 5, "brown") +
                '</div>' +
                '<div style="display:flex;flex-wrap:wrap;gap:4px;">' +
                  filters.map(function (f) {
                    return '<button type="button" class="ra-chip' + (state.filter === f ? " is-active" : "") + '" data-app-set="filter:' + f + '">' + esc(f) + '</button>';
                  }).join("") +
                '</div>' +
              '</div>' +

              '<div class="ra-pane app-hs-zone' + isAct(activePin, 6) + '" data-app="' + id + '" data-pin="6" data-cat="humanai" style="background:#FFF7ED;border-color:#FDBA74;">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:6px;flex-wrap:wrap;">' +
                  '<strong style="font-size:0.74rem;color:#9A3412;">Recomendados para ti</strong>' +
                  '<span style="display:inline-flex;align-items:center;gap:5px;"><span class="ui-tag-ai">IA · ' + filteredVideos.length + ' videos</span>' + pinBtn(id, 6, "humanai") + '</span>' +
                '</div>' +
                '<div style="display:flex;flex-direction:column;gap:6px;">' +
                  filteredVideos.map(function (v) {
                    return (
                      '<div style="display:flex;gap:7px;align-items:center;background:#FFFFFF;border:1px solid #FED7AA;border-radius:7px;padding:5px;">' +
                        '<div style="width:52px;height:34px;border-radius:5px;background:' + v.bg + ';color:' + v.fg + ';display:grid;place-items:center;font-weight:800;font-size:0.7rem;flex-shrink:0;">▶</div>' +
                        '<div style="min-width:0;">' +
                          '<div style="font-weight:700;font-size:0.72rem;color:#0F172A;line-height:1.25;">' + esc(v.title) + '</div>' +
                          '<div style="font-size:0.66rem;color:#475569;">' + esc(v.ch) + ' · ' + esc(v.cat) + '</div>' +
                        '</div>' +
                      '</div>'
                    );
                  }).join("") +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      },
      annotations: [
        {
          pin: 1,
          principleId: "inclusive-1",
          cat: "inclusive",
          catLabel: "Diseño Inclusivo",
          title: "Proporciona experiencias comparables (Subtítulos CC)",
          desc: "El botón [CC] despliega subtítulos sincronizados para comprender el video sin depender del audio."
        },
        {
          pin: 2,
          principleId: "inclusive-4",
          cat: "inclusive",
          catLabel: "Diseño Inclusivo",
          title: "Deja al usuario mandar (Velocidad y CC)",
          desc: "Permite elegir la velocidad (0.75x a 2x) y activar o desactivar subtítulos según preferencia personal."
        },
        {
          pin: 3,
          principleId: "norman-1",
          cat: "norman",
          catLabel: "Don Norman",
          title: "Affordance en barra de progreso y Play/Pausa",
          desc: "El botón rojo destacado y el deslizador horizontal invitan de forma inmediata a reproducir o avanzar."
        },
        {
          pin: 4,
          principleId: "norman-3",
          cat: "norman",
          catLabel: "Don Norman",
          title: "Feedback inmediato (Me gusta y Suscripción)",
          desc: "Al pulsar «Me gusta» o «Suscribirse», el estilo y el contador responden al instante confirmando la acción."
        },
        {
          pin: 5,
          principleId: "brown-5",
          cat: "brown",
          catLabel: "Dan Brown · AI",
          title: "Clasificación múltiple (Chips de filtro)",
          desc: "Los chips superiores permiten reordenar y filtrar la lista «A continuación» por tema sin salir del video."
        },
        {
          pin: 6,
          principleId: "ai-cap-1",
          cat: "humanai",
          catLabel: "Human-AI",
          title: "IA: Recomendación con control manual",
          desc: "El algoritmo sugiere videos relacionados, pero el usuario filtra o decide qué reproducir."
        }
      ]
    },

    /* ======================================================================
       2. FACEBOOK
       ====================================================================== */
    {
      id: "app-facebook",
      name: "Facebook",
      category: "Red Social & Feed",
      accent: "#1877F2",
      url: "facebook.com/ux.community",
      tagline: "Feed social por objetos, reacciones expresivas, compositor restringido y Deshacer.",
      initialState: {
        feedTab: "Para ti",
        reaction: "none",
        pickerOpen: false,
        saved: false,
        hidden: false,
        draft: "",
        publishedPosts: []
      },
      onAction: function (action, payload, state) {
        if (action === "setReaction") {
          state.reaction = state.reaction === payload ? "none" : payload;
          state.pickerOpen = false;
        } else if (action === "publishPost") {
          var txt = String(state.draft || "").trim();
          if (txt) {
            state.publishedPosts = [{ author: "Tú", time: "Justo ahora", text: txt }].concat(state.publishedPosts || []);
            state.draft = "";
          }
        }
      },
      renderMockup: function (state, activePin) {
        var id = "app-facebook";
        var tabs = ["Para ti", "Siguiendo", "Grupos UX"];
        var baseLikes = 64 + (state.reaction !== "none" ? 1 : 0);
        var reactMeta = {
          none: { icon: "👍", label: "Me gusta", color: "#334155", bg: "#FFFFFF" },
          like: { icon: "👍", label: "Me gusta", color: "#1877F2", bg: "#EFF6FF" },
          love: { icon: "❤️", label: "Me encanta", color: "#E11D48", bg: "#FFF1F2" },
          wow: { icon: "😮", label: "Me asombra", color: "#D97706", bg: "#FFFBEB" }
        };
        var curReact = reactMeta[state.reaction] || reactMeta.none;
        var hasDraft = String(state.draft || "").trim().length > 0;
        var posts = Array.isArray(state.publishedPosts) ? state.publishedPosts : [];

        return (
          '<div class="ra-fb-layout">' +
            /* Top Navbar + Feed Filter */
            '<div class="ra-pane app-hs-zone' + isAct(activePin, 5) + '" data-app="' + id + '" data-pin="5" data-cat="humanai" style="background:#FFFFFF;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
              '<div style="display:inline-flex;align-items:center;gap:6px;font-weight:800;color:#1877F2;font-size:0.86rem;">' +
                '<span style="width:22px;height:22px;border-radius:50%;background:#1877F2;color:#FFFFFF;display:grid;place-items:center;font-size:0.8rem;">f</span>' +
                '<span>Facebook</span>' +
                pinBtn(id, 5, "humanai") +
              '</div>' +
              '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
                tabs.map(function (t) {
                  return '<button type="button" class="ra-chip' + (state.feedTab === t ? " is-active" : "") + '" data-app-set="feedTab:' + t + '" style="' + (state.feedTab === t ? "background:#1877F2;border-color:#1877F2;" : "") + '">' + esc(t) + '</button>';
                }).join("") +
              '</div>' +
            '</div>' +

            /* Composer with Constraint */
            '<div class="ra-pane app-hs-zone' + isAct(activePin, 3) + '" data-app="' + id + '" data-pin="3" data-cat="norman" style="background:#FFFFFF;">' +
              '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:5px;">' +
                '<span style="font-size:0.71rem;font-weight:800;color:#334155;">Crear publicación</span>' +
                pinBtn(id, 3, "norman") +
              '</div>' +
              '<div style="display:flex;gap:6px;align-items:center;flex-wrap:wrap;">' +
                '<span style="width:26px;height:26px;border-radius:50%;background:#DBEAFE;color:#1E40AF;display:grid;place-items:center;font-weight:800;font-size:0.72rem;flex-shrink:0;">TÚ</span>' +
                '<input type="text" class="ra-input" data-app-input="draft" value="' + esc(state.draft || "") + '" placeholder="Comparte un apunte UX en ' + esc(state.feedTab) + '..." aria-label="Escribir nueva publicación" style="flex:1 1 160px;">' +
                '<button type="button" class="ra-btn" data-app-act="publishPost" style="background:' + (hasDraft ? "#1877F2" : "#CBD5E1") + ';color:' + (hasDraft ? "#FFFFFF" : "#475569") + ';border-color:transparent;">Publicar</button>' +
              '</div>' +
              '<div style="font-size:0.68rem;color:#64748B;margin-top:4px;">' + (hasDraft ? "✓ Listo para publicar en el muro." : "Escribe al menos 1 carácter para habilitar Publicar (Constraint lógico).") + '</div>' +
            '</div>' +

            /* User Published Posts */
            posts.map(function (p) {
              return (
                '<div class="ra-pane" style="background:#EFF6FF;border-color:#93C5FD;">' +
                  '<div style="display:flex;justify-content:space-between;font-size:0.72rem;margin-bottom:3px;"><strong>' + esc(p.author) + '</strong><span style="color:#475569;">' + esc(p.time) + ' · ' + esc(state.feedTab) + '</span></div>' +
                  '<div style="font-size:0.78rem;color:#0F172A;">' + esc(p.text) + '</div>' +
                '</div>'
              );
            }).join("") +

            /* Main Post Object or Undo Hidden State */
            (state.hidden
              ? '<div class="ra-pane app-hs-zone' + isAct(activePin, 1) + '" data-app="' + id + '" data-pin="1" data-cat="nielsen" style="background:#FEF2F2;border-color:#FCA5A5;display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
                  '<span style="color:#991B1B;font-weight:700;">Publicación ocultada de tu feed «' + esc(state.feedTab) + '».</span>' +
                  '<span style="display:inline-flex;align-items:center;gap:6px;">' +
                    '<button type="button" class="ra-btn" data-app-toggle="hidden" style="background:#0F172A;color:#FFFFFF;border-color:#0F172A;">↺ Deshacer</button>' +
                    pinBtn(id, 1, "nielsen") +
                  '</span>' +
                '</div>'
              : '<div class="ra-pane app-hs-zone' + isAct(activePin, 4) + '" data-app="' + id + '" data-pin="4" data-cat="brown" style="background:#FFFFFF;">' +
                  '<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:6px;flex-wrap:wrap;">' +
                    '<div style="display:flex;gap:7px;align-items:center;flex-wrap:wrap;">' +
                      '<span style="width:28px;height:28px;border-radius:50%;background:#7C3AED;color:#FFFFFF;display:grid;place-items:center;font-weight:800;font-size:0.72rem;flex-shrink:0;">UX</span>' +
                      '<div><strong style="font-size:0.78rem;display:block;">Comunidad Diseño UX</strong><span style="font-size:0.68rem;color:#64748B;">Hace 2 h · Vista: ' + esc(state.feedTab) + '</span></div>' +
                      pinBtn(id, 4, "brown") +
                    '</div>' +
                    '<div class="app-hs-zone' + isAct(activePin, 1) + '" data-app="' + id + '" data-pin="1" data-cat="nielsen" style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;padding:2px;">' +
                      '<button type="button" class="ra-btn' + (state.saved ? " is-active" : "") + '" data-app-toggle="saved">' + (state.saved ? "🔖 Guardado" : "🔖 Guardar") + '</button>' +
                      '<button type="button" class="ra-btn" data-app-toggle="hidden">✕ Ocultar</button>' +
                      pinBtn(id, 1, "nielsen") +
                    '</div>' +
                  '</div>' +

                  '<p style="margin:0 0 8px;font-size:0.78rem;color:#1E293B;line-height:1.45;">Tip rápido: cuando una interfaz ofrece <strong>retroalimentación inmediata</strong> y salida de emergencia con «Deshacer», los usuarios exploran sin miedo a equivocarse.</p>' +

                  '<div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:8px;padding:8px;margin-bottom:8px;display:flex;align-items:center;gap:8px;">' +
                    '<svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" style="flex-shrink:0;">' +
                      '<rect width="36" height="36" rx="8" fill="#DBEAFE"/>' +
                      '<path d="M10 24 L15 16 L20 20 L25 13" fill="none" stroke="#1D4ED8" stroke-width="2.5" stroke-linecap="round"/>' +
                    '</svg>' +
                    '<div style="font-size:0.72rem;"><strong>Guía visual de Heurísticas</strong><div style="color:#475569;">Comparativa de patrones sociales en web y móvil</div></div>' +
                  '</div>' +

                  /* Reaction Summary & Picker */
                  '<div class="app-hs-zone' + isAct(activePin, 2) + '" data-app="' + id + '" data-pin="2" data-cat="norman" style="border-top:1px solid #E2E8F0;padding-top:6px;">' +
                    '<div style="display:flex;justify-content:space-between;align-items:center;gap:6px;flex-wrap:wrap;font-size:0.7rem;color:#475569;margin-bottom:5px;">' +
                      '<span style="display:inline-flex;align-items:center;gap:5px;">👍 ❤️ 😮 ' + baseLikes + ' reacciones ' + pinBtn(id, 2, "norman") + '</span>' +
                      '<span>14 comentarios · ' + (state.saved ? "En tus guardados ✓" : "Sin guardar") + '</span>' +
                    '</div>' +
                    (state.pickerOpen
                      ? '<div style="display:flex;gap:5px;flex-wrap:wrap;background:#F8FAFC;border:1px solid #CBD5E1;border-radius:999px;padding:4px 8px;margin-bottom:6px;">' +
                          '<button type="button" class="ra-chip" data-app-act="setReaction:like">👍 Me gusta</button>' +
                          '<button type="button" class="ra-chip" data-app-act="setReaction:love">❤️ Me encanta</button>' +
                          '<button type="button" class="ra-chip" data-app-act="setReaction:wow">😮 Me asombra</button>' +
                        '</div>'
                      : "") +
                  '</div>' +

                  /* Action Buttons Row (Pin 6 isolated from button edges) */
                  '<div class="app-hs-zone' + isAct(activePin, 6) + '" data-app="' + id + '" data-pin="6" data-cat="inclusive" style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;padding:2px;">' +
                    '<button type="button" class="ra-btn" data-app-toggle="pickerOpen" style="flex:1 1 110px;background:' + curReact.bg + ';color:' + curReact.color + ';border-color:#CBD5E1;">' +
                      curReact.icon + ' ' + curReact.label + ' ▾' +
                    '</button>' +
                    '<button type="button" class="ra-btn" data-app-act="setReaction:love" style="flex:1 1 110px;">❤️ Reacción rápida</button>' +
                    pinBtn(id, 6, "inclusive") +
                  '</div>' +
                '</div>') +
          '</div>'
        );
      },
      annotations: [
        {
          pin: 1,
          principleId: "nielsen-3",
          cat: "nielsen",
          catLabel: "Jakob Nielsen",
          title: "Control y libertad del usuario (Ocultar + Deshacer)",
          desc: "Al ocultar una publicación, el sistema ofrece un botón inmediato «Deshacer» para revertir el cambio."
        },
        {
          pin: 2,
          principleId: "norman-3",
          cat: "norman",
          catLabel: "Don Norman",
          title: "Feedback expresivo en Reacciones",
          desc: "Seleccionar Me gusta, Me encanta o Me asombra cambia el estado, color y contador total al instante."
        },
        {
          pin: 3,
          principleId: "norman-4",
          cat: "norman",
          catLabel: "Don Norman",
          title: "Constraints en el compositor",
          desc: "El botón «Publicar» permanece inactivo visualmente hasta que exista texto escrito, previniendo envíos vacíos."
        },
        {
          pin: 4,
          principleId: "brown-1",
          cat: "brown",
          catLabel: "Dan Brown · AI",
          title: "Objetos consistentes en el Feed",
          desc: "Cada publicación encapsula autor, marca de tiempo, contenido y acciones uniformes como una entidad clara."
        },
        {
          pin: 5,
          principleId: "ctrl-6",
          cat: "humanai",
          catLabel: "Control Humano-IA",
          title: "Personalización y control del feed",
          desc: "Permite alternar entre el feed algorítmico «Para ti» y las vistas elegidas por el usuario («Siguiendo», «Grupos UX»)."
        },
        {
          pin: 6,
          principleId: "inclusive-3",
          cat: "inclusive",
          catLabel: "Diseño Inclusivo",
          title: "Sé consistente (Ícono + Texto)",
          desc: "Cada acción combina ícono y etiqueta textual clara evitando ambigüedades para lectores de pantalla o principiantes."
        }
      ]
    },

    /* ======================================================================
       3. FIGMA
       ====================================================================== */
    {
      id: "app-figma",
      name: "Figma",
      category: "Diseño Colaborativo",
      accent: "#0D99FF",
      url: "figma.com/file/Design-System-HCI",
      tagline: "Lienzo de diseño con atajos eficientes, capas conmutables, zoom y alineación en vivo.",
      initialState: {
        tool: "Move",
        showButton: true,
        showBadge: true,
        zoom: 100,
        align: "center",
        btnColor: "#2563EB"
      },
      renderMockup: function (state, activePin) {
        var id = "app-figma";
        var zoomVal = Math.max(50, Math.min(200, Number(state.zoom) || 100));
        var scaleFactor = (zoomVal / 100).toFixed(2);
        var alignMap = { left: "flex-start", center: "center", right: "flex-end" };
        var alignFlex = alignMap[state.align] || "center";
        var tools = [
          { k: "Move", lbl: "↖ Move (V)" },
          { k: "Frame", lbl: "# Frame (F)" },
          { k: "Text", lbl: "T Text (T)" }
        ];
        var colors = [
          { hex: "#2563EB", name: "Azul" },
          { hex: "#059669", name: "Verde" },
          { hex: "#DB2777", name: "Magenta" }
        ];

        return (
          '<div style="display:flex;flex-direction:column;gap:8px;">' +
            /* Top Figma Toolbar */
            '<div style="background:#1E293B;color:#FFFFFF;border-radius:9px;padding:6px 8px;display:flex;align-items:center;justify-content:space-between;gap:6px;flex-wrap:wrap;">' +
              '<div class="app-hs-zone' + isAct(activePin, 1) + '" data-app="' + id + '" data-pin="1" data-cat="nielsen" style="display:flex;align-items:center;gap:4px;flex-wrap:wrap;padding:2px;">' +
                pinBtn(id, 1, "nielsen") +
                tools.map(function (t) {
                  var on = state.tool === t.k;
                  return '<button type="button" class="ra-btn" data-app-set="tool:' + t.k + '" style="background:' + (on ? "#0D99FF" : "#334155") + ';color:#FFFFFF;border-color:' + (on ? "#38BDF8" : "#475569") + ';">' + esc(t.lbl) + '</button>';
                }).join("") +
              '</div>' +

              '<div class="app-hs-zone' + isAct(activePin, 2) + '" data-app="' + id + '" data-pin="2" data-cat="nielsen" style="display:flex;align-items:center;gap:4px;padding:2px;">' +
                '<button type="button" class="ra-btn" data-app-dec="zoom" data-min="50" data-max="200" data-step="10" aria-label="Reducir zoom" style="background:#334155;color:#FFFFFF;border-color:#475569;">−</button>' +
                '<span style="font-size:0.72rem;font-weight:800;min-width:40px;text-align:center;">' + zoomVal + '%</span>' +
                '<button type="button" class="ra-btn" data-app-inc="zoom" data-min="50" data-max="200" data-step="10" aria-label="Aumentar zoom" style="background:#334155;color:#FFFFFF;border-color:#475569;">+</button>' +
                pinBtn(id, 2, "nielsen") +
              '</div>' +
            '</div>' +

            /* 3-Pane Responsive Workspace */
            '<div class="ra-figma-layout">' +
              /* Left: Layers Panel */
              '<div class="ra-pane app-hs-zone' + isAct(activePin, 4) + '" data-app="' + id + '" data-pin="4" data-cat="norman">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:6px;">' +
                  '<span style="font-weight:800;font-size:0.72rem;color:#0F172A;">Capas</span>' +
                  pinBtn(id, 4, "norman") +
                '</div>' +
                '<div style="display:flex;flex-direction:column;gap:5px;">' +
                  '<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;background:#FFFFFF;border:1px solid #CBD5E1;border-radius:6px;padding:4px 6px;">' +
                    '<span style="font-size:0.7rem;font-weight:700;">🏷 Etiqueta</span>' +
                    '<button type="button" class="ra-btn" data-app-toggle="showBadge" aria-label="Alternar visibilidad de Etiqueta" style="padding:2px 5px;">' + (state.showBadge ? "👁" : "🚫") + '</button>' +
                  '</div>' +
                  '<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;background:#FFFFFF;border:1px solid #CBD5E1;border-radius:6px;padding:4px 6px;">' +
                    '<span style="font-size:0.7rem;font-weight:700;">▢ Botón CTA</span>' +
                    '<button type="button" class="ra-btn" data-app-toggle="showButton" aria-label="Alternar visibilidad de Botón CTA" style="padding:2px 5px;">' + (state.showButton ? "👁" : "🚫") + '</button>' +
                  '</div>' +
                '</div>' +
              '</div>' +

              /* Center: Interactive Canvas */
              '<div class="ra-pane app-hs-zone' + isAct(activePin, 6) + '" data-app="' + id + '" data-pin="6" data-cat="inclusive" style="background:#E2E8F0;background-image:radial-gradient(#94A3B8 0.8px, transparent 0.8px);background-size:12px 12px;display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:152px;overflow:hidden;">' +
                '<div style="display:inline-flex;align-items:center;gap:5px;font-size:0.65rem;font-weight:800;color:#334155;margin-bottom:8px;background:rgba(255,255,255,0.92);padding:2px 7px;border-radius:999px;">' +
                  '<span>Herramienta: ' + esc(state.tool) + ' · ' + zoomVal + '%</span>' +
                  pinBtn(id, 6, "inclusive") +
                '</div>' +
                '<div style="width:100%;max-width:190px;background:#FFFFFF;border:1.5px solid #0D99FF;border-radius:10px;padding:10px;box-shadow:0 4px 12px rgba(15,23,42,0.1);display:flex;flex-direction:column;gap:6px;align-items:' + alignFlex + ';transform:scale(' + Math.min(1.08, Math.max(0.75, Number(scaleFactor))) + ');transform-origin:center;">' +
                  (state.showBadge
                    ? '<span style="font-size:0.64rem;font-weight:800;background:#DBEAFE;color:#1E40AF;padding:2px 7px;border-radius:999px;">Card UI</span>'
                    : '<span style="font-size:0.64rem;color:#94A3B8;font-style:italic;">(Etiqueta oculta)</span>') +
                  '<div style="font-size:0.74rem;font-weight:800;color:#0F172A;text-align:' + esc(state.align) + ';width:100%;">Componente Base</div>' +
                  (state.showButton
                    ? '<div style="background:' + esc(state.btnColor) + ';color:#FFFFFF;font-size:0.69rem;font-weight:800;padding:4px 10px;border-radius:6px;">Acción</div>'
                    : '<div style="font-size:0.64rem;color:#94A3B8;font-style:italic;">(Botón oculto)</div>') +
                '</div>' +
              '</div>' +

              /* Right: Inspector (Alignment + Color) */
              '<div class="ra-pane app-hs-zone' + isAct(activePin, 5) + '" data-app="' + id + '" data-pin="5" data-cat="brown">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:6px;">' +
                  '<span style="font-weight:800;font-size:0.72rem;color:#0F172A;">Inspector</span>' +
                  pinBtn(id, 5, "brown") +
                '</div>' +
                '<div class="app-hs-zone' + isAct(activePin, 3) + '" data-app="' + id + '" data-pin="3" data-cat="norman" style="padding:4px;background:#FFFFFF;border:1px solid #CBD5E1;border-radius:7px;margin-bottom:6px;">' +
                  '<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:4px;">' +
                    '<span style="font-size:0.67rem;font-weight:700;color:#475569;">Alineación:</span>' +
                    pinBtn(id, 3, "norman") +
                  '</div>' +
                  '<div style="display:flex;gap:3px;">' +
                    '<button type="button" class="ra-btn' + (state.align === "left" ? " is-active" : "") + '" data-app-set="align:left" style="flex:1;padding:3px 4px;">◧</button>' +
                    '<button type="button" class="ra-btn' + (state.align === "center" ? " is-active" : "") + '" data-app-set="align:center" style="flex:1;padding:3px 4px;">◫</button>' +
                    '<button type="button" class="ra-btn' + (state.align === "right" ? " is-active" : "") + '" data-app-set="align:right" style="flex:1;padding:3px 4px;">◨</button>' +
                  '</div>' +
                '</div>' +
                '<div style="font-size:0.67rem;font-weight:700;color:#475569;margin-bottom:4px;">Color acento:</div>' +
                '<div style="display:flex;gap:4px;flex-wrap:wrap;">' +
                  colors.map(function (c) {
                    var on = state.btnColor === c.hex;
                    return '<button type="button" class="ra-btn" data-app-set="btnColor:' + c.hex + '" style="padding:3px 6px;border-color:' + (on ? "#0F172A" : "#CBD5E1") + ';"><span style="display:inline-block;width:9px;height:9px;border-radius:50%;background:' + c.hex + ';"></span>' + esc(c.name) + '</button>';
                  }).join("") +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      },
      annotations: [
        {
          pin: 1,
          principleId: "nielsen-7",
          cat: "nielsen",
          catLabel: "Jakob Nielsen",
          title: "Flexibilidad y eficiencia (Atajos V / F / T)",
          desc: "Muestra botones accesibles para principiantes junto a las teclas rápidas (V, F, T) para usuarios frecuentes."
        },
        {
          pin: 2,
          principleId: "nielsen-1",
          cat: "nielsen",
          catLabel: "Jakob Nielsen",
          title: "Visibilidad del estado del sistema (Zoom %)",
          desc: "El indicador numérico de zoom y el resaltado de herramienta activa informan en todo momento el estado actual."
        },
        {
          pin: 3,
          principleId: "norman-5",
          cat: "norman",
          catLabel: "Don Norman",
          title: "Mapping espacial en controles de alineación",
          desc: "Los botones izquierda, centro y derecha replican la posición exacta que tomarán los elementos en el frame."
        },
        {
          pin: 4,
          principleId: "norman-2",
          cat: "norman",
          catLabel: "Don Norman",
          title: "Signifier en visibilidad de capas",
          desc: "El ícono del ojo comunica de inmediato si una capa se muestra u oculta en el lienzo."
        },
        {
          pin: 5,
          principleId: "brown-3",
          cat: "brown",
          catLabel: "Dan Brown · AI",
          title: "Revelación (Inspector contextual)",
          desc: "El panel derecho expone solo propiedades pertinentes al componente activo evitando saturar la pantalla."
        },
        {
          pin: 6,
          principleId: "inclusive-6",
          cat: "inclusive",
          catLabel: "Diseño Inclusivo",
          title: "Prioriza el contenido (Lienzo adaptable)",
          desc: "El área de diseño domina el espacio y en móvil los paneles laterales se apilan debajo sin recortar controles."
        }
      ]
    },

    /* ======================================================================
       4. WHATSAPP
       ====================================================================== */
    {
      id: "app-whatsapp",
      name: "WhatsApp",
      category: "Mensajería Instantánea",
      accent: "#128C7E",
      url: "web.whatsapp.com",
      tagline: "Mensajería multimodal con búsqueda en vivo, velocidad de audio y recuperación con Deshacer.",
      initialState: {
        chatSearch: "",
        activeChat: "Equipo UX",
        audioSpeed: "1x",
        audioPlaying: false,
        draft: "",
        deletedMsg: false,
        sentMessages: []
      },
      onAction: function (action, payload, state) {
        if (action === "sendMsg") {
          var txt = String(state.draft || "").trim();
          if (txt) {
            state.sentMessages = (state.sentMessages || []).concat([{ text: txt, time: "15:42" }]);
            state.draft = "";
          }
        } else if (action === "deleteMsg") {
          state.deletedMsg = true;
        } else if (action === "undoDelete") {
          state.deletedMsg = false;
        }
      },
      renderMockup: function (state, activePin) {
        var id = "app-whatsapp";
        var q = String(state.chatSearch || "").toLowerCase().trim();
        var chats = WA_CHATS.filter(function (c) {
          return !q || c.name.toLowerCase().indexOf(q) !== -1 || c.preview.toLowerCase().indexOf(q) !== -1;
        });
        var msgs = Array.isArray(state.sentMessages) ? state.sentMessages : [];

        return (
          '<div class="ra-wa-layout">' +
            /* Left Pane: Chat Search + List */
            '<div class="ra-pane app-hs-zone' + isAct(activePin, 5) + '" data-app="' + id + '" data-pin="5" data-cat="nielsen" style="background:#FFFFFF;">' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:4px;margin-bottom:6px;">' +
                '<span style="font-weight:800;font-size:0.78rem;color:#075E54;">WhatsApp · Chats</span>' +
                pinBtn(id, 5, "nielsen") +
              '</div>' +
              '<input type="search" class="ra-input" data-app-input="chatSearch" value="' + esc(state.chatSearch || "") + '" placeholder="Buscar chat..." aria-label="Buscar conversación" style="margin-bottom:6px;">' +
              '<div style="display:flex;flex-direction:column;gap:4px;">' +
                (chats.length
                  ? chats.map(function (c) {
                      var on = state.activeChat === c.name;
                      return (
                        '<button type="button" class="ra-btn" data-app-set="activeChat:' + c.name + '" style="width:100%;justify-content:space-between;text-align:left;padding:6px 7px;background:' + (on ? "#E7FCEB" : "#F8FAFC") + ';border-color:' + (on ? "#16A34A" : "#E2E8F0") + ';">' +
                          '<div style="min-width:0;">' +
                            '<div style="font-size:0.72rem;font-weight:800;color:#0F172A;">' + esc(c.name) + '</div>' +
                            '<div style="font-size:0.64rem;color:#475569;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">' + esc(c.preview) + '</div>' +
                          '</div>' +
                          '<span style="font-size:0.62rem;color:#64748B;flex-shrink:0;">' + esc(c.time) + '</span>' +
                        '</button>'
                      );
                    }).join("")
                  : '<div style="font-size:0.7rem;color:#64748B;padding:6px;">Sin coincidencias</div>') +
              '</div>' +
            '</div>' +

            /* Right Pane: Active Conversation */
            '<div style="background:#EFEAE2;border:1px solid #CBD5E1;border-radius:9px;overflow:hidden;display:flex;flex-direction:column;min-width:0;">' +
              /* Chat Header */
              '<div style="background:#075E54;color:#FFFFFF;padding:7px 10px;display:flex;justify-content:space-between;align-items:center;font-size:0.76rem;">' +
                '<strong>' + esc(state.activeChat) + '</strong>' +
                '<span style="font-size:0.66rem;color:#D1FAE5;">en línea</span>' +
              '</div>' +

              /* Messages Thread */
              '<div style="padding:8px;display:flex;flex-direction:column;gap:7px;flex:1;">' +
                /* Audio Note Bubble (Multimodal Pin 6 on bottom caption + Speed Pin 3 on controls row) */
                '<div class="app-hs-zone' + isAct(activePin, 6) + '" data-app="' + id + '" data-pin="6" data-cat="humanai" style="background:#FFFFFF;border-radius:8px;padding:7px 8px;border:1px solid #E2E8F0;max-width:96%;">' +
                  '<div class="app-hs-zone' + isAct(activePin, 3) + '" data-app="' + id + '" data-pin="3" data-cat="inclusive" style="display:flex;align-items:center;gap:5px;flex-wrap:wrap;padding:2px;">' +
                    '<button type="button" class="ra-btn" data-app-toggle="audioPlaying" style="background:#128C7E;color:#FFFFFF;border-color:#128C7E;padding:3px 8px;">' +
                      (state.audioPlaying ? "⏸" : "▶") +
                    '</button>' +
                    '<svg viewBox="0 0 90 18" width="76" height="18" aria-hidden="true">' +
                      '<rect x="2" y="6" width="4" height="6" rx="2" fill="#128C7E"/>' +
                      '<rect x="10" y="3" width="4" height="12" rx="2" fill="#128C7E"/>' +
                      '<rect x="18" y="5" width="4" height="8" rx="2" fill="#128C7E"/>' +
                      '<rect x="26" y="2" width="4" height="14" rx="2" fill="#128C7E"/>' +
                      '<rect x="34" y="6" width="4" height="6" rx="2" fill="' + (state.audioPlaying ? "#128C7E" : "#94A3B8") + '"/>' +
                      '<rect x="42" y="4" width="4" height="10" rx="2" fill="' + (state.audioPlaying ? "#128C7E" : "#94A3B8") + '"/>' +
                      '<rect x="50" y="7" width="4" height="4" rx="2" fill="#94A3B8"/>' +
                      '<rect x="58" y="4" width="4" height="10" rx="2" fill="#94A3B8"/>' +
                      '<rect x="66" y="6" width="4" height="6" rx="2" fill="#94A3B8"/>' +
                    '</svg>' +
                    '<button type="button" class="ra-chip is-active" data-app-cycle="audioSpeed:1x,1.5x,2x" style="background:#0F172A;border-color:#0F172A;">' + esc(state.audioSpeed) + '</button>' +
                    pinBtn(id, 3, "inclusive") +
                  '</div>' +
                  '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:0.64rem;color:#64748B;margin-top:4px;">' +
                    '<span>Audio · ' + (state.audioPlaying ? "Reproduciendo a " + esc(state.audioSpeed) : "Listo · 0:24") + '</span>' +
                    pinBtn(id, 6, "humanai") +
                  '</div>' +
                '</div>' +

                /* Separate Message Bubble for Read Receipt Visibility (Pin 1) */
                '<div class="app-hs-zone' + isAct(activePin, 1) + '" data-app="' + id + '" data-pin="1" data-cat="nielsen" style="align-self:flex-end;background:#D9FDD3;border:1px solid #BBF7D0;border-radius:8px;padding:6px 8px;font-size:0.73rem;max-width:92%;">' +
                  '<div style="color:#0F172A;">Revisen la paleta 60-30-10 del prototipo 👍</div>' +
                  '<div style="display:flex;align-items:center;justify-content:flex-end;gap:5px;margin-top:3px;">' +
                    '<span style="font-size:0.64rem;color:#0284C7;font-weight:800;">15:39 ✓✓</span>' +
                    pinBtn(id, 1, "nielsen") +
                  '</div>' +
                '</div>' +

                /* Deletable Sent Bubble with Undo (Pin 2) */
                (state.deletedMsg
                  ? '<div class="app-hs-zone' + isAct(activePin, 2) + '" data-app="' + id + '" data-pin="2" data-cat="nielsen" style="align-self:flex-end;background:#FEF2F2;border:1px solid #FCA5A5;border-radius:8px;padding:6px 8px;font-size:0.71rem;display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
                      '<span style="color:#991B1B;">🚫 Mensaje eliminado</span>' +
                      '<button type="button" class="ra-btn" data-app-act="undoDelete" style="background:#0F172A;color:#FFFFFF;border-color:#0F172A;">↺ Deshacer</button>' +
                      pinBtn(id, 2, "nielsen") +
                    '</div>'
                  : '<div class="app-hs-zone' + isAct(activePin, 2) + '" data-app="' + id + '" data-pin="2" data-cat="nielsen" style="align-self:flex-end;background:#D9FDD3;border:1px solid #BBF7D0;border-radius:8px;padding:6px 8px;font-size:0.73rem;max-width:92%;">' +
                      '<div style="color:#0F172A;">¿Validamos el flujo móvil hoy a las 4 pm?</div>' +
                      '<div style="display:flex;align-items:center;justify-content:flex-end;gap:6px;margin-top:3px;flex-wrap:wrap;">' +
                        '<button type="button" class="ra-btn" data-app-act="deleteMsg" style="padding:1px 6px;font-size:0.65rem;">🗑 Eliminar</button>' +
                        '<span style="font-size:0.64rem;color:#0284C7;font-weight:800;">15:41 ✓✓</span>' +
                        pinBtn(id, 2, "nielsen") +
                      '</div>' +
                    '</div>') +

                /* Live Newly Sent Messages */
                msgs.map(function (m) {
                  return (
                    '<div style="align-self:flex-end;background:#D9FDD3;border:1px solid #BBF7D0;border-radius:8px;padding:6px 8px;font-size:0.73rem;max-width:92%;">' +
                      '<div style="color:#0F172A;">' + esc(m.text) + '</div>' +
                      '<div style="text-align:right;font-size:0.64rem;color:#0284C7;font-weight:800;">' + esc(m.time) + ' ✓✓</div>' +
                    '</div>'
                  );
                }).join("") +
              '</div>' +

              /* Bottom Live Message Input (Pin 4 inline on left) */
              '<div class="app-hs-zone' + isAct(activePin, 4) + '" data-app="' + id + '" data-pin="4" data-cat="norman" style="background:#F0F2F5;padding:6px 8px;display:flex;gap:6px;align-items:center;flex-wrap:wrap;">' +
                pinBtn(id, 4, "norman") +
                '<input type="text" class="ra-input" data-app-input="draft" value="' + esc(state.draft || "") + '" placeholder="Escribe un mensaje..." aria-label="Mensaje para enviar" style="flex:1 1 130px;">' +
                '<button type="button" class="ra-btn" data-app-act="sendMsg" style="background:#128C7E;color:#FFFFFF;border-color:#128C7E;">Enviar ➤</button>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      },
      annotations: [
        {
          pin: 1,
          principleId: "nielsen-1",
          cat: "nielsen",
          catLabel: "Jakob Nielsen",
          title: "Visibilidad del estado (Doble check ✓✓)",
          desc: "Los doble checks azules confirman de un vistazo que el mensaje fue enviado y leído."
        },
        {
          pin: 2,
          principleId: "nielsen-3",
          cat: "nielsen",
          catLabel: "Jakob Nielsen",
          title: "Control y libertad (Eliminar + Deshacer)",
          desc: "Si eliminas un mensaje por accidente, aparece la opción inmediata de restaurarlo con «Deshacer»."
        },
        {
          pin: 3,
          principleId: "inclusive-4",
          cat: "inclusive",
          catLabel: "Diseño Inclusivo",
          title: "Deja al usuario mandar (Velocidad 1x / 1.5x / 2x)",
          desc: "El usuario controla el ritmo de escucha de los audios sin depender de la duración original."
        },
        {
          pin: 4,
          principleId: "norman-1",
          cat: "norman",
          catLabel: "Don Norman",
          title: "Affordance en campo de redacción y botón Enviar",
          desc: "La caja de texto limpia con texto guía y botón verde destacado invitan a escribir y enviar."
        },
        {
          pin: 5,
          principleId: "nielsen-6",
          cat: "nielsen",
          catLabel: "Jakob Nielsen",
          title: "Reconocer antes que recordar (Filtro de chats)",
          desc: "El buscador filtra conversaciones en vivo conforme escribes sin tener que recordar nombres exactos."
        },
        {
          pin: 6,
          principleId: "em-2",
          cat: "humanai",
          catLabel: "Emerging Interfaces",
          title: "Interfaz Multimodal (Texto + Audio)",
          desc: "Combina mensajería escrita y notas de voz en la misma conversación continua."
        }
      ]
    },

    /* ======================================================================
       5. SPOTIFY (BONUS)
       ====================================================================== */
    {
      id: "app-spotify",
      name: "Spotify",
      category: "Música & IA Personalizada",
      accent: "#1DB954",
      url: "open.spotify.com/playlist/ux-focus",
      tagline: "Reproductor con Smart Shuffle IA transparente, control manual de cola y progreso directo.",
      initialState: {
        playing: true,
        smartShuffle: true,
        liked: true,
        progress: 44,
        activeTrackIdx: 0,
        showAiWhy: true
      },
      renderMockup: function (state, activePin) {
        var id = "app-spotify";
        var idx = Math.max(0, Math.min(SP_TRACKS.length - 1, Number(state.activeTrackIdx) || 0));
        var track = SP_TRACKS[idx];
        var prog = Math.max(0, Math.min(100, Number(state.progress) || 0));
        var curSec = Math.round((prog / 100) * 222);
        var curMin = Math.floor(curSec / 60);
        var curRem = curSec % 60;
        var curStr = curMin + ":" + (curRem < 10 ? "0" : "") + curRem;

        return (
          '<div class="ra-sp-layout">' +
            '<div class="ra-grid-2col">' +
              /* Left: Now Playing Dark Console */
              '<div class="app-hs-zone' + isAct(activePin, 6) + '" data-app="' + id + '" data-pin="6" data-cat="nielsen" style="background:#121212;color:#FFFFFF;border-radius:10px;padding:10px 12px;display:flex;flex-direction:column;gap:8px;">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;">' +
                  '<span style="font-size:0.67rem;font-weight:800;color:#CBD5E1;letter-spacing:0.4px;text-transform:uppercase;">Reproduciendo ahora</span>' +
                  pinBtn(id, 6, "nielsen") +
                '</div>' +

                '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap;">' +
                  '<div style="display:flex;align-items:center;gap:9px;min-width:0;">' +
                    '<svg width="46" height="46" viewBox="0 0 46 46" aria-hidden="true" style="border-radius:8px;flex-shrink:0;">' +
                      '<defs>' +
                        '<linearGradient id="' + id + '-cover" x1="0" y1="0" x2="1" y2="1">' +
                          '<stop offset="0%" stop-color="#1DB954"/>' +
                          '<stop offset="100%" stop-color="#0F172A"/>' +
                        '</linearGradient>' +
                      '</defs>' +
                      '<rect width="46" height="46" rx="8" fill="url(#' + id + '-cover)"/>' +
                      '<circle cx="23" cy="23" r="10" fill="none" stroke="#FFFFFF" stroke-width="2" opacity="0.85"/>' +
                      '<circle cx="23" cy="23" r="3" fill="#FFFFFF"/>' +
                    '</svg>' +
                    '<div style="min-width:0;">' +
                      '<div style="font-weight:800;font-size:0.84rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + esc(track.title) + '</div>' +
                      '<div style="font-size:0.71rem;color:#CBD5E1;">' + esc(track.artist) + '</div>' +
                    '</div>' +
                  '</div>' +

                  '<div class="app-hs-zone' + isAct(activePin, 4) + '" data-app="' + id + '" data-pin="4" data-cat="norman" style="display:flex;align-items:center;gap:5px;padding:2px;">' +
                    pinBtn(id, 4, "norman") +
                    '<button type="button" class="ra-btn" data-app-toggle="liked" aria-label="Me gusta" style="background:' + (state.liked ? "#1DB954" : "#27272A") + ';color:' + (state.liked ? "#052E16" : "#FFFFFF") + ';border-color:transparent;">' +
                      (state.liked ? "💚" : "🤍") +
                    '</button>' +
                    '<button type="button" class="ra-btn" data-app-toggle="playing" aria-label="Reproducir o pausar" style="background:#FFFFFF;color:#121212;border-color:#FFFFFF;font-weight:800;">' +
                      (state.playing ? "⏸" : "▶") +
                    '</button>' +
                  '</div>' +
                '</div>' +

                /* Progress Bar (Mapping) — Pin 3 on time metadata row below slider */
                '<div class="app-hs-zone' + isAct(activePin, 3) + '" data-app="' + id + '" data-pin="3" data-cat="norman" style="padding:3px 4px;">' +
                  '<input type="range" min="0" max="100" value="' + prog + '" data-app-range="progress" aria-label="Progreso de canción" style="width:100%;accent-color:#1DB954;cursor:pointer;">' +
                  '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;font-size:0.67rem;color:#CBD5E1;font-weight:700;margin-top:2px;">' +
                    '<span>' + curStr + '</span>' +
                    '<span style="display:inline-flex;align-items:center;gap:6px;">' +
                      '<span>' + (state.playing ? "Reproduciendo" : "En pausa") + ' · ' + esc(track.duration) + '</span>' +
                      pinBtn(id, 3, "norman") +
                    '</span>' +
                  '</div>' +
                '</div>' +

                /* Smart Shuffle AI Control (Pin 2) + Transparency Explanation (Pin 1) — separated cleanly */
                '<div style="background:#1E293B;border:1px solid #334155;border-radius:8px;padding:7px 8px;display:flex;flex-direction:column;gap:6px;">' +
                  '<div class="app-hs-zone' + isAct(activePin, 2) + '" data-app="' + id + '" data-pin="2" data-cat="humanai" style="display:flex;align-items:center;justify-content:space-between;gap:5px;flex-wrap:wrap;padding:2px;">' +
                    '<button type="button" class="ra-btn" data-app-toggle="smartShuffle" style="background:' + (state.smartShuffle ? "#1DB954" : "#334155") + ';color:' + (state.smartShuffle ? "#052E16" : "#FFFFFF") + ';border-color:transparent;">' +
                      (state.smartShuffle ? "✨ Smart Shuffle IA: ON" : "🔀 Aleatorio clásico") +
                    '</button>' +
                    '<span style="display:inline-flex;align-items:center;gap:5px;">' +
                      '<button type="button" class="ra-chip" data-app-toggle="showAiWhy" style="background:#0F172A;color:#FDBA74;border-color:#EA580C;">' +
                        (state.showAiWhy ? "Ocultar criterio" : "¿Por qué IA?") +
                      '</button>' +
                      pinBtn(id, 2, "humanai") +
                    '</span>' +
                  '</div>' +
                  '<div class="app-hs-zone' + isAct(activePin, 1) + '" data-app="' + id + '" data-pin="1" data-cat="humanai" style="display:flex;align-items:center;justify-content:space-between;gap:6px;background:#0F172A;border-radius:6px;padding:5px 7px;font-size:0.69rem;color:#FED7AA;line-height:1.35;">' +
                    '<span>' +
                      (state.showAiWhy
                        ? (state.smartShuffle
                            ? "ℹ La IA mezcla sugerencias afines (92 BPM) con tu playlist. Puedes apagarla en 1 clic."
                            : "✓ Modo manual puro: solo se reproducen canciones que agregaste tú.")
                        : "ℹ Transparencia IA disponible (pulsa «¿Por qué IA?» para ver el criterio).") +
                    '</span>' +
                    pinBtn(id, 1, "humanai") +
                  '</div>' +
                '</div>' +
              '</div>' +

              /* Right: Up Next Queue Switcher */
              '<div class="ra-pane app-hs-zone' + isAct(activePin, 5) + '" data-app="' + id + '" data-pin="5" data-cat="inclusive" style="background:#FFFFFF;">' +
                '<div style="display:flex;align-items:center;justify-content:space-between;gap:6px;margin-bottom:6px;">' +
                  '<span style="font-weight:800;font-size:0.77rem;color:#0F172A;">Cola de reproducción</span>' +
                  pinBtn(id, 5, "inclusive") +
                '</div>' +
                '<div style="display:flex;flex-direction:column;gap:5px;">' +
                  SP_TRACKS.map(function (t, i) {
                    var on = i === idx;
                    var hiddenAi = t.ai && !state.smartShuffle;
                    return (
                      '<button type="button" class="ra-btn" data-app-set="activeTrackIdx:' + i + '" data-app-num style="width:100%;justify-content:space-between;text-align:left;padding:6px 8px;background:' + (on ? "#ECFDF5" : "#F8FAFC") + ';border-color:' + (on ? "#1DB954" : "#E2E8F0") + ';opacity:' + (hiddenAi ? "0.5" : "1") + ';">' +
                        '<div style="min-width:0;">' +
                          '<div style="font-size:0.73rem;font-weight:800;color:#0F172A;">' + (on ? "▶ " : "") + esc(t.title) + '</div>' +
                          '<div style="font-size:0.65rem;color:#475569;">' + esc(t.artist) + (t.ai ? ' · <span style="color:#9A3412;font-weight:800;">✨ Sugerida IA</span>' : "") + '</div>' +
                        '</div>' +
                        '<span style="font-size:0.68rem;color:#475569;flex-shrink:0;">' + esc(t.duration) + '</span>' +
                      '</button>'
                    );
                  }).join("") +
                '</div>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      },
      annotations: [
        {
          pin: 1,
          principleId: "ctrl-2",
          cat: "humanai",
          catLabel: "Control Humano-IA",
          title: "Transparencia y Explicabilidad (Smart Shuffle IA)",
          desc: "Etiqueta con ✨ las canciones insertadas por la IA y explica el criterio (tempo afín a tu sesión)."
        },
        {
          pin: 2,
          principleId: "ctrl-4",
          cat: "humanai",
          catLabel: "Control Humano-IA",
          title: "Control compartido / Human-in-the-loop",
          desc: "El usuario alterna entre Smart Shuffle IA y modo manual clásico con un solo toque."
        },
        {
          pin: 3,
          principleId: "norman-5",
          cat: "norman",
          catLabel: "Don Norman",
          title: "Mapping en barra de progreso",
          desc: "Deslizar hacia la derecha avanza proporcionalmente el tiempo de la canción en pantalla."
        },
        {
          pin: 4,
          principleId: "norman-3",
          cat: "norman",
          catLabel: "Don Norman",
          title: "Feedback inmediato (Me gusta y Play/Pausa)",
          desc: "El corazón verde y el cambio de estado ▶/⏸ confirman al instante la acción ejecutada."
        },
        {
          pin: 5,
          principleId: "inclusive-5",
          cat: "inclusive",
          catLabel: "Diseño Inclusivo",
          title: "Ofrece opciones (Cola editable vs. Aleatorio)",
          desc: "Permite elegir manualmente cualquier pista de la cola o delegar la selección al modo aleatorio."
        },
        {
          pin: 6,
          principleId: "nielsen-8",
          cat: "nielsen",
          catLabel: "Jakob Nielsen",
          title: "Diseño estético y minimalista",
          desc: "Prioriza carátula, título, progreso y controles clave con alto contraste sin ruido visual."
        }
      ]
    }
  ];
})(window.HCIApp = window.HCIApp || {});
