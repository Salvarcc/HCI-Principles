(function () {
  var app = window.HCIApp;
  if (!app || typeof app.registerBlock !== "function") {
    return;
  }

  function esc(str) {
    if (app && typeof app.escapeHtml === "function") {
      return app.escapeHtml(str);
    }
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  var meta = {
    id: "inclusive",
    viewId: "view-inclusive",
    title: "4 · Principios de Diseño Inclusivo (UPC)",
    subtitle: "Diseñar contemplando capacidades permanentes, temporales y situacionales para dar el mismo valor a todos.",
    pillCount: "7 principios oficiales",
    callout: "",
    subgroups: []
  };

  var principles = [
    {
      id: "inclusive-1",
      section: "inclusive",
      subgroup: "",
      num: "#4.1",
      author: "Diseño Inclusivo · UPC",
      badge: "Diseño Inclusivo · UPC",
      title: "Proporciona experiencias comparables",
      subtitle: "Equivalencia real en contenido, propósito y eficiencia",
      summary: "Asegura que todas las personas completen sus tareas con igual dignidad y utilidad mediante alternativas equivalentes (subtítulos, texto alternativo, teclado o voz).",
      realLifeExamples: [
        { place: "Rampa en acceso principal", detail: "Integrar la rampa junto a la entrada principal brinda la misma bienvenida y trayecto, sin desviar por puertas traseras." },
        { place: "Plataforma de cursos", detail: "Los videos ofrecen subtítulos sincronizados, transcripción descargable y actividades compatibles con lector de pantalla." },
        { place: "Podcast o streaming", detail: "Cada episodio entrega audio, transcripción estructurada por capítulos y controles operables por teclado." }
      ],
      visualExamples: [
        {
          id: "inclusive-1-ex1",
          tag: "Multimodalidad",
          title: "Audio, subtítulos y transcripción",
          caption: "Tres formatos distintos entregan exactamente el mismo contenido clave.",
          initialState: { mode: "cc" },
          render: function (state) {
            var m = state.mode || "cc";
            var view = {
              audio: "🔊 Audio activo: «Las heurísticas previenen errores antes de ocurrir.»",
              cc: "💬 [CC] «Las heurísticas previenen errores antes de ocurrir.»",
              texto: "📄 Transcripción Cap. 2: Resumen completo + ejemplo descargable."
            };
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (m === "audio" ? "is-active" : "") + '" data-demo-set="mode:audio">Audio</button>' +
                  '<button type="button" class="demo-btn ' + (m === "cc" ? "is-active" : "") + '" data-demo-set="mode:cc">Subtítulos</button>' +
                  '<button type="button" class="demo-btn ' + (m === "texto" ? "is-active" : "") + '" data-demo-set="mode:texto">Texto</button>' +
                '</div>' +
                '<div class="demo-card" style="padding:8px;font-size:0.74rem;background:#0F172A;color:#F8FAFC;">' +
                  (view[m] || view.cc) +
                '</div>' +
                '<div class="demo-status">Misma información y dignidad en las 3 vías.</div>' +
              '</div>'
            );
          }
        },
        {
          id: "inclusive-1-ex2",
          tag: "Alt text",
          title: "Imagen muda vs. descripción útil",
          caption: "Un texto alternativo equivalente transmite el dato, no el nombre del archivo.",
          initialState: { withAlt: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.withAlt ? "is-active" : "") + '" data-demo-toggle="withAlt">' +
                  (state.withAlt ? "Alt descriptivo ✓" : "Sin texto alternativo") +
                '</button>' +
                '<div class="demo-card" style="padding:8px;font-size:0.74rem;">' +
                  '<span class="demo-pill ' + (state.withAlt ? "is-ok" : "is-err") + '">Lector de pantalla</span>' +
                  '<div style="margin-top:5px;">' +
                    (state.withAlt
                      ? "«Gráfico: el 82% completó el módulo usando subtítulos activos.»"
                      : "«Imagen sin etiqueta: chart_04_final.png»") +
                  '</div>' +
                '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "inclusive-1-ex3",
          tag: "Teclado",
          title: "Navegación por foco equivalente",
          caption: "Toda acción clickable debe ser operable y visible con tecla Tab.",
          initialState: { focusIdx: 0, kbdOk: true },
          render: function (state) {
            var idx = Number(state.focusIdx) || 0;
            var items = ["Guardar", "Compartir", "Descargar"];
            var row = items.map(function (lbl, i) {
              var focused = state.kbdOk && i === idx;
              return '<span class="demo-pill" style="' + (focused ? "outline:2px solid #059669;background:#D1FAE5;color:#065F46;" : "") + '">' + lbl + '</span>';
            }).join("");
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn" data-demo-act="wrapFocus:0">Tab ⇥</button>' +
                  '<button type="button" class="demo-btn ' + (state.kbdOk ? "is-active" : "") + '" data-demo-toggle="kbdOk">' +
                    (state.kbdOk ? "Foco visible ✓" : "Foco oculto") +
                  '</button>' +
                '</div>' +
                '<div class="demo-row">' + row + '</div>' +
                '<div class="demo-status">' + (state.kbdOk ? "Foco activo en: " + items[idx] : "Sin anillo de foco, quien usa teclado se pierde.") + '</div>' +
              '</div>'
            );
          },
          onAction: function (action, payload, state) {
            if (action === "wrapFocus") {
              state.focusIdx = ((Number(state.focusIdx) || 0) + 1) % 3;
            }
          }
        }
      ],
      screenRef: { scr: "scr-4", pin: 5 }
    },
    {
      id: "inclusive-2",
      section: "inclusive",
      subgroup: "",
      num: "#4.2",
      author: "Diseño Inclusivo · UPC",
      badge: "Diseño Inclusivo · UPC",
      title: "Considera la situación del usuario",
      subtitle: "Espectro Permanente, Temporal y Situacional (Contextual)",
      summary: "Una misma persona interactúa en contextos cambiantes; diseñar para limitaciones permanentes, temporales y situacionales mejora la experiencia para todos.",
      realLifeExamples: [
        { place: "Puerta automática de edificio", detail: "Sirve por igual a quien usa silla de ruedas (permanente), muletas (temporal) o carga bolsas (situacional)." },
        { place: "App de transporte (motriz)", detail: "Botones grandes cerca del pulgar ayudan a quien tiene temblor permanente, yeso temporal o viaja de pie en el bus (situacional)." },
        { place: "Notas de voz con texto", detail: "La transcripción automática asiste a personas con sordera permanente, otitis temporal o en una calle ruidosa (situacional)." }
      ],
      visualExamples: [
        {
          id: "inclusive-2-ex1",
          tag: "Espectro 3D",
          title: "Permanente, Temporal y Situacional",
          caption: "Explora cómo una misma solución inclusiva cubre los tres escenarios.",
          initialState: { cond: "situacional" },
          render: function (state) {
            var map = {
              permanente: { title: "Permanente", ex: "Movilidad reducida o baja visión", sol: "Lectura por voz + objetivos táctiles de 48px." },
              temporal: { title: "Temporal", ex: "Brazo enyesado o pupilas dilatadas", sol: "Dictado y alto contraste temporal sin fricción." },
              situacional: { title: "Situacional", ex: "En el bus con una mano o bajo sol", sol: "Botones al alcance del pulgar y subtítulos." }
            };
            var cur = map[state.cond] || map.situacional;
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (state.cond === "permanente" ? "is-active" : "") + '" data-demo-set="cond:permanente">Permanente</button>' +
                  '<button type="button" class="demo-btn ' + (state.cond === "temporal" ? "is-active" : "") + '" data-demo-set="cond:temporal">Temporal</button>' +
                  '<button type="button" class="demo-btn ' + (state.cond === "situacional" ? "is-active" : "") + '" data-demo-set="cond:situacional">Situacional</button>' +
                '</div>' +
                '<div class="demo-card" style="padding:8px;font-size:0.74rem;">' +
                  '<div><strong>' + cur.title + ':</strong> ' + cur.ex + '</div>' +
                  '<div style="margin-top:4px;color:#047857;"><strong>Solución:</strong> ' + cur.sol + '</div>' +
                '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "inclusive-2-ex2",
          tag: "Área táctil",
          title: "Botón 24px vs. 48px a una mano",
          caption: "Objetivos amplios reducen fallos cuando hay movimiento o vibración.",
          initialState: { large: true, taps: 0 },
          render: function (state) {
            var pad = state.large ? "10px 16px" : "2px 6px";
            var fz = state.large ? "0.82rem" : "0.66rem";
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (state.large ? "is-active" : "") + '" data-demo-toggle="large">' +
                    (state.large ? "Tamaño: 48px ✓" : "Tamaño: 24px") +
                  '</button>' +
                '</div>' +
                '<div class="demo-row" style="justify-content:center;padding:4px 0;">' +
                  '<button type="button" class="demo-btn demo-btn--primary" style="padding:' + pad + ';font-size:' + fz + ';" data-demo-inc="taps">Confirmar paradero (' + state.taps + ')</button>' +
                '</div>' +
                '<div class="demo-status">' + (state.large ? "Área cómoda para el pulgar en movimiento." : "Blanco diminuto propenso a toques erróneos.") + '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "inclusive-2-ex3",
          tag: "Entorno",
          title: "Legibilidad bajo sol intenso",
          caption: "El contraste alto resuelve tanto baja visión como reflejo solar exterior.",
          initialState: { glare: true, highContrast: true },
          render: function (state) {
            var bg = state.highContrast ? "#0F172A" : "#E2E8F0";
            var fg = state.highContrast ? "#FFFFFF" : "#94A3B8";
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (state.glare ? "is-active" : "") + '" data-demo-toggle="glare">' + (state.glare ? "☀️ Sol directo" : "🏠 Interior") + '</button>' +
                  '<button type="button" class="demo-btn ' + (state.highContrast ? "is-active" : "") + '" data-demo-toggle="highContrast">' + (state.highContrast ? "Alto contraste ✓" : "Bajo contraste") + '</button>' +
                '</div>' +
                '<div class="demo-card" style="padding:8px;background:' + bg + ';color:' + fg + ';opacity:' + (state.glare && !state.highContrast ? "0.45" : "1") + ';font-size:0.75rem;">' +
                  '<strong>Bus B · Llega en 4 min</strong><br>Paradero Av. Arequipa' +
                '</div>' +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-1", pin: 6 }
    },
    {
      id: "inclusive-3",
      section: "inclusive",
      subgroup: "",
      num: "#4.3",
      author: "Diseño Inclusivo · UPC",
      badge: "Diseño Inclusivo · UPC",
      title: "Sé consistente",
      subtitle: "Patrones reconocibles y coherentes para reducir esfuerzo cognitivo",
      summary: "Usar componentes estándar, vocabulario uniforme y ubicaciones predecibles disminuye la carga mental, especialmente ante fatiga o poca experiencia digital.",
      realLifeExamples: [
        { place: "Señales de tránsito", detail: "Un octágono rojo siempre indica «PARE» en cualquier cruce; nadie tiene que reinterpretar la forma." },
        { place: "Banca móvil y web", detail: "Mantener el botón principal de confirmación en el mismo lugar y con el mismo nombre en teléfono y escritorio." },
        { place: "Plataforma educativa", detail: "Conservar el mismo patrón de tarjetas, estados de entrega y alertas de color en todos los módulos." }
      ],
      visualExamples: [
        {
          id: "inclusive-3-ex1",
          tag: "Cross-device",
          title: "Desktop y móvil coherentes",
          caption: "Conservar orden de pasos y nombre del botón evita reaprender la interfaz.",
          initialState: { consistent: true },
          render: function (state) {
            var ctaMob = state.consistent ? "Confirmar compra" : "Finalizar ya";
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.consistent ? "is-active" : "") + '" data-demo-toggle="consistent">' +
                  (state.consistent ? "Patrón consistente ✓" : "Patrón roto ✕") +
                '</button>' +
                '<div class="demo-row">' +
                  '<div class="demo-card" style="flex:1;padding:6px;font-size:0.7rem;">' +
                    '<strong>Web:</strong> 1.Datos → 2.Pago<br>' +
                    '<span class="demo-pill is-ok" style="margin-top:4px;">Confirmar compra</span>' +
                  '</div>' +
                  '<div class="demo-card" style="flex:1;padding:6px;font-size:0.7rem;">' +
                    '<strong>Móvil:</strong> ' + (state.consistent ? "1.Datos → 2.Pago" : "Pago → Datos") + '<br>' +
                    '<span class="demo-pill ' + (state.consistent ? "is-ok" : "is-err") + '" style="margin-top:4px;">' + ctaMob + '</span>' +
                  '</div>' +
                '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "inclusive-3-ex2",
          tag: "Vocabulario",
          title: "Misma acción, mismo nombre",
          caption: "Evitar sinónimos arbitrarios para la misma operación reduce dudas.",
          initialState: { unified: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.unified ? "is-active" : "") + '" data-demo-toggle="unified">' +
                  (state.unified ? "Término unificado ✓" : "Sinónimos mezclados") +
                '</button>' +
                '<div class="demo-row" style="gap:4px;flex-wrap:wrap;">' +
                  (state.unified
                    ? '<span class="demo-pill is-ok">Pantalla A: Eliminar</span><span class="demo-pill is-ok">Pantalla B: Eliminar</span>'
                    : '<span class="demo-pill is-err">A: Quitar</span><span class="demo-pill is-err">B: Descartar</span><span class="demo-pill is-err">C: Borrar</span>') +
                '</div>' +
                '<div class="demo-status">' + (state.unified ? "Menor esfuerzo de memoria al cambiar de vista." : "¿Quitar y Descartar hacen lo mismo?") + '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "inclusive-3-ex3",
          tag: "Estados UI",
          title: "Patrón fijo de color + ícono",
          caption: "Combinar siempre ícono, texto y color mantiene el significado claro.",
          initialState: { status: "ok" },
          render: function (state) {
            var map = {
              ok: { cls: "is-ok", icon: "✓", text: "Guardado sin cambios pendientes" },
              warn: { cls: "is-warn", icon: "⚠", text: "Conexión inestable, reintentando" },
              err: { cls: "is-err", icon: "✕", text: "Error de formato en correo" }
            };
            var cur = map[state.status] || map.ok;
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn" data-demo-cycle="status:ok,warn,err">Cambiar estado</button>' +
                '<div class="demo-card" style="padding:8px;font-size:0.75rem;">' +
                  '<span class="demo-pill ' + cur.cls + '">' + cur.icon + ' ' + cur.text + '</span>' +
                '</div>' +
                '<div class="demo-status">Ícono + etiqueta + color consistentes en todo el sistema.</div>' +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-6", pin: 5 }
    },
    {
      id: "inclusive-4",
      section: "inclusive",
      subgroup: "",
      num: "#4.4",
      author: "Diseño Inclusivo · UPC",
      badge: "Diseño Inclusivo · UPC",
      title: "Deja al usuario mandar",
      subtitle: "Respetar autonomía, ritmo y preferencias de visualización",
      summary: "No imponer un único ritmo, reproducción automática invasiva ni desplazamientos forzados; la persona controla velocidad, texto, movimiento y alertas.",
      realLifeExamples: [
        { place: "Escalera vs. ascensor", detail: "Cada persona elige si avanza rápido por la grada, descansa o usa el ascensor sin presiones." },
        { place: "Plataforma de streaming", detail: "Permite apagar la reproducción automática de tráilers, ajustar velocidad (0.75x–2x) y personalizar subtítulos." },
        { place: "Portal de lectura", detail: "Ofrece controles visibles para pausar animaciones, cambiar el tamaño de letra y activar alto contraste." }
      ],
      visualExamples: [
        {
          id: "inclusive-4-ex1",
          tag: "Control real",
          title: "Ajustar tamaño, autoplay y movimiento",
          caption: "Las preferencias explícitas devuelven la comodidad de lectura al usuario.",
          initialState: { fontSize: 13, autoplay: false, reduceMotion: true },
          render: function (state) {
            var fs = Number(state.fontSize) || 13;
            return (
              '<div class="demo-col">' +
                '<div class="demo-row" style="justify-content:space-between;align-items:center;">' +
                  '<label style="font-size:0.72rem;font-weight:700;">Texto: ' + fs + 'px</label>' +
                  '<input type="range" class="demo-range" style="max-width:110px;" min="11" max="17" value="' + fs + '" data-demo-range="fontSize" aria-label="Tamaño de texto">' +
                '</div>' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (!state.autoplay ? "is-active" : "") + '" data-demo-toggle="autoplay">Autoplay: ' + (state.autoplay ? "ON" : "OFF") + '</button>' +
                  '<button type="button" class="demo-btn ' + (state.reduceMotion ? "is-active" : "") + '" data-demo-toggle="reduceMotion">Sin mov.: ' + (state.reduceMotion ? "ON" : "OFF") + '</button>' +
                '</div>' +
                '<div class="demo-card" style="padding:7px;font-size:' + fs + 'px;">' +
                  'Lectura cómoda · ' + (state.autoplay ? "Video automático" : "Video pausado") +
                '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "inclusive-4-ex2",
          tag: "Ritmo propio",
          title: "Sin temporizador estresante",
          caption: "Evitar cuentas regresivas arbitrarias permite leer y confirmar sin ansiedad.",
          initialState: { calm: true, step: 1 },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (state.calm ? "is-active" : "") + '" data-demo-toggle="calm">' +
                    (state.calm ? "Ritmo libre ✓" : "Reloj forzado ⏱️") +
                  '</button>' +
                  '<button type="button" class="demo-btn" data-demo-act="nextStep:1">Paso ' + state.step + '/3</button>' +
                '</div>' +
                '<div class="demo-card" style="padding:7px;font-size:0.74rem;">' +
                  (state.calm
                    ? '<span class="demo-pill is-ok">Sin límite artificial</span> Avanza cuando estés listo.'
                    : '<span class="demo-pill is-err">¡Apúrate! 00:14 restantes</span> Presión innecesaria.') +
                '</div>' +
              '</div>'
            );
          },
          onAction: function (action, payload, state) {
            if (action === "nextStep") {
              state.step = (Number(state.step) % 3) + 1;
            }
          }
        },
        {
          id: "inclusive-4-ex3",
          tag: "Notificaciones",
          title: "Gobernar canales de aviso",
          caption: "La persona decide qué interrupciones desea recibir y cuáles silenciar.",
          initialState: { push: false, email: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (state.push ? "is-active" : "") + '" data-demo-toggle="push">Push: ' + (state.push ? "ON" : "OFF") + '</button>' +
                  '<button type="button" class="demo-btn ' + (state.email ? "is-active" : "") + '" data-demo-toggle="email">Resumen correo: ' + (state.email ? "ON" : "OFF") + '</button>' +
                '</div>' +
                '<div class="demo-status">' +
                  (!state.push && !state.email
                    ? "Modo silencioso total activado por el usuario."
                    : "Canales activos: " + [state.push ? "Push" : "", state.email ? "Correo" : ""].filter(Boolean).join(" + ")) +
                '</div>' +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-2", pin: 6 }
    },
    {
      id: "inclusive-5",
      section: "inclusive",
      subgroup: "",
      num: "#4.5",
      author: "Diseño Inclusivo · UPC",
      badge: "Diseño Inclusivo · UPC",
      title: "Ofrece opciones",
      subtitle: "Múltiples vías de entrada y ejecución para una misma tarea",
      summary: "No depender de una sola modalidad de interacción; ofrecer rutas alternativas (tocar, teclado, voz, QR o lista) se adapta a diversas capacidades y contextos.",
      realLifeExamples: [
        { place: "Terminal de autopago", detail: "Acepta tarjeta física, contactless, QR o efectivo según lo que la persona pueda usar en ese momento." },
        { place: "App de transporte / mapas", detail: "Permite fijar el destino escribiendo, dictando por voz o tocando un pin en el mapa." },
        { place: "Billetera móvil", detail: "Permite pagar escaneando QR, ingresando número celular o eligiendo un contacto frecuente." }
      ],
      visualExamples: [
        {
          id: "inclusive-5-ex1",
          tag: "Entrada múltiple",
          title: "Escribir, dictar o marcar en mapa",
          caption: "Tres caminos distintos completan el mismo campo de destino.",
          initialState: { method: "teclado", dest: "Campus Sur" },
          render: function (state) {
            var m = state.method || "teclado";
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (m === "teclado" ? "is-active" : "") + '" data-demo-set="method:teclado">⌨️ Escribir</button>' +
                  '<button type="button" class="demo-btn ' + (m === "voz" ? "is-active" : "") + '" data-demo-set="method:voz">🎙️ Voz</button>' +
                  '<button type="button" class="demo-btn ' + (m === "mapa" ? "is-active" : "") + '" data-demo-set="method:mapa">📍 Mapa</button>' +
                '</div>' +
                (m === "teclado"
                  ? '<input type="text" class="demo-input" value="' + esc(state.dest) + '" data-demo-input="dest" aria-label="Destino por teclado">'
                  : (m === "voz"
                      ? '<div class="demo-card" style="padding:7px;font-size:0.74rem;"><span class="demo-pill is-ok">Escuchando…</span> «Ir a ' + esc(state.dest) + '»</div>'
                      : '<div class="demo-card" style="padding:7px;font-size:0.74rem;">📍 Pin fijado en: <strong>' + esc(state.dest) + '</strong></div>')) +
              '</div>'
            );
          }
        },
        {
          id: "inclusive-5-ex2",
          tag: "Pagos flexibles",
          title: "QR, celular o contacto frecuente",
          caption: "Si falla la cámara o vas apurado, existe otra ruta igual de rápida.",
          initialState: { payWay: "qr" },
          render: function (state) {
            var map = {
              qr: "📷 Escáner QR listo (útil en mostrador presencial).",
              phone: "🔢 Ingresar 9 dígitos (útil si la cámara falla).",
              contact: "👤 Elegir «Ana Pérez» de favoritos (1 toque)."
            };
            var w = state.payWay || "qr";
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (w === "qr" ? "is-active" : "") + '" data-demo-set="payWay:qr">QR</button>' +
                  '<button type="button" class="demo-btn ' + (w === "phone" ? "is-active" : "") + '" data-demo-set="payWay:phone">Número</button>' +
                  '<button type="button" class="demo-btn ' + (w === "contact" ? "is-active" : "") + '" data-demo-set="payWay:contact">Contacto</button>' +
                '</div>' +
                '<div class="demo-card" style="padding:8px;font-size:0.74rem;">' + (map[w] || map.qr) + '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "inclusive-5-ex3",
          tag: "Representación",
          title: "Mapa visual o lista accesible",
          caption: "Alternar entre mapa y lista asegura acceso completo con lector de pantalla.",
          initialState: { viewMode: "mapa" },
          render: function (state) {
            var isMap = state.viewMode !== "lista";
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn is-active" data-demo-cycle="viewMode:mapa,lista">' +
                  (isMap ? "Vista: Mapa · Cambiar a Lista" : "Vista: Lista · Cambiar a Mapa") +
                '</button>' +
                '<div class="demo-card" style="padding:8px;font-size:0.74rem;">' +
                  (isMap
                    ? "🗺️ [Mapa interactivo] Pin A (120 m) · Pin B (350 m)"
                    : "📋 1. Paradero A (120 m, acceso plano)<br>2. Paradero B (350 m, techo)") +
                '</div>' +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-3", pin: 1 }
    },
    {
      id: "inclusive-6",
      section: "inclusive",
      subgroup: "",
      num: "#4.6",
      author: "Diseño Inclusivo · UPC",
      badge: "Diseño Inclusivo · UPC",
      title: "Prioriza el contenido",
      subtitle: "Destacar lo esencial mediante jerarquía y lenguaje claro",
      summary: "Organizar la interfaz para resaltar las tareas principales y datos críticos en los primeros segundos, reduciendo distracciones visuales y textos densos.",
      realLifeExamples: [
        { place: "Pase de abordar", detail: "Resalta en grande puerta, hora y asiento; la letra legal secundaria va aparte sin estorbar." },
        { place: "Reserva de vuelos", detail: "Muestra primero ruta, horario y botón de check-in; las políticas de equipaje extensas quedan en acordeón." },
        { place: "App de delivery", detail: "Prioriza dirección actual, buscador y pedidos frecuentes al abrir, sin tapar la pantalla con pop-ups." }
      ],
      visualExamples: [
        {
          id: "inclusive-6-ex1",
          tag: "Jerarquía",
          title: "Pantalla saturada vs. 3 niveles",
          caption: "Destacar lo esencial orienta la atención en menos de 3 segundos.",
          initialState: { prioritized: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.prioritized ? "is-active" : "") + '" data-demo-toggle="prioritized">' +
                  (state.prioritized ? "Jerarquía clara ✓" : "Todo con igual peso ✕") +
                '</button>' +
                (state.prioritized
                  ? '<div class="demo-col" style="gap:4px;">' +
                      '<div class="demo-pill is-ok" style="justify-content:center;font-weight:800;">1° Realizar check-in ahora</div>' +
                      '<div class="demo-card" style="padding:5px 8px;font-size:0.72rem;">2° Vuelo 14:25 · Puerta B12</div>' +
                      '<div style="font-size:0.68rem;color:#64748B;">3° Políticas de equipaje ▾</div>' +
                    '</div>'
                  : '<div class="demo-card" style="padding:7px;font-size:0.7rem;color:#475569;">Promo seguro · Millas · Check-in · Términos legales · Clima · Equipaje · Upgrade</div>') +
              '</div>'
            );
          }
        },
        {
          id: "inclusive-6-ex2",
          tag: "Lenguaje claro",
          title: "Jerga técnica vs. mensaje directo",
          caption: "Frases cortas y concretas reducen barreras de lectura y comprensión.",
          initialState: { plain: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.plain ? "is-active" : "") + '" data-demo-toggle="plain">' +
                  (state.plain ? "Lenguaje claro ✓" : "Texto burocrático") +
                '</button>' +
                '<div class="demo-card" style="padding:8px;font-size:0.74rem;">' +
                  (state.plain
                    ? "Tu cita es el <strong>martes 10:00</strong>. Llega 10 min antes con tu DNI."
                    : "La validación biométrica preliminar requiere apersonamiento antelado conforme al reglamento vigente.") +
                '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "inclusive-6-ex3",
          tag: "Foco crítico",
          title: "Ocultar ruido promocional",
          caption: "En tareas clave (emergencia, pago, embarque), elimina banners distractores.",
          initialState: { clean: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.clean ? "is-active" : "") + '" data-demo-toggle="clean">' +
                  (state.clean ? "Modo enfocado ✓" : "Con pop-up promocional") +
                '</button>' +
                '<div class="demo-card" style="padding:8px;font-size:0.74rem;">' +
                  (!state.clean ? '<div class="demo-pill is-warn" style="margin-bottom:5px;">🎁 ¡Gira la ruleta de cupones!</div>' : '') +
                  '<div><strong>Entregar en:</strong> Av. Primavera 2390</div>' +
                  '<div class="demo-status" style="margin-top:3px;">' + (state.clean ? "Dirección y botón visibles al instante." : "El banner empuja la acción principal abajo.") + '</div>' +
                '</div>' +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-3", pin: 3 }
    },
    {
      id: "inclusive-7",
      section: "inclusive",
      subgroup: "",
      num: "#4.7",
      author: "Diseño Inclusivo · UPC",
      badge: "Diseño Inclusivo · UPC",
      title: "Agrega valor",
      subtitle: "La inclusión debe aportar utilidad real, no ser un adorno",
      summary: "Cada función inclusiva debe resolver una barrera concreta y aportar beneficio práctico medible para distintos perfiles, ampliando el valor total del producto.",
      realLifeExamples: [
        { place: "Subtítulos en redes sociales", detail: "Diseñados para personas sordas, hoy benefician a millones que miran videos en silencio en el transporte." },
        { place: "Comprobante bancario accesible", detail: "Lectura en voz alta opcional y modo montos grandes ayudan a adultos mayores y a quien revisa un pago rápido." },
        { place: "Filtros reales de accesibilidad", detail: "Detallar rampa, ascensor y estacionamiento cercano en reservas evita llamadas previas y da certeza antes de viajar." }
      ],
      visualExamples: [
        {
          id: "inclusive-7-ex1",
          tag: "Utilidad real",
          title: "Filtros verificados en reservas",
          caption: "Datos reales de accesibilidad permiten planificar con certeza.",
          initialState: { ramp: true, audio: false },
          render: function (state) {
            var rooms = [
              { name: "Sala A-101", ramp: true, audio: true },
              { name: "Sala B-204", ramp: true, audio: false },
              { name: "Sala C-302", ramp: false, audio: true }
            ];
            var res = rooms.filter(function (r) {
              return (!state.ramp || r.ramp) && (!state.audio || r.audio);
            });
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (state.ramp ? "is-active" : "") + '" data-demo-toggle="ramp">♿ Sin escalones</button>' +
                  '<button type="button" class="demo-btn ' + (state.audio ? "is-active" : "") + '" data-demo-toggle="audio">🔊 Aviso sonoro</button>' +
                '</div>' +
                '<div class="demo-status">Disponibles: ' + res.map(function (r) { return r.name; }).join(" · ") + '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "inclusive-7-ex2",
          tag: "Efecto acera",
          title: "Comprobante con lectura y monto claro",
          caption: "Una mejora inclusiva beneficia tanto a baja visión como a uso en movimiento.",
          initialState: { bigAmount: true, voiceRead: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (state.bigAmount ? "is-active" : "") + '" data-demo-toggle="bigAmount">Monto grande</button>' +
                  '<button type="button" class="demo-btn ' + (state.voiceRead ? "is-active" : "") + '" data-demo-toggle="voiceRead">🔊 Leer en voz alta</button>' +
                '</div>' +
                '<div class="demo-card" style="padding:8px;">' +
                  '<div style="font-size:' + (state.bigAmount ? "1.05rem" : "0.75rem") + ';font-weight:800;color:#047857;">Pago enviado: S/ 45.00</div>' +
                  '<div class="demo-status">' + (state.voiceRead ? "🔊 «Pago de cuarenta y cinco soles confirmado.»" : "Solo texto visual en pantalla.") + '</div>' +
                '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "inclusive-7-ex3",
          tag: "Cero adorno",
          title: "Sello genérico vs. dato accionable",
          caption: "No basta un ícono decorativo; hay que entregar información verificable.",
          initialState: { actionable: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.actionable ? "is-active" : "") + '" data-demo-toggle="actionable">' +
                  (state.actionable ? "Dato accionable ✓" : "Adorno vacío") +
                '</button>' +
                '<div class="demo-card" style="padding:8px;font-size:0.74rem;">' +
                  (state.actionable
                    ? "♿ Entrada a nivel 0 · Puerta 95 cm · Ascensor B operativo"
                    : "✓ Lugar inclusivo (sin detalles ni medidas)") +
                '</div>' +
                '<div class="demo-status">' + (state.actionable ? "Evita sorpresas y contratiempos en sitio." : "Un sello sin datos concretos no ayuda a decidir.") + '</div>' +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-3", pin: 2 }
    }
  ];

  app.registerBlock(meta, principles);
})();
