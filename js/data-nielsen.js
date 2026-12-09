(function () {
  var esc = function (str) {
    if (window.HCIApp && typeof window.HCIApp.escapeHtml === "function") {
      return window.HCIApp.escapeHtml(str);
    }
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  };

  var meta = {
    id: "nielsen",
    viewId: "view-nielsen",
    title: "2 · Las 10 Heurísticas de Usabilidad (Jakob Nielsen)",
    subtitle: "Reglas fundamentales para que toda interfaz sea predecible, clara, rápida y libre de frustraciones.",
    pillCount: "10 heurísticas oficiales",
    callout: "",
    subgroups: []
  };

  var principles = [
    {
      id: "nielsen-1",
      section: "nielsen",
      subgroup: "",
      num: "#2.1",
      author: "Jakob Nielsen",
      badge: "Jakob Nielsen · H1",
      title: "Visibilidad del estado del sistema",
      subtitle: "Informar qué está pasando en tiempo razonable",
      summary: "El diseño debe mantener siempre informada a la persona sobre lo que ocurre mediante retroalimentación oportuna, precisa y comprensible.",
      realLifeExamples: [
        {
          place: "Indicador de piso en ascensor",
          detail: "Muestra el piso actual y una flecha de dirección para saber si sube, baja o está por abrir."
        },
        {
          place: "Luz de carga en cafetera o batería",
          detail: "Un LED ámbar mientras procesa y verde fijo al concluir evita desconectar antes de tiempo."
        },
        {
          place: "Pantalla de turnos en farmacia",
          detail: "Indica el número en atención y cuántos faltan, reduciendo la incertidumbre durante la espera."
        }
      ],
      visualExamples: [
        {
          id: "nielsen-1-ex1",
          tag: "SVG Línea",
          title: "Seguimiento de pedido en 4 pasos",
          caption: "Una línea de tiempo clara muestra dónde está la solicitud y qué falta por ocurrir.",
          initialState: { step: 3 },
          render: function (state) {
            var labels = ["Recibido", "Preparado", "En camino", "Entregado"];
            var eta = ["22 min", "16 min", "8 min", "Entregado"];
            var lineW = (state.step - 1) * 74;
            var nodes = labels.map(function (lbl, idx) {
              var n = idx + 1;
              var x = 22 + idx * 72;
              var done = n <= state.step;
              return '<circle cx="' + x + '" cy="28" r="8" fill="' + (done ? "#0D9488" : "#CBD5E1") + '"/>'
                + '<text x="' + x + '" y="31" text-anchor="middle" font-size="8" font-weight="700" fill="#FFFFFF">' + (done ? "✓" : n) + "</text>"
                + '<text x="' + x + '" y="48" text-anchor="middle" font-size="7.5" font-weight="' + (n === state.step ? "700" : "500") + '" fill="' + (done ? "#0F172A" : "#64748B") + '">' + lbl + "</text>";
            }).join("");
            return [
              '<div class="demo-col">',
              '  <svg class="demo-svg" viewBox="0 0 260 66" width="100%" role="img" aria-label="Progreso de pedido">',
              '    <rect width="260" height="66" rx="8" fill="#F8FAFC"/>',
              '    <line x1="22" y1="28" x2="238" y2="28" stroke="#E2E8F0" stroke-width="4" stroke-linecap="round"/>',
              '    <line x1="22" y1="28" x2="' + (22 + lineW) + '" y2="28" stroke="#0D9488" stroke-width="4" stroke-linecap="round"/>',
                   nodes,
              "  </svg>",
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <button type="button" class="demo-btn" data-demo-dec="step" data-min="1">← Paso anterior</button>',
              '    <span class="demo-pill is-ok">' + eta[state.step - 1] + "</span>",
              '    <button type="button" class="demo-btn demo-btn--primary" data-demo-inc="step" data-max="4">Avanzar →</button>',
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-1-ex2",
          tag: "Carga %",
          title: "Barra porcentual de subida PDF",
          caption: "Mostrar porcentaje y estado final confirma el avance real sin congelar la vista.",
          initialState: { pct: 50 },
          onAction: function (action, payload, state) {
            if (action === "add") state.pct = Math.min(100, state.pct + 25);
            return state;
          },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <div class="demo-card">',
              '    <div class="demo-row" style="justify-content:space-between;margin-bottom:6px;">',
              '      <strong>tarea_ux.pdf</strong>',
              '      <span class="demo-pill ' + (state.pct === 100 ? "is-ok" : "is-warn") + '">' + (state.pct === 100 ? "Entregado ✓" : "Subiendo " + state.pct + "%") + "</span>",
              "    </div>",
              '    <div style="height:8px;background:#E2E8F0;border-radius:99px;overflow:hidden;"><div style="height:100%;width:' + state.pct + '%;background:#0D9488;"></div></div>',
              "  </div>",
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn demo-btn--primary" data-demo-act="add">+25%</button>',
              '    <button type="button" class="demo-btn demo-btn--ghost" data-demo-set="pct:0" data-demo-num="true">Reiniciar</button>',
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-1-ex3",
          tag: "Estado Red",
          title: "Indicador de sincronización en vivo",
          caption: "Informar si el sistema está conectado, sincronizando o trabajando sin red da tranquilidad.",
          initialState: { net: "online" },
          render: function (state) {
            var info = {
              online: { cls: "is-ok", txt: "🟢 Conectado · Cambios en la nube" },
              syncing: { cls: "is-warn", txt: "🔄 Sincronizando últimos cambios..." },
              offline: { cls: "is-err", txt: "🟠 Sin red · Guardado local activo" }
            }[state.net];
            return [
              '<div class="demo-col">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn is-active" data-demo-cycle="net:online,syncing,offline">Cambiar estado de red</button>',
              "  </div>",
              '  <div class="demo-card">',
              '    <span class="demo-pill ' + info.cls + '">' + info.txt + "</span>",
              '    <div class="demo-status" style="margin-top:6px;">El usuario sabe si puede cerrar la pestaña sin perder datos.</div>',
              "  </div>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-1", pin: 4 }
    },
    {
      id: "nielsen-2",
      section: "nielsen",
      subgroup: "",
      num: "#2.2",
      author: "Jakob Nielsen",
      badge: "Jakob Nielsen · H2",
      title: "Correspondencia con el mundo real",
      subtitle: "Relación entre el sistema y el mundo real",
      summary: "Hablar el idioma del usuario con palabras, metáforas y orden lógico familiares, evitando códigos internos o tecnicismos ajenos a la tarea.",
      realLifeExamples: [
        {
          place: "Pictogramas en aeropuertos",
          detail: "Íconos de maletas y aviones con textos cotidianos («Recoger equipaje») comunican al instante sin jerga."
        },
        {
          place: "Mapa orientado y brújula",
          detail: "Mantiene convenciones conocidas como norte arriba y símbolos universales de parque, puente u hospital."
        },
        {
          place: "Control de volumen con ondas",
          detail: "Más ondas indican más sonido y una bocina tachada representa silencio sin explicar decibeles."
        }
      ],
      visualExamples: [
        {
          id: "nielsen-2-ex1",
          tag: "Copy UI",
          title: "Jerga técnica vs. lenguaje humano",
          caption: "Reemplazar códigos de base de datos por fechas y acciones cotidianas elimina dudas.",
          initialState: { natural: true },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <button type="button" class="demo-btn ' + (state.natural ? "is-active" : "") + '" data-demo-toggle="natural">',
                     state.natural ? "Idioma: Usuario ✓" : "Idioma: Sistema ✕",
              "    </button>",
              '    <span class="demo-pill ' + (state.natural ? "is-ok" : "is-err") + '">' + (state.natural ? "Natural" : "Técnico") + "</span>",
              "  </div>",
              '  <div class="demo-card">',
                   state.natural
                     ? '<strong>Sala B-204 · Mañana, 15:00 – 16:00</strong><div class="demo-status">[Confirmar reserva de sala]</div>'
                     : '<strong>SLOT_ID_42 · T+1D_1500</strong><div class="demo-status">[Ejecutar COMMIT_TX_09]</div>',
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-2-ex2",
          tag: "Orden Lógico",
          title: "Secuencia cronológica natural",
          caption: "Organizar días o pasos en el orden en que ocurren en la vida real evita esfuerzo mental.",
          initialState: { chrono: true },
          render: function (state) {
            var days = state.chrono
              ? ["Lun", "Mar", "Mié", "Jue", "Vie"]
              : ["Jue", "Lun", "Mar", "Mié", "Vie"];
            return [
              '<div class="demo-col">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn ' + (state.chrono ? "is-active" : "") + '" data-demo-toggle="chrono">',
                     state.chrono ? "Orden: Cronológico ✓" : "Orden: Alfabético ✕",
              "    </button>",
              "  </div>",
              '  <div class="demo-card">',
              '    <div class="demo-row">' + days.map(function (d) { return '<span class="demo-pill">' + d + "</span>"; }).join("") + "</div>",
              '    <div class="demo-status" style="margin-top:6px;">' + (state.chrono ? "Sigue el calendario mental habitual." : "Orden alfabético rompe la secuencia semanal.") + "</div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-2-ex3",
          tag: "Metáfora",
          title: "Acciones con metáfora cotidiana",
          caption: "Etiquetas e íconos inspirados en el correo y archivo físico se comprenden en segundos.",
          initialState: { mode: "human" },
          render: function (state) {
            var h = state.mode === "human";
            return [
              '<div class="demo-col">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn is-active" data-demo-cycle="mode:human,tech">Vista: ' + (h ? "Cotidiana" : "Protocolo") + "</button>",
              "  </div>",
              '  <div class="demo-card">',
              '    <div class="demo-row">',
              '      <span class="demo-pill is-ok">' + (h ? "✉ Enviar mensaje" : "POST /dispatch") + "</span>",
              '      <span class="demo-pill">' + (h ? "📁 Archivar" : "SET_FLAG=ARC") + "</span>",
              "    </div>",
              '    <div class="demo-status" style="margin-top:6px;">' + (h ? "Metáfora familiar de correspondencia." : "Expone términos internos de servidor.") + "</div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-5", pin: 6 }
    },
    {
      id: "nielsen-3",
      section: "nielsen",
      subgroup: "",
      num: "#2.3",
      author: "Jakob Nielsen",
      badge: "Jakob Nielsen · H3",
      title: "Control y libertad del usuario",
      subtitle: "Salidas de emergencia claras (Deshacer, Cancelar, Volver)",
      summary: "Las personas cometen equivocaciones o cambian de opinión; necesitan salidas visibles para deshacer, cancelar o volver sin perder su trabajo.",
      realLifeExamples: [
        {
          place: "Borrador de goma en un lápiz",
          detail: "Permite escribir o dibujar sin temor porque cualquier trazo erróneo puede revertirse al instante."
        },
        {
          place: "Botón de abrir puertas en ascensor",
          detail: "Brinda control inmediato para corregir si alguien marcó tarde o necesita bajar antes de partir."
        },
        {
          place: "Pasillo libre en caja de tienda",
          detail: "Permite dejar un producto o salir de la fila antes de pagar sin quedar atrapado en un flujo cerrado."
        }
      ],
      visualExamples: [
        {
          id: "nielsen-3-ex1",
          tag: "Undo",
          title: "Archivar con aviso «↺ Deshacer»",
          caption: "Una barra de reversión inmediata da confianza para actuar sin miedo a equivocarse.",
          initialState: { archived: false },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <div class="demo-card">',
                   !state.archived
                     ? '<div class="demo-row" style="justify-content:space-between;"><span>📩 Recibo de luz · Mayo</span><button type="button" class="demo-btn demo-btn--danger" data-demo-set="archived:true">Archivar</button></div>'
                     : '<div class="demo-row" style="justify-content:space-between;background:#0F172A;color:#F8FAFC;padding:6px 8px;border-radius:8px;"><span>Mensaje archivado</span><button type="button" class="demo-btn demo-btn--primary" data-demo-set="archived:false">↺ Deshacer</button></div>',
              "  </div>",
              '  <div class="demo-status">' + (state.archived ? "Salida de emergencia lista en 1 clic." : "Prueba archivar el mensaje para ver la opción de rescate.") + "</div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-3-ex2",
          tag: "Wizard",
          title: "Navegación reversible entre pasos",
          caption: "Permitir «← Volver» y «Cancelar» en todo momento evita atrapar al usuario.",
          initialState: { step: 2 },
          render: function (state) {
            var titles = ["1. Carrito", "2. Envío", "3. Confirmar"];
            return [
              '<div class="demo-col">',
              '  <div class="demo-card">',
              '    <div style="font-weight:700;margin-bottom:6px;">' + titles[state.step - 1] + "</div>",
              '    <div class="demo-row">',
              '      <button type="button" class="demo-btn" data-demo-dec="step" data-min="1">← Volver</button>',
              '      <button type="button" class="demo-btn demo-btn--primary" data-demo-inc="step" data-max="3">Siguiente →</button>',
              '      <button type="button" class="demo-btn demo-btn--ghost" data-demo-set="step:1" data-demo-num="true">✕ Salir</button>',
              "    </div>",
              "  </div>",
              '  <div class="demo-status">Paso actual: ' + state.step + " de 3 (libertad total de retroceso).</div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-3-ex3",
          tag: "Abortar",
          title: "Cancelar proceso en ejecución",
          caption: "Poder detener una carga pesada iniciada por accidente devuelve el control al instante.",
          initialState: { status: "uploading" },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <div class="demo-card">',
              '    <div class="demo-row" style="justify-content:space-between;">',
              '      <span class="demo-pill ' + (state.status === "uploading" ? "is-warn" : "is-ok") + '">',
                       state.status === "uploading" ? "⏳ Subiendo video (42%)..." : "✓ Envío cancelado sin cambios",
              "      </span>",
                     state.status === "uploading"
                       ? '<button type="button" class="demo-btn demo-btn--danger" data-demo-set="status:cancelled">✕ Cancelar</button>'
                       : '<button type="button" class="demo-btn demo-btn--primary" data-demo-set="status:uploading">Reintentar</button>',
              "    </div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-2", pin: 3 }
    },
    {
      id: "nielsen-4",
      section: "nielsen",
      subgroup: "",
      num: "#2.4",
      author: "Jakob Nielsen",
      badge: "Jakob Nielsen · H4",
      title: "Consistencia y estándares",
      subtitle: "Mismas palabras, íconos y patrones en todo el producto",
      summary: "Las etiquetas, íconos y ubicaciones deben significar lo mismo en todo el producto (consistencia interna) y respetar convenciones de plataforma (externa).",
      realLifeExamples: [
        {
          place: "Pedales de automóvil",
          detail: "Embrague, freno y acelerador conservan el mismo orden universal para conducir cualquier vehículo sin reaprender."
        },
        {
          place: "Tornillos y grifos estándar",
          detail: "Girar en sentido horario cierra y en sentido antihorario abre de manera consistente."
        },
        {
          place: "Símbolos multimedia ▶ ⏸ ⏹",
          detail: "Triángulo para reproducir y dos barras para pausar significan lo mismo en todo reproductor."
        }
      ],
      visualExamples: [
        {
          id: "nielsen-4-ex1",
          tag: "Interna",
          title: "Vocabulario uniforme en pantallas",
          caption: "Usar siempre la misma etiqueta («Guardar») evita que el usuario dude si hacen cosas distintas.",
          initialState: { consistent: true },
          render: function (state) {
            var lblA = state.consistent ? "Guardar" : "Almacenar";
            var lblB = state.consistent ? "Guardar" : "Grabar";
            var lblC = state.consistent ? "Guardar" : "Aplicar";
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <button type="button" class="demo-btn ' + (state.consistent ? "is-active" : "") + '" data-demo-toggle="consistent">',
                     state.consistent ? "Consistencia: Alta ✓" : "Inconsistente ✕",
              "    </button>",
              '    <span class="demo-pill ' + (state.consistent ? "is-ok" : "is-err") + '">' + (state.consistent ? "1 término" : "3 sinónimos") + "</span>",
              "  </div>",
              '  <div class="demo-row">',
              '    <span class="demo-pill">Perfil: <strong>' + lblA + "</strong></span>",
              '    <span class="demo-pill">Curso: <strong>' + lblB + "</strong></span>",
              '    <span class="demo-pill">Ajustes: <strong>' + lblC + "</strong></span>",
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-4-ex2",
          tag: "Externa",
          title: "Barra inferior con íconos estándar",
          caption: "Respetar convenciones familiares (Inicio, Buscar, Perfil) acelera el reconocimiento.",
          initialState: { standard: true, tab: "Buscar" },
          render: function (state) {
            var items = state.standard
              ? [{ k: "Inicio", ico: "🏠" }, { k: "Buscar", ico: "🔍" }, { k: "Perfil", ico: "👤" }]
              : [{ k: "Inicio", ico: "⚡" }, { k: "Buscar", ico: "☆" }, { k: "Perfil", ico: "❖" }];
            return [
              '<div class="demo-col">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn ' + (state.standard ? "is-active" : "") + '" data-demo-toggle="standard">',
                     state.standard ? "Íconos estándar ✓" : "Íconos ambiguos ✕",
              "    </button>",
              '    <span class="demo-pill">Activo: ' + esc(state.tab) + "</span>",
              "  </div>",
              '  <div class="demo-row" style="justify-content:space-around;background:#F8FAFC;padding:6px;border-radius:8px;">',
                   items.map(function (it) {
                     return '<button type="button" class="demo-btn ' + (state.tab === it.k ? "is-active" : "demo-btn--ghost") + '" data-demo-set="tab:' + it.k + '">' + it.ico + " " + it.k + "</button>";
                   }).join(""),
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-4-ex3",
          tag: "Patrones",
          title: "Posición fija en diálogos",
          caption: "Invertir el orden de «Cancelar» y «Confirmar» entre pantallas provoca errores por hábito.",
          initialState: { aligned: true },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <button type="button" class="demo-btn ' + (state.aligned ? "is-active" : "") + '" data-demo-toggle="aligned">',
                   state.aligned ? "Orden uniforme en todo el sitio" : "Orden invertido en Modal B",
              "  </button>",
              '  <div class="demo-card">',
              '    <div class="demo-row" style="justify-content:space-between;margin-bottom:6px;"><span>Modal A:</span><span>[Cancelar] [<strong>Confirmar</strong>]</span></div>',
              '    <div class="demo-row" style="justify-content:space-between;"><span>Modal B:</span><span>' + (state.aligned ? "[Cancelar] [<strong>Confirmar</strong>]" : "[<strong>Confirmar</strong>] [Cancelar]") + "</span></div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-4", pin: 7 }
    },
    {
      id: "nielsen-5",
      section: "nielsen",
      subgroup: "",
      num: "#2.5",
      author: "Jakob Nielsen",
      badge: "Jakob Nielsen · H5",
      title: "Prevención de errores",
      subtitle: "Evitar fallas antes de que sucedan",
      summary: "Mejor que un buen mensaje de error es un diseño que prevenga la falla desde el origen mediante validaciones anticipadas y confirmaciones críticas.",
      realLifeExamples: [
        {
          place: "Cajero que devuelve la tarjeta primero",
          detail: "Obliga a retirar la tarjeta antes de entregar el efectivo para impedir olvidarla en la ranura."
        },
        {
          place: "Boquilla de diésel más ancha",
          detail: "Evita físicamente introducir el combustible equivocado en un automóvil a gasolina."
        },
        {
          place: "Tapa de seguridad en frascos",
          detail: "Requiere presionar y girar al mismo tiempo para prevenir aperturas accidentales."
        }
      ],
      visualExamples: [
        {
          id: "nielsen-5-ex1",
          tag: "Correo",
          title: "Alerta por posible adjunto olvidado",
          caption: "Detectar palabras clave como «adjunto» sin archivo anexado previene envíos incompletos.",
          initialState: { body: "Hola, adjunto el informe final.", hasFile: false, sent: false },
          onAction: function (action, payload, state) {
            if (action === "send") state.sent = true;
            if (action === "reset") state.sent = false;
            return state;
          },
          render: function (state) {
            var mentionsAttach = /adjunto|anexo/i.test(state.body);
            var warn = mentionsAttach && !state.hasFile;
            return [
              '<div class="demo-col">',
              '  <input type="text" class="demo-input" value="' + esc(state.body) + '" data-demo-input="body" aria-label="Cuerpo del correo">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <button type="button" class="demo-btn ' + (state.hasFile ? "is-active" : "") + '" data-demo-toggle="hasFile">',
                     state.hasFile ? "📎 Archivo adjuntado ✓" : "📎 Sin archivo adjunto",
              "    </button>",
              '    <button type="button" class="demo-btn demo-btn--primary" data-demo-act="send">Enviar</button>',
              "  </div>",
              '  <div class="demo-status">' + (warn ? "⚠ Mencionaste «adjunto» pero no hay archivo anexado." : state.sent ? "✓ Correo enviado completo." : "Listo para enviar sin omisiones.") + "</div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-5-ex2",
          tag: "Diálogo",
          title: "Confirmación antes de acción irreversible",
          caption: "Exigir confirmación explícita impide anular una reserva por un toque accidental.",
          initialState: { step: "ready" },
          render: function (state) {
            if (state.step === "confirm") {
              return [
                '<div class="demo-col">',
                '  <div class="demo-card" style="border-color:#F59E0B;background:#FFFBEB;">',
                '    <strong>⚠ ¿Anular asiento 14A (Vuelo LA-2410)?</strong>',
                '    <div class="demo-row" style="margin-top:6px;">',
                '      <button type="button" class="demo-btn" data-demo-set="step:ready">Mantener</button>',
                '      <button type="button" class="demo-btn demo-btn--danger" data-demo-set="step:cancelled">Sí, anular</button>',
                "    </div>",
                "  </div>",
                "</div>"
              ].join("");
            }
            return [
              '<div class="demo-col">',
              '  <div class="demo-card">',
              '    <div class="demo-row" style="justify-content:space-between;">',
              '      <span>Vuelo LA-2410 · Asiento 14A</span>',
                     state.step === "cancelled"
                       ? '<button type="button" class="demo-btn demo-btn--ghost" data-demo-set="step:ready">Restaurar demo</button>'
                       : '<button type="button" class="demo-btn demo-btn--danger" data-demo-set="step:confirm">Cancelar reserva</button>',
              "    </div>",
              '    <div class="demo-status">' + (state.step === "cancelled" ? "Reserva anulada tras confirmación doble." : "Protegido con paso previo de confirmación.") + "</div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-5-ex3",
          tag: "Formulario",
          title: "Validación previa al botón de pago",
          caption: "Deshabilitar el envío hasta completar requisitos válidos evita rechazos frustrantes.",
          initialState: { email: "ana@upc.pe", terms: true, paid: false },
          render: function (state) {
            var validEmail = /@/.test(state.email) && /\./.test(state.email);
            var canPay = validEmail && state.terms;
            return [
              '<div class="demo-col">',
              '  <input type="text" class="demo-input" value="' + esc(state.email) + '" placeholder="correo@dominio.com" data-demo-input="email" aria-label="Correo">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <button type="button" class="demo-btn ' + (state.terms ? "is-active" : "") + '" data-demo-toggle="terms">' + (state.terms ? "☑ Términos OK" : "☐ Aceptar términos") + "</button>",
              '    <button type="button" class="demo-btn demo-btn--primary" ' + (canPay ? "" : 'disabled style="opacity:0.45;cursor:not-allowed;"') + ' data-demo-toggle="paid">' + (state.paid ? "Pagado ✓" : "Pagar") + "</button>",
              "  </div>",
              '  <div class="demo-status">' + (canPay ? "Requisitos válidos: botón habilitado." : "Completa correo válido y términos para habilitar.") + "</div>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-2", pin: 4 }
    },
    {
      id: "nielsen-6",
      section: "nielsen",
      subgroup: "",
      num: "#2.6",
      author: "Jakob Nielsen",
      badge: "Jakob Nielsen · H6",
      title: "Reconocer antes que recordar",
      subtitle: "Reconocimiento antes que recuerdo",
      summary: "Reducir la carga de memoria manteniendo visibles opciones, datos recientes, resúmenes y vistas previas para no depender de la memoria de corto plazo.",
      realLifeExamples: [
        {
          place: "Menú con fotografías de platos",
          detail: "Permite señalar el plato reconocido visualmente sin memorizar nombres o ingredientes."
        },
        {
          place: "Teclas con símbolos impresos",
          detail: "Mostrar caracteres y funciones en el teclado evita recordar códigos numéricos de memoria."
        },
        {
          place: "Lista de compras frente al estante",
          detail: "Tener los productos visibles en papel o pantalla libera memoria mientras se recorre la tienda."
        }
      ],
      visualExamples: [
        {
          id: "nielsen-6-ex1",
          tag: "Resumen",
          title: "Resumen visible en el paso final",
          caption: "Mostrar sala y horario elegidos junto al botón final evita retroceder para comprobarlos.",
          initialState: { room: "Cubículo B4 · 15:00", showSummary: true },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <select class="demo-select" data-demo-select="room" aria-label="Elegir sala">',
              '      <option value="Cubículo B4 · 15:00"' + (state.room === "Cubículo B4 · 15:00" ? " selected" : "") + ">Cubículo B4 · 15:00</option>",
              '      <option value="Lab UX · 17:00"' + (state.room === "Lab UX · 17:00" ? " selected" : "") + ">Lab UX · 17:00</option>",
              "    </select>",
              '    <button type="button" class="demo-btn ' + (state.showSummary ? "is-active" : "") + '" data-demo-toggle="showSummary">',
                     state.showSummary ? "Resumen: ON" : "Resumen: OFF",
              "    </button>",
              "  </div>",
              '  <div class="demo-card">',
                   state.showSummary
                     ? '<span class="demo-pill is-ok">Elegiste: ' + esc(state.room) + "</span>"
                     : '<span class="demo-pill is-warn">¿Recuerdas qué sala elegiste en el paso 1?</span>',
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-6-ex2",
          tag: "Historial",
          title: "Chips de búsquedas recientes",
          caption: "Ofrecer opciones recientes con un toque evita recordar y reescribir rutas frecuentes.",
          initialState: { query: "" },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <input type="text" class="demo-input" value="' + esc(state.query) + '" placeholder="Buscar estación..." data-demo-input="query" aria-label="Buscar estación">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn" data-demo-set="query:Est. Angamos">🕒 Angamos</button>',
              '    <button type="button" class="demo-btn" data-demo-set="query:Campus Sur">🕒 Campus Sur</button>',
              '    <button type="button" class="demo-btn demo-btn--ghost" data-demo-set="query:">Limpiar</button>',
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-6-ex3",
          tag: "Vista Previa",
          title: "Selector visual de color vs. código",
          caption: "Mostrar muestras visuales de color permite reconocer la elección sin descifrar códigos SKU.",
          initialState: { color: "Verde" },
          render: function (state) {
            var hex = { Azul: "#2563EB", Verde: "#059669", Coral: "#F43F5E" }[state.color] || "#2563EB";
            return [
              '<div class="demo-col">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn ' + (state.color === "Azul" ? "is-active" : "") + '" data-demo-set="color:Azul">Azul</button>',
              '    <button type="button" class="demo-btn ' + (state.color === "Verde" ? "is-active" : "") + '" data-demo-set="color:Verde">Verde</button>',
              '    <button type="button" class="demo-btn ' + (state.color === "Coral" ? "is-active" : "") + '" data-demo-set="color:Coral">Coral</button>',
              "  </div>",
              '  <svg class="demo-svg" viewBox="0 0 260 60" width="100%" role="img" aria-label="Previsualización de color">',
              '    <rect width="260" height="60" rx="8" fill="#F8FAFC"/>',
              '    <rect x="16" y="12" width="36" height="36" rx="8" fill="' + hex + '"/>',
              '    <text x="64" y="29" font-size="10.5" font-weight="700" fill="#0F172A">Polo básico · Color ' + esc(state.color) + "</text>",
              '    <text x="64" y="43" font-size="9" fill="#475569">Reconoces el tono real al instante</text>',
              "  </svg>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-1", pin: 5 }
    },
    {
      id: "nielsen-7",
      section: "nielsen",
      subgroup: "",
      num: "#2.7",
      author: "Jakob Nielsen",
      badge: "Jakob Nielsen · H7",
      title: "Flexibilidad y eficiencia de uso",
      subtitle: "Atajos y adaptabilidad para novatos y expertos",
      summary: "Ofrecer aceleradores (atajos, repetición en 1 clic, acciones por lote) para usuarios frecuentes sin complicar el camino guiado de los principiantes.",
      realLifeExamples: [
        {
          place: "Marcación rápida en teléfono",
          detail: "Un principiante marca dígito por dígito; un usuario recurrente llama a favoritos en un solo toque."
        },
        {
          place: "Carril de peaje electrónico y caseta",
          detail: "Los viajeros frecuentes pasan directo sin frenar mientras la caseta tradicional sigue atendiendo a cualquiera."
        },
        {
          place: "Atajos Ctrl+C / Ctrl+V junto al menú",
          detail: "Conviven los menús visibles para principiantes con combinaciones veloces de teclado para expertos."
        }
      ],
      visualExamples: [
        {
          id: "nielsen-7-ex1",
          tag: "Acelerador",
          title: "Flujo guiado vs. «Repetir pago» en 1 clic",
          caption: "Ambos perfiles completan el mismo pago con el nivel de guía o velocidad que prefieran.",
          initialState: { mode: "expert", paid: 0 },
          render: function (state) {
            var exp = state.mode === "expert";
            return [
              '<div class="demo-col">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn ' + (!exp ? "is-active" : "") + '" data-demo-set="mode:novice">Novato (3 pasos)</button>',
              '    <button type="button" class="demo-btn ' + (exp ? "is-active" : "") + '" data-demo-set="mode:expert">Experto (1 clic)</button>',
              "  </div>",
              '  <div class="demo-card">',
                   exp
                     ? '<button type="button" class="demo-btn demo-btn--primary" data-demo-inc="paid">⚡ Repetir Internet S/ 89</button>'
                     : '<div class="demo-row"><span class="demo-pill">1. Elegir → 2. Código → 3. Monto</span><button type="button" class="demo-btn demo-btn--primary" data-demo-inc="paid">Confirmar</button></div>',
              '    <div class="demo-status">Pagos realizados: <strong>' + state.paid + "</strong></div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-7-ex2",
          tag: "Ctrl + K",
          title: "Paleta rápida de comandos",
          caption: "Escribir o tocar un atajo ejecuta acciones directas sin navegar por múltiples menús.",
          initialState: { cmd: "Exportar PDF" },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <input type="text" class="demo-input" value="' + esc(state.cmd) + '" placeholder="Escribe comando..." data-demo-input="cmd" aria-label="Paleta de comandos">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn" data-demo-set="cmd:Exportar PDF">⌘E Exportar</button>',
              '    <button type="button" class="demo-btn" data-demo-set="cmd:Duplicar vista">⌘D Duplicar</button>',
              "  </div>",
              '  <div class="demo-status">Acción lista: <strong>' + esc(state.cmd || "—") + "</strong></div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-7-ex3",
          tag: "Por lote",
          title: "Acción múltiple vs. uno por uno",
          caption: "Permitir seleccionar y archivar varios elementos a la vez multiplica la eficiencia.",
          initialState: { count: 4 },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <div class="demo-card">',
              '    <div class="demo-row" style="justify-content:space-between;margin-bottom:6px;">',
              '      <span>Pendientes: <strong>' + state.count + "</strong></span>",
              '      <span class="demo-pill ' + (state.count === 0 ? "is-ok" : "") + '">' + (state.count === 0 ? "Bandeja limpia ✓" : "Activos") + "</span>",
              "    </div>",
              '    <div class="demo-row">',
              '      <button type="button" class="demo-btn" data-demo-dec="count" data-min="0">Archivar 1</button>',
              '      <button type="button" class="demo-btn demo-btn--primary" data-demo-set="count:0" data-demo-num="true">⚡ Archivar todos</button>',
              '      <button type="button" class="demo-btn demo-btn--ghost" data-demo-set="count:4" data-demo-num="true">Restaurar</button>',
              "    </div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-2", pin: 5 }
    },
    {
      id: "nielsen-8",
      section: "nielsen",
      subgroup: "",
      num: "#2.8",
      author: "Jakob Nielsen",
      badge: "Jakob Nielsen · H8",
      title: "Diseño estético y minimalista",
      subtitle: "Jerarquía visual sin ruido irrelevante",
      summary: "Las interfaces deben evitar información irrelevante o distractora; cada elemento innecesario compite por atención con los datos verdaderamente importantes.",
      realLifeExamples: [
        {
          place: "Reloj analógico clásico",
          detail: "Presenta solo marcas horarias y agujas de alto contraste para leer la hora de un vistazo sin adornos."
        },
        {
          place: "Señal vial de velocidad máxima",
          detail: "Un número grande sobre fondo blanco y borde rojo se lee a distancia sin párrafos explicativos."
        },
        {
          place: "Pase de abordar con puerta destacada",
          detail: "Amplía hora, puerta y asiento mientras relega términos legales al texto secundario."
        }
      ],
      visualExamples: [
        {
          id: "nielsen-8-ex1",
          tag: "Jerarquía",
          title: "Pase de abordar limpio vs. saturado",
          caption: "Eliminar banners promocionales y códigos internos destaca puerta y horario al instante.",
          initialState: { minimal: true },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <button type="button" class="demo-btn ' + (state.minimal ? "is-active" : "") + '" data-demo-toggle="minimal">',
                   state.minimal ? "Vista: Minimalista ✓" : "Vista: Saturada ✕",
              "  </button>",
              '  <div class="demo-card">',
                   state.minimal
                     ? '<div style="font-size:10px;color:#64748B;">LIMA → CUSCO</div><div style="font-size:17px;font-weight:800;color:#0F172A;">14:25 · Puerta B12</div><div class="demo-status">Asiento 12A · Abordaje 13:45</div>'
                     : '<div style="background:#FEF08A;padding:3px 6px;font-size:10px;font-weight:700;border-radius:4px;margin-bottom:4px;">¡20% OFF DUTY FREE HOY!</div><div style="font-size:11px;">REF:99812-A · CLASE:Y · 14:25 · B12</div><div class="demo-status">Encuesta · Boletín · Términos legales...</div>',
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-8-ex2",
          tag: "Enfoque",
          title: "Detalles secundarios bajo demanda",
          caption: "Mostrar primero título, precio y compra mantiene la tarjeta respirable sin ocultar datos.",
          initialState: { expanded: false },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <div class="demo-card">',
              '    <div class="demo-row" style="justify-content:space-between;"><strong>Audífonos Studio</strong><span class="demo-pill is-ok">S/ 199</span></div>',
                   state.expanded ? '<div class="demo-status" style="margin:6px 0;">Bluetooth 5.3 · 30h batería · USB-C · Garantía 1 año</div>' : "",
              '    <div class="demo-row" style="margin-top:6px;">',
              '      <button type="button" class="demo-btn demo-btn--ghost" data-demo-toggle="expanded">' + (state.expanded ? "Ocultar ficha ▴" : "Ver ficha técnica ▾") + "</button>",
              "    </div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-8-ex3",
          tag: "Checkout",
          title: "Pago sin distracciones externas",
          caption: "Ocultar anuncios y widgets laterales durante el pago centra la atención en el monto total.",
          initialState: { clean: true },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <button type="button" class="demo-btn ' + (state.clean ? "is-active" : "") + '" data-demo-toggle="clean">',
                   state.clean ? "Checkout enfocado ✓" : "Con banners laterales ✕",
              "  </button>",
              '  <div class="demo-card">',
                   !state.clean ? '<span class="demo-pill is-warn" style="margin-bottom:6px;">📰 Suscríbete al blog · Oferta flash</span>' : "",
              '    <div class="demo-row" style="justify-content:space-between;"><span>Total a pagar:</span><strong>S/ 85.00</strong></div>',
              '    <div class="demo-status">' + (state.clean ? "Cero ruido: decisión clara y rápida." : "Elementos ajenos compiten con el pago.") + "</div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-5", pin: 5 }
    },
    {
      id: "nielsen-9",
      section: "nielsen",
      subgroup: "",
      num: "#2.9",
      author: "Jakob Nielsen",
      badge: "Jakob Nielsen · H9",
      title: "Ayudar a reconocer, diagnosticar y recuperarse de errores",
      subtitle: "Mensajes claros con causa y solución concreta",
      summary: "Los mensajes de error deben expresarse en lenguaje natural (sin códigos crípticos), explicar exactamente qué falló y ofrecer una vía directa de solución.",
      realLifeExamples: [
        {
          place: "Tablero de auto con puerta específica",
          detail: "Señala exactamente qué puerta quedó abierta en lugar de encender solo una luz roja genérica."
        },
        {
          place: "Impresora con guía de atasco",
          detail: "Indica «Atasco en bandeja 2: abre la cubierta lateral y retira el papel» en vez de mostrar «ERR-0x4F»."
        },
        {
          place: "Cerradura digital con aviso previo",
          detail: "Advierte «Batería baja, usa llave auxiliar o puerto USB-C» antes de bloquear el acceso."
        }
      ],
      visualExamples: [
        {
          id: "nielsen-9-ex1",
          tag: "Mensajes",
          title: "Error críptico vs. solución accionable",
          caption: "Explicar la causa exacta (18 MB > 10 MB) y dar un botón directo resuelve el problema.",
          initialState: { helpful: true, fixed: false },
          render: function (state) {
            if (state.fixed) {
              return [
                '<div class="demo-col">',
                '  <div class="demo-card"><span class="demo-pill is-ok">✓ tesis_ligera.pdf (6 MB) subida con éxito</span></div>',
                '  <button type="button" class="demo-btn demo-btn--ghost" data-demo-set="fixed:false">Probar error de nuevo</button>',
                "</div>"
              ].join("");
            }
            return [
              '<div class="demo-col">',
              '  <button type="button" class="demo-btn ' + (state.helpful ? "is-active" : "") + '" data-demo-toggle="helpful">',
                   state.helpful ? "Mensaje: Diagnóstico ✓" : "Mensaje: Críptico ✕",
              "  </button>",
              '  <div class="demo-card" style="border-color:#FCA5A5;background:#FEF2F2;">',
                   state.helpful
                     ? '<strong>No se pudo subir «tesis.pdf»</strong><div class="demo-status">Pesa 18 MB (límite: 10 MB).</div><button type="button" class="demo-btn demo-btn--primary" style="margin-top:6px;" data-demo-set="fixed:true">Comprimir y reintentar</button>'
                     : '<strong>Error 422 · Invalid_Payload_Ref</strong><div class="demo-status">Operación abortada.</div>',
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-9-ex2",
          tag: "Contraseña",
          title: "Diagnóstico preciso por regla",
          caption: "Indicar exactamente qué requisito falta evita adivinar por qué falló el registro.",
          initialState: { pwd: "clave" },
          render: function (state) {
            var hasLen = state.pwd.length >= 8;
            var hasNum = /\d/.test(state.pwd);
            return [
              '<div class="demo-col">',
              '  <input type="text" class="demo-input" value="' + esc(state.pwd) + '" placeholder="Prueba una contraseña..." data-demo-input="pwd" aria-label="Contraseña">',
              '  <div class="demo-row">',
              '    <span class="demo-pill ' + (hasLen ? "is-ok" : "is-err") + '">' + (hasLen ? "✓ 8+ caracteres" : "✕ Mín. 8 caracteres") + "</span>",
              '    <span class="demo-pill ' + (hasNum ? "is-ok" : "is-err") + '">' + (hasNum ? "✓ Incluye número" : "✕ Falta 1 número") + "</span>",
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-9-ex3",
          tag: "Recuperación",
          title: "Fallo de red con «Reintentar» seguro",
          caption: "Conservar los datos escritos y ofrecer reintento inmediato evita perder el formulario.",
          initialState: { failed: true },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <div class="demo-card">',
                   state.failed
                     ? '<span class="demo-pill is-err">Sin conexión · Tus datos siguen guardados</span><div class="demo-row" style="margin-top:6px;"><button type="button" class="demo-btn demo-btn--primary" data-demo-set="failed:false">↻ Reintentar envío</button></div>'
                     : '<span class="demo-pill is-ok">✓ Envío completado tras reconexión</span><div class="demo-row" style="margin-top:6px;"><button type="button" class="demo-btn demo-btn--ghost" data-demo-set="failed:true">Simular caída de red</button></div>',
              "  </div>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-5", pin: 7 }
    },
    {
      id: "nielsen-10",
      section: "nielsen",
      subgroup: "",
      num: "#2.10",
      author: "Jakob Nielsen",
      badge: "Jakob Nielsen · H10",
      title: "Ayuda y documentación",
      subtitle: "Información contextual breve, buscable y orientada a la tarea",
      summary: "Cuando el usuario necesita orientación, la ayuda debe estar disponible en el punto exacto de duda, ser fácil de buscar y presentar pasos concretos.",
      realLifeExamples: [
        {
          place: "Diagrama numerado en muebles armables",
          detail: "Ilustraciones paso a paso muestran exactamente qué pieza encaja en cada etapa sin leer largos manuales."
        },
        {
          place: "Etiqueta gráfica de lavado en ropa",
          detail: "Símbolos breves cosidos en la prenda indican temperatura y cuidado justo al momento de usarla."
        },
        {
          place: "Instrucciones de 3 pasos junto al extintor",
          detail: "Pasos cortos e ilustrados visibles en el lugar preciso donde ocurre la emergencia."
        }
      ],
      visualExamples: [
        {
          id: "nielsen-10-ex1",
          tag: "Contextual",
          title: "Ayuda visual «?» en campo CVV",
          caption: "Un botón de ayuda junto al campo muestra dónde ubicar los 3 dígitos sin salir del pago.",
          initialState: { open: true },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <span style="font-weight:700;">CVV: [ • • • ]</span>',
              '    <button type="button" class="demo-btn ' + (state.open ? "is-active" : "") + '" data-demo-toggle="open">' + (state.open ? "Ocultar ayuda ?" : "Ver ayuda ?") + "</button>",
              "  </div>",
                   state.open
                     ? '<svg class="demo-svg" viewBox="0 0 260 66" width="100%" role="img" aria-label="Ubicación de CVV"><rect width="260" height="66" rx="8" fill="#EFF6FF"/><rect x="14" y="12" width="70" height="42" rx="5" fill="#FFFFFF" stroke="#64748B"/><rect x="14" y="20" width="70" height="8" fill="#334155"/><rect x="52" y="34" width="24" height="10" fill="#FEF08A"/><text x="64" y="42" text-anchor="middle" font-size="8" font-weight="700" fill="#0F172A">123</text><text x="96" y="30" font-size="9.5" font-weight="700" fill="#1E40AF">¿Dónde está el CVV?</text><text x="96" y="44" font-size="8.5" fill="#334155">Son los 3 dígitos al reverso.</text></svg>'
                     : '<div class="demo-status">Toca «?» para ver la guía contextual.</div>',
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-10-ex2",
          tag: "Buscable",
          title: "Centro de ayuda en 3 pasos cortos",
          caption: "Filtrar guías breves por tarea permite resolver dudas concretas en segundos.",
          initialState: { topic: "reembolso" },
          render: function (state) {
            var q = state.topic.toLowerCase();
            var guide = q.indexOf("reemb") >= 0
              ? ["1. Abre Mis Compras", "2. Elige «Solicitar devolución»", "3. Confirma cuenta destino"]
              : ["1. Entra a Perfil → Logros", "2. Pulsa «Exportar PDF»", "3. Verifica nombre y descarga"];
            return [
              '<div class="demo-col">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn ' + (q.indexOf("reemb") < 0 ? "is-active" : "") + '" data-demo-set="topic:certificado">Certificado</button>',
              '    <button type="button" class="demo-btn ' + (q.indexOf("reemb") >= 0 ? "is-active" : "") + '" data-demo-set="topic:reembolso">Reembolso</button>',
              "  </div>",
              '  <input type="text" class="demo-input" value="' + esc(state.topic) + '" placeholder="Buscar ayuda..." data-demo-input="topic" aria-label="Buscar guía">',
              '  <div class="demo-card" style="font-size:11px;">' + guide.join("<br>") + "</div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "nielsen-10-ex3",
          tag: "Microayuda",
          title: "Definición breve sin abandonar la tarea",
          caption: "Explicar términos financieros en línea evita buscar en otra pestaña y perder el avance.",
          initialState: { term: "tcea" },
          render: function (state) {
            var desc = state.term === "cci"
              ? "CCI: Código de 20 dígitos para transferir entre bancos distintos."
              : "TCEA: Costo anual total del crédito incluyendo intereses y comisiones.";
            return [
              '<div class="demo-col">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn ' + (state.term === "cci" ? "is-active" : "") + '" data-demo-set="term:cci">¿Qué es CCI?</button>',
              '    <button type="button" class="demo-btn ' + (state.term === "tcea" ? "is-active" : "") + '" data-demo-set="term:tcea">¿Qué es TCEA?</button>',
              "  </div>",
              '  <div class="demo-card"><div class="demo-status">' + desc + "</div></div>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-4", pin: 6 }
    }
  ];

  window.HCIApp.registerBlock(meta, principles);
})();
