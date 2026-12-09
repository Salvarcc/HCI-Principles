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
    id: "norman",
    viewId: "view-norman",
    title: "1 · Principios de Diseño de Interacción (Don Norman)",
    subtitle: "Cómo percibe, interpreta y manipula el usuario cada control físico o digital en pantalla.",
    pillCount: "6 principios oficiales",
    callout: "",
    subgroups: []
  };

  var principles = [
    {
      id: "norman-1",
      section: "norman",
      subgroup: "",
      num: "#1.1",
      author: "Don Norman",
      badge: "Don Norman · Interacción",
      title: "Affordance",
      subtitle: "Posibilidad de acción percibida",
      summary: "Relación entre las propiedades físicas o visuales de un elemento y las capacidades de la persona que revela qué acciones permite sin instrucciones previas.",
      realLifeExamples: [
        {
          place: "Manija vs. placa de puerta",
          detail: "Una palanca horizontal invita a bajarla o jalar; una placa metálica plana comunica empujar sin intentar girar."
        },
        {
          place: "Asa de una taza",
          detail: "Su arco abierto y tamaño se adaptan a los dedos, comunicando de inmediato agarre y levantamiento."
        },
        {
          place: "Interruptor basculante de luz",
          detail: "Su inclinación física y borde sobresaliente sugieren presionarlo en un extremo para encender o apagar."
        }
      ],
      visualExamples: [
        {
          id: "norman-1-ex1",
          tag: "UI Botón",
          title: "Botón plano vs. relieve táctil",
          caption: "El volumen, contraste y elevación comunican de inmediato que el control es pulsable.",
          initialState: { elevated: true, clicks: 0 },
          render: function (state) {
            var btnStyle = state.elevated
              ? "background:#2563EB;color:#FFFFFF;border:1px solid #1D4ED8;box-shadow:0 4px 0 #1E40AF;border-radius:10px;font-weight:700;"
              : "background:#F1F5F9;color:#475569;border:1px solid transparent;box-shadow:none;border-radius:4px;font-weight:500;";
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <button type="button" class="demo-btn ' + (state.elevated ? "is-active" : "") + '" data-demo-toggle="elevated">',
                     state.elevated ? "Relieve: Claro" : "Relieve: Plano",
              "    </button>",
              '    <span class="demo-pill ' + (state.elevated ? "is-ok" : "is-warn") + '">',
                     state.elevated ? "Parece pulsable" : "Parece etiqueta",
              "    </span>",
              "  </div>",
              '  <div class="demo-card" style="text-align:center;">',
              '    <button type="button" class="demo-btn" style="' + btnStyle + 'padding:8px 16px;" data-demo-inc="clicks">',
                     state.elevated ? "Confirmar pedido" : "Confirmar pedido",
              "    </button>",
              '    <div class="demo-status">Pulsaciones registradas: <strong>' + state.clicks + "</strong></div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "norman-1-ex2",
          tag: "Deslizador",
          title: "Slider táctil vs. texto estático",
          caption: "Una pista horizontal con perilla circular sugiere deslizar para ajustar el ritmo de reproducción.",
          initialState: { showTrack: true, speed: 12 },
          render: function (state) {
            var rate = (state.speed / 10).toFixed(1);
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <button type="button" class="demo-btn ' + (state.showTrack ? "is-active" : "") + '" data-demo-toggle="showTrack">',
                     state.showTrack ? "Pista visible: ON" : "Solo número: OFF",
              "    </button>",
              '    <span class="demo-pill is-ok">' + rate + "x</span>",
              "  </div>",
              '  <div class="demo-card">',
                   state.showTrack
                     ? '<label style="display:block;font-size:11px;font-weight:700;margin-bottom:4px;">Desliza para ajustar velocidad</label><input type="range" class="demo-range" min="5" max="20" step="1" value="' + state.speed + '" data-demo-range="speed" aria-label="Velocidad de audio">'
                     : '<div class="demo-row" style="justify-content:space-between;"><span>Velocidad: <strong>' + rate + 'x</strong></span><button type="button" class="demo-btn demo-btn--ghost" data-demo-inc="speed" data-max="20">+</button></div>',
              '    <div class="demo-status">' + (state.showTrack ? "Pista y perilla invitan a arrastrar." : "Sin pista visual, cuesta descubrir el ajuste.") + "</div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "norman-1-ex3",
          tag: "SVG Tarjeta",
          title: "Ranura y agarre en tarjeta móvil",
          caption: "Las texturas de agarre y la sombra proyectada sugieren desplazamiento vertical.",
          initialState: { grip: true, slot: 1 },
          render: function (state) {
            var y = state.slot === 1 ? 18 : state.slot === 2 ? 42 : 66;
            return [
              '<div class="demo-col">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn ' + (state.grip ? "is-active" : "") + '" data-demo-toggle="grip">',
                     state.grip ? "Agarre: Visible" : "Agarre: Oculto",
              "    </button>",
              '    <button type="button" class="demo-btn demo-btn--primary" data-demo-cycle="slot:1,2,3" data-demo-num="true">Mover fila ↓</button>',
              "  </div>",
              '  <svg class="demo-svg" viewBox="0 0 260 98" width="100%" role="img" aria-label="Tarjeta con textura de agarre">',
              "    <defs>",
              '      <filter id="norman-1-ex3-shadow" x="-10%" y="-10%" width="120%" height="130%">',
              '        <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#0F172A" flood-opacity="0.18"/>',
              "      </filter>",
              "    </defs>",
              '    <rect width="260" height="98" rx="8" fill="#F8FAFC"/>',
              '    <rect x="14" y="16" width="232" height="20" rx="5" fill="#E2E8F0" opacity="0.5"/>',
              '    <rect x="14" y="40" width="232" height="20" rx="5" fill="#E2E8F0" opacity="0.5"/>',
              '    <rect x="14" y="64" width="232" height="20" rx="5" fill="#E2E8F0" opacity="0.5"/>',
              '    <g filter="' + (state.grip ? "url(#norman-1-ex3-shadow)" : "none") + '">',
              '      <rect x="14" y="' + y + '" width="232" height="22" rx="6" fill="#FFFFFF" stroke="' + (state.grip ? "#2563EB" : "#CBD5E1") + '" stroke-width="1.5"/>',
                     state.grip
                       ? '<line x1="24" y1="' + (y + 8) + '" x2="36" y2="' + (y + 8) + '" stroke="#2563EB" stroke-width="1.8"/><line x1="24" y1="' + (y + 13) + '" x2="36" y2="' + (y + 13) + '" stroke="#2563EB" stroke-width="1.8"/>'
                       : "",
              '      <text x="' + (state.grip ? 46 : 24) + '" y="' + (y + 15) + '" font-size="10" font-weight="700" fill="#0F172A">Lección activa · Posición ' + state.slot + "</text>",
              "    </g>",
              "  </svg>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-1", pin: 1 }
    },
    {
      id: "norman-2",
      section: "norman",
      subgroup: "",
      num: "#1.2",
      author: "Don Norman",
      badge: "Don Norman · Interacción",
      title: "Signifier (Significante)",
      subtitle: "Señal perceptible de dónde y cómo actuar",
      summary: "Indicador visual, textual o sonoro que comunica explícitamente dónde aplicar una acción y qué ocurrirá, haciendo descubrible la affordance.",
      realLifeExamples: [
        {
          place: "Cartel «EMPUJAR» en puerta de vidrio",
          detail: "Como el cristal liso no revela hacia qué lado gira, el letrero actúa como señal indispensable."
        },
        {
          place: "Muesca «Abrir aquí» en un empaque",
          detail: "Una línea punteada y una flecha indican el punto exacto donde rasgar el envase sin esfuerzo."
        },
        {
          place: "Franja amarilla en andén de metro",
          detail: "La marca podotáctil y el color brillante señalan visualmente y al tacto dónde detenerse."
        }
      ],
      visualExamples: [
        {
          id: "norman-2-ex1",
          tag: "Reordenar",
          title: "Manijas ⋮⋮ y etiqueta guía",
          caption: "Los puntos de agarre y el texto breve indican dónde sujetar para reordenar una lista.",
          initialState: { showSignifiers: true, swapped: false },
          render: function (state) {
            var first = state.swapped ? "Módulo 2: Heurísticas" : "Módulo 1: Fundamentos";
            var second = state.swapped ? "Módulo 1: Fundamentos" : "Módulo 2: Heurísticas";
            var grip = state.showSignifiers ? '<span style="color:#2563EB;font-weight:800;">⋮⋮</span> ' : "";
            var tag = state.showSignifiers ? '<span class="demo-pill is-ok">Arrastrar</span>' : "";
            return [
              '<div class="demo-col">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn ' + (state.showSignifiers ? "is-active" : "") + '" data-demo-toggle="showSignifiers">',
                     state.showSignifiers ? "Señales: Visibles" : "Señales: Ocultas",
              "    </button>",
              '    <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="swapped">Intercambiar ⇅</button>',
              "  </div>",
              '  <div class="demo-card">',
              '    <div class="demo-row" style="justify-content:space-between;margin-bottom:6px;"><span>' + grip + "<strong>" + first + "</strong></span>" + tag + "</div>",
              '    <div class="demo-row" style="justify-content:space-between;"><span>' + grip + second + "</span></div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "norman-2-ex2",
          tag: "Input",
          title: "Campo etiquetado vs. línea muda",
          caption: "Una etiqueta clara, placeholder y borde de foco señalan dónde escribir exactamente.",
          initialState: { clearHint: true, coupon: "" },
          render: function (state) {
            var val = esc(state.coupon);
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <button type="button" class="demo-btn ' + (state.clearHint ? "is-active" : "") + '" data-demo-toggle="clearHint">',
                     state.clearHint ? "Significante: Claro" : "Significante: Débil",
              "    </button>",
              '    <span class="demo-pill ' + (val ? "is-ok" : "") + '">' + (val ? "Cupón: " + val : "Vacío") + "</span>",
              "  </div>",
              '  <div class="demo-card">',
                   state.clearHint
                     ? '<label style="display:block;font-size:11px;font-weight:700;color:#1E3A8A;margin-bottom:4px;">Código promocional (ej. UX20)</label>'
                     : "",
              '    <input type="text" class="demo-input" value="' + val + '" placeholder="' + (state.clearHint ? "Ingresa tu cupón aquí..." : "...") + '" style="' + (state.clearHint ? "border-color:#2563EB;" : "border:none;border-bottom:1px solid #CBD5E1;border-radius:0;") + '" data-demo-input="coupon" aria-label="Código promocional">',
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "norman-2-ex3",
          tag: "Enlace",
          title: "Texto plano vs. señal accionable",
          caption: "Combinar color, subrayado e ícono de dirección evita que un enlace pase desapercibido.",
          initialState: { styleMode: "full", opens: 0 },
          render: function (state) {
            var label = state.styleMode === "plain"
              ? '<span style="color:#334155;">Ver paradero cercano</span>'
              : state.styleMode === "color"
              ? '<span style="color:#2563EB;font-weight:600;">Ver paradero cercano</span>'
              : '<span style="color:#2563EB;font-weight:700;text-decoration:underline;">📍 Ver paradero cercano →</span>';
            return [
              '<div class="demo-col">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn is-active" data-demo-cycle="styleMode:plain,color,full">Estilo: ' + state.styleMode + "</button>",
              '    <span class="demo-pill">Clics: ' + state.opens + "</span>",
              "  </div>",
              '  <div class="demo-card" style="text-align:center;">',
              '    <button type="button" class="demo-btn demo-btn--ghost" data-demo-inc="opens">' + label + "</button>",
              '    <div class="demo-status">' + (state.styleMode === "full" ? "Ícono + color + subrayado + flecha = señal inequívoca." : state.styleMode === "color" ? "Solo color puede fallar para daltonismo." : "Sin señal visual, parece texto informativo.") + "</div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-1", pin: 3 }
    },
    {
      id: "norman-3",
      section: "norman",
      subgroup: "",
      num: "#1.3",
      author: "Don Norman",
      badge: "Don Norman · Interacción",
      title: "Feedback (Retroalimentación)",
      subtitle: "Respuesta inmediata sobre el resultado de la acción",
      summary: "Información continua, inmediata y comprensible que el sistema devuelve tras cada acción para confirmar progreso, éxito o falla.",
      realLifeExamples: [
        {
          place: "Botón de ascensor iluminado",
          detail: "Al tocarlo, el aro LED se enciende y emite un clic, confirmando que registró la llamada sin repetir toques."
        },
        {
          place: "Tostadora con palanca mecánica",
          detail: "La palanca permanece fija mientras calienta y salta con un sonido claro al terminar el ciclo."
        },
        {
          place: "Llave de auto con destello de luces",
          detail: "Al presionar el cierre a distancia, las luces parpadean y suena un pitido breve de confirmación."
        }
      ],
      visualExamples: [
        {
          id: "norman-3-ex1",
          tag: "Estados",
          title: "Secuencia de pago en 3 fases",
          caption: "Mostrar estado en curso y confirmación final evita clics duplicados e incertidumbre.",
          initialState: { phase: "idle" },
          render: function (state) {
            var isIdle = state.phase === "idle";
            var isLoad = state.phase === "loading";
            var isDone = state.phase === "done";
            return [
              '<div class="demo-col">',
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn demo-btn--primary" data-demo-cycle="phase:idle,loading,done">Siguiente fase →</button>',
              '    <button type="button" class="demo-btn ' + (isIdle ? "is-active" : "") + '" data-demo-set="phase:idle">1</button>',
              '    <button type="button" class="demo-btn ' + (isLoad ? "is-active" : "") + '" data-demo-set="phase:loading">2</button>',
              '    <button type="button" class="demo-btn ' + (isDone ? "is-active" : "") + '" data-demo-set="phase:done">3</button>',
              "  </div>",
              '  <svg class="demo-svg" viewBox="0 0 260 88" width="100%" role="img" aria-label="Secuencia de feedback en tres pasos">',
              '    <rect width="260" height="88" rx="8" fill="#F8FAFC"/>',
              '    <rect x="10" y="12" width="74" height="64" rx="6" fill="' + (isIdle ? "#DBEAFE" : "#FFFFFF") + '" stroke="' + (isIdle ? "#2563EB" : "#CBD5E1") + '"/>',
              '    <text x="47" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1E293B">1. Enviar</text>',
              '    <rect x="20" y="44" width="54" height="20" rx="4" fill="#2563EB"/>',
              '    <text x="47" y="57" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFFFFF">Pagar</text>',
              '    <rect x="93" y="12" width="74" height="64" rx="6" fill="' + (isLoad ? "#FEF3C7" : "#FFFFFF") + '" stroke="' + (isLoad ? "#D97706" : "#CBD5E1") + '"/>',
              '    <text x="130" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#92400E">2. En curso</text>',
              '    <circle cx="130" cy="54" r="9" fill="none" stroke="#D97706" stroke-width="2.5" stroke-dasharray="28 12"/>',
              '    <rect x="176" y="12" width="74" height="64" rx="6" fill="' + (isDone ? "#DCFCE7" : "#FFFFFF") + '" stroke="' + (isDone ? "#16A34A" : "#CBD5E1") + '"/>',
              '    <text x="213" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#166534">3. Listo</text>',
              '    <circle cx="213" cy="54" r="10" fill="#16A34A"/>',
              '    <text x="213" y="58" text-anchor="middle" font-size="11" font-weight="700" fill="#FFFFFF">✓</text>',
              "  </svg>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "norman-3-ex2",
          tag: "E-commerce",
          title: "Botón y contador de carrito vivo",
          caption: "Al añadir un producto, el botón y la insignia responden en el acto.",
          initialState: { items: 0 },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <span style="font-weight:700;">Mochila Urbana · S/ 129</span>',
              '    <span class="demo-pill ' + (state.items > 0 ? "is-ok" : "") + '">🛒 ' + state.items + "</span>",
              "  </div>",
              '  <div class="demo-card">',
              '    <div class="demo-row">',
              '      <button type="button" class="demo-btn demo-btn--primary" data-demo-inc="items">',
                       state.items === 0 ? "+ Agregar al carrito" : "✓ Agregado (" + state.items + ") · +1",
              "      </button>",
                     state.items > 0
                       ? '<button type="button" class="demo-btn demo-btn--ghost" data-demo-set="items:0" data-demo-num="true">Vaciar</button>'
                       : "",
              "    </div>",
              '    <div class="demo-status">' + (state.items > 0 ? "Confirmación visual inmediata en botón e ícono." : "Toca para probar la respuesta del botón.") + "</div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "norman-3-ex3",
          tag: "Editor",
          title: "Indicador reactivo de guardado",
          caption: "Editar un texto cambia el estado a pendiente y guardar confirma la persistencia.",
          initialState: { note: "Entrega el viernes", lastSaved: "Entrega el jueves" },
          onAction: function (action, payload, state) {
            if (action === "save") {
              state.lastSaved = state.note;
            }
            return state;
          },
          render: function (state) {
            var dirty = state.note !== state.lastSaved;
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <span class="demo-pill ' + (dirty ? "is-warn" : "is-ok") + '">',
                     dirty ? "● Cambios sin guardar" : "✓ Guardado",
              "    </span>",
              '    <button type="button" class="demo-btn ' + (dirty ? "demo-btn--primary" : "demo-btn--ghost") + '" data-demo-act="save">Guardar</button>',
              "  </div>",
              '  <input type="text" class="demo-input" value="' + esc(state.note) + '" data-demo-input="note" aria-label="Nota rápida">',
              '  <div class="demo-status">Último respaldo: "' + esc(state.lastSaved) + '"</div>',
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-2", pin: 2 }
    },
    {
      id: "norman-4",
      section: "norman",
      subgroup: "",
      num: "#1.4",
      author: "Don Norman",
      badge: "Don Norman · Interacción",
      title: "Constraints (Restricciones: Física, Lógica, Cultural)",
      subtitle: "Límites que reducen errores posibles",
      summary: "Limitaciones intencionales que restringen acciones inválidas antes de que ocurran mediante barreras físicas (formato), lógicas (reglas/estado) y culturales (convenciones).",
      realLifeExamples: [
        {
          place: "Física · Enchufe polarizado o ranura SIM",
          detail: "Su forma asimétrica impide físicamente insertarlo en una orientación incorrecta."
        },
        {
          place: "Lógica · Microondas con puerta abierta",
          detail: "Una regla de seguridad bloquea el botón de inicio hasta detectar que la puerta está cerrada."
        },
        {
          place: "Cultural · Semáforo rojo / verde",
          detail: "La convención compartida asocia rojo con detenerse o riesgo y verde con avanzar o confirmar."
        }
      ],
      visualExamples: [
        {
          id: "norman-4-ex1",
          tag: "Física",
          title: "Teclado CVV limitado a 3 dígitos",
          caption: "La restricción física de formato admite solo números y bloquea exceder 3 caracteres.",
          initialState: { cvv: "48", blockedLetter: false },
          onAction: function (action, payload, state) {
            if (action === "digit") {
              state.blockedLetter = false;
              if (state.cvv.length < 3) state.cvv += payload;
            } else if (action === "letter") {
              state.blockedLetter = true;
            } else if (action === "back") {
              state.blockedLetter = false;
              state.cvv = state.cvv.slice(0, -1);
            }
            return state;
          },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <span class="demo-pill">CVV: <strong>' + esc(state.cvv || "___") + "</strong> (" + state.cvv.length + "/3)</span>",
              '    <span class="demo-pill ' + (state.blockedLetter ? "is-err" : "is-ok") + '">',
                     state.blockedLetter ? "Letras bloqueadas" : "Solo 3 dígitos",
              "    </span>",
              "  </div>",
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn" data-demo-act="digit:2">2</button>',
              '    <button type="button" class="demo-btn" data-demo-act="digit:7">7</button>',
              '    <button type="button" class="demo-btn" data-demo-act="digit:9">9</button>',
              '    <button type="button" class="demo-btn demo-btn--ghost" data-demo-act="letter:A">A (inválido)</button>',
              '    <button type="button" class="demo-btn demo-btn--ghost" data-demo-act="back">⌫</button>',
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "norman-4-ex2",
          tag: "Lógica",
          title: "Calendario que bloquea fechas previas",
          caption: "Elegir la fecha de entrada deshabilita automáticamente días anteriores para la salida.",
          initialState: { checkin: 14, checkout: 16 },
          onAction: function (action, payload, state) {
            if (action === "toggleIn") {
              state.checkin = state.checkin === 14 ? 15 : 14;
              if (state.checkout <= state.checkin) state.checkout = state.checkin + 1;
            } else if (action === "out") {
              var day = Number(payload);
              if (day > state.checkin) state.checkout = day;
            }
            return state;
          },
          render: function (state) {
            var outDays = [14, 15, 16, 17].map(function (d) {
              var disabled = d <= state.checkin;
              var active = d === state.checkout;
              return '<button type="button" class="demo-btn ' + (active ? "is-active" : "") + '" ' + (disabled ? "disabled style=\"opacity:0.4;text-decoration:line-through;cursor:not-allowed;\"" : "") + ' data-demo-act="out:' + d + '">' + d + "</button>";
            }).join("");
            return [
              '<div class="demo-col">',
              '  <div class="demo-row">',
              '    <span style="font-size:11px;font-weight:700;">Entrada:</span>',
              '    <button type="button" class="demo-btn is-active" data-demo-act="toggleIn">' + state.checkin + " de mayo (cambiar)</button>",
              "  </div>",
              '  <div class="demo-row">',
              '    <span style="font-size:11px;font-weight:700;">Salida:</span>' + outDays,
              "  </div>",
              '  <div class="demo-status">Estancia válida: del ' + state.checkin + " al " + state.checkout + " de mayo.</div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "norman-4-ex3",
          tag: "Cultural",
          title: "Convenciones de color en acciones",
          caption: "Respetar rojo para acciones destructivas y verde/azul para confirmar evita clics accidentales.",
          initialState: { inverted: false, lastChoice: "Ninguna" },
          render: function (state) {
            var delCls = state.inverted ? "demo-btn--primary" : "demo-btn--danger";
            var okCls = state.inverted ? "demo-btn--danger" : "demo-btn--primary";
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <button type="button" class="demo-btn ' + (state.inverted ? "is-active" : "") + '" data-demo-toggle="inverted">',
                     state.inverted ? "Modo: Invertido ✕" : "Modo: Estándar ✓",
              "    </button>",
              '    <span class="demo-pill ' + (state.inverted ? "is-err" : "is-ok") + '">' + (state.inverted ? "Confuso" : "Intuitivo") + "</span>",
              "  </div>",
              '  <div class="demo-card">',
              '    <div class="demo-row">',
              '      <button type="button" class="demo-btn ' + delCls + '" data-demo-set="lastChoice:Eliminar">✕ Eliminar</button>',
              '      <button type="button" class="demo-btn ' + okCls + '" data-demo-set="lastChoice:Confirmar">✓ Confirmar</button>',
              "    </div>",
              '    <div class="demo-status">Última acción: <strong>' + esc(state.lastChoice) + "</strong></div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-1", pin: 2 }
    },
    {
      id: "norman-5",
      section: "norman",
      subgroup: "",
      num: "#1.5",
      author: "Don Norman",
      badge: "Don Norman · Interacción",
      title: "Mapping (Mapeo)",
      subtitle: "Correspondencia espacial o lógica entre control y efecto",
      summary: "Relación natural entre la disposición espacial o dirección de los controles y los resultados físicos o digitales que producen.",
      realLifeExamples: [
        {
          place: "Hornillas de cocina 2×2 y sus perillas",
          detail: "Cuando las perillas replican la matriz de los cuatro quemadores, se acierta sin leer etiquetas."
        },
        {
          place: "Volante del automóvil",
          detail: "Girarlo hacia la derecha orienta las ruedas y el vehículo hacia la derecha de forma directa."
        },
        {
          place: "Interruptores de luces en pasillo",
          detail: "Ordenar los tres interruptores de izquierda a derecha igual que las lámparas del techo."
        }
      ],
      visualExamples: [
        {
          id: "norman-5-ex1",
          tag: "SVG Cocina",
          title: "Controles 2×2 vs. fila ambigua",
          caption: "Alinear los controles en la misma geometría 2×2 que los quemadores elimina errores.",
          initialState: { layout: "aligned", active: "FL" },
          render: function (state) {
            var isAligned = state.layout === "aligned";
            var c = function (id) { return state.active === id ? "#EA580C" : "#CBD5E1"; };
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <button type="button" class="demo-btn is-active" data-demo-cycle="layout:aligned,linear">',
                     isAligned ? "Disposición: 2×2 natural" : "Disposición: 4 en línea",
              "    </button>",
              '    <span class="demo-pill is-ok">Activa: ' + state.active + "</span>",
              "  </div>",
              '  <svg class="demo-svg" viewBox="0 0 260 88" width="100%" role="img" aria-label="Mapeo de hornillas">',
              '    <rect width="260" height="88" rx="8" fill="#F8FAFC"/>',
              '    <rect x="14" y="10" width="96" height="68" rx="6" fill="#FFFFFF" stroke="#CBD5E1"/>',
              '    <circle cx="42" cy="28" r="10" fill="' + c("BL") + '"/><circle cx="82" cy="28" r="10" fill="' + c("BR") + '"/>',
              '    <circle cx="42" cy="58" r="10" fill="' + c("FL") + '"/><circle cx="82" cy="58" r="10" fill="' + c("FR") + '"/>',
              '    <text x="184" y="22" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">' + (isAligned ? "Perillas 2×2 (inmediato)" : "4 en fila (¿cuál es cuál?)") + "</text>",
              "  </svg>",
              '  <div class="demo-row" style="justify-content:center;">',
              '    <button type="button" class="demo-btn ' + (state.active === "BL" ? "is-active" : "") + '" data-demo-set="active:BL">Atrás Izq</button>',
              '    <button type="button" class="demo-btn ' + (state.active === "BR" ? "is-active" : "") + '" data-demo-set="active:BR">Atrás Der</button>',
              '    <button type="button" class="demo-btn ' + (state.active === "FL" ? "is-active" : "") + '" data-demo-set="active:FL">Frente Izq</button>',
              '    <button type="button" class="demo-btn ' + (state.active === "FR" ? "is-active" : "") + '" data-demo-set="active:FR">Frente Der</button>',
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "norman-5-ex2",
          tag: "Cine SVG",
          title: "Mapa espacial de butacas",
          caption: "Ver la pantalla arriba y las filas abajo permite elegir asiento por posición natural.",
          initialState: { seat: "B2" },
          render: function (state) {
            var seats = [
              { id: "A1", x: 52, y: 34 },
              { id: "A2", x: 96, y: 34 },
              { id: "A3", x: 164, y: 34 },
              { id: "B1", x: 52, y: 60 },
              { id: "B2", x: 96, y: 60 },
              { id: "B3", x: 164, y: 60 }
            ];
            var rects = seats.map(function (s) {
              var on = state.seat === s.id;
              return '<rect x="' + s.x + '" y="' + s.y + '" width="32" height="18" rx="4" fill="' + (on ? "#2563EB" : "#E2E8F0") + '"/><text x="' + (s.x + 16) + '" y="' + (s.y + 12) + '" text-anchor="middle" font-size="8.5" font-weight="700" fill="' + (on ? "#FFFFFF" : "#334155") + '">' + s.id + "</text>";
            }).join("");
            return [
              '<div class="demo-col">',
              '  <svg class="demo-svg" viewBox="0 0 260 88" width="100%" role="img" aria-label="Mapa de asientos frente a pantalla">',
              '    <rect width="260" height="88" rx="8" fill="#F8FAFC"/>',
              '    <path d="M40 20 Q130 8 220 20" fill="none" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>',
              '    <text x="130" y="27" text-anchor="middle" font-size="8" font-weight="700" fill="#1D4ED8">PANTALLA</text>',
                   rects,
              "  </svg>",
              '  <div class="demo-row" style="justify-content:center;">',
              '    <button type="button" class="demo-btn ' + (state.seat === "A1" ? "is-active" : "") + '" data-demo-set="seat:A1">A1</button>',
              '    <button type="button" class="demo-btn ' + (state.seat === "A3" ? "is-active" : "") + '" data-demo-set="seat:A3">A3</button>',
              '    <button type="button" class="demo-btn ' + (state.seat === "B2" ? "is-active" : "") + '" data-demo-set="seat:B2">B2</button>',
              '    <button type="button" class="demo-btn ' + (state.seat === "B3" ? "is-active" : "") + '" data-demo-set="seat:B3">B3</button>',
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "norman-5-ex3",
          tag: "Dirección",
          title: "Progreso horizontal y volumen",
          caption: "Deslizar a la derecha avanza el tiempo y aumentar el deslizador eleva el volumen.",
          initialState: { sec: 40, vol: 70 },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <div class="demo-card">',
              '    <div class="demo-row" style="justify-content:space-between;">',
              '      <span>Tiempo: <strong>0:' + (state.sec < 10 ? "0" + state.sec : state.sec) + "</strong></span>",
              '      <div class="demo-row">',
              '        <button type="button" class="demo-btn" data-demo-dec="sec" data-min="0">← -10s</button>',
              '        <button type="button" class="demo-btn demo-btn--primary" data-demo-inc="sec" data-max="90">+10s →</button>',
              "      </div>",
              "    </div>",
              '    <div style="height:6px;background:#E2E8F0;border-radius:99px;margin:8px 0;overflow:hidden;"><div style="height:100%;width:' + Math.round((state.sec / 90) * 100) + '%;background:#2563EB;"></div></div>',
              '    <div class="demo-row" style="justify-content:space-between;">',
              '      <span style="font-size:11px;">🔊 Volumen: ' + state.vol + "%</span>",
              '      <input type="range" class="demo-range" min="0" max="100" value="' + state.vol + '" data-demo-range="vol" aria-label="Volumen" style="max-width:120px;">',
              "    </div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-3", pin: 7 }
    },
    {
      id: "norman-6",
      section: "norman",
      subgroup: "",
      num: "#1.6",
      author: "Don Norman",
      badge: "Don Norman · Interacción",
      title: "Modelo Conceptual",
      subtitle: "Representación mental de cómo funciona el sistema",
      summary: "Imagen mental simplificada que forma la persona sobre la estructura, reglas y estados de un producto a partir de sus metáforas y respuestas.",
      realLifeExamples: [
        {
          place: "Termostato doméstico",
          detail: "Muchos usuarios creen que subirlo al máximo calienta más rápido, cuando en realidad solo fija la temperatura meta."
        },
        {
          place: "Carpetas y papelera de escritorio",
          detail: "Trasladar el archivador y cesto físicos permite anticipar que lo eliminado aún puede recuperarse."
        },
        {
          place: "Alcancía separada del monedero",
          detail: "Dividir físicamente el dinero ayuda a entender qué fondos están reservados y cuáles disponibles."
        }
      ],
      visualExamples: [
        {
          id: "norman-6-ex1",
          tag: "Metáfora",
          title: "Billetera: Disponible vs. Bóveda",
          caption: "Separar visualmente dos espacios refuerza la regla de que lo protegido no se gasta por error.",
          initialState: { spend: 300, vault: 500 },
          onAction: function (action, payload, state) {
            if (action === "save" && state.spend >= 50) {
              state.spend -= 50;
              state.vault += 50;
            } else if (action === "free" && state.vault >= 50) {
              state.vault -= 50;
              state.spend += 50;
            }
            return state;
          },
          render: function (state) {
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <div class="demo-card" style="flex:1;">💳 Disponible<br><strong>S/ ' + state.spend + "</strong></div>",
              '    <div class="demo-card" style="flex:1;background:#EFF6FF;">🔒 Bóveda<br><strong>S/ ' + state.vault + "</strong></div>",
              "  </div>",
              '  <div class="demo-row">',
              '    <button type="button" class="demo-btn demo-btn--primary" data-demo-act="save">Guardar S/ 50 →</button>',
              '    <button type="button" class="demo-btn demo-btn--ghost" data-demo-act="free">← Retirar S/ 50</button>',
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "norman-6-ex2",
          tag: "Nube",
          title: "Modelo de Papelera recuperable",
          caption: "Mover un archivo a la papelera mantiene una red de seguridad antes del borrado definitivo.",
          initialState: { stage: "active" },
          render: function (state) {
            var badge = state.stage === "active"
              ? '<span class="demo-pill is-ok">📁 En Mis Archivos</span>'
              : state.stage === "trash"
              ? '<span class="demo-pill is-warn">🗑 En Papelera (recuperable)</span>'
              : '<span class="demo-pill is-err">✕ Eliminado para siempre</span>';
            return [
              '<div class="demo-col">',
              '  <div class="demo-card">',
              '    <div class="demo-row" style="justify-content:space-between;margin-bottom:8px;"><strong>📄 Informe_UX.pdf</strong>' + badge + "</div>",
              '    <div class="demo-row">',
                     state.stage === "active"
                       ? '<button type="button" class="demo-btn demo-btn--danger" data-demo-set="stage:trash">Mover a papelera</button>'
                       : state.stage === "trash"
                       ? '<button type="button" class="demo-btn demo-btn--primary" data-demo-set="stage:active">↺ Restaurar</button><button type="button" class="demo-btn demo-btn--danger" data-demo-set="stage:gone">Vaciar</button>'
                       : '<button type="button" class="demo-btn demo-btn--ghost" data-demo-set="stage:active">Crear copia nueva</button>',
              "    </div>",
              "  </div>",
              "</div>"
            ].join("");
          }
        },
        {
          id: "norman-6-ex3",
          tag: "SVG Modelo",
          title: "Cómo funciona un termostato",
          caption: "Subir la meta no acelera el flujo de calor; solo define en qué punto se detiene.",
          initialState: { target: 22 },
          render: function (state) {
            var barW = Math.round(((state.target - 16) / 14) * 180);
            return [
              '<div class="demo-col">',
              '  <div class="demo-row" style="justify-content:space-between;">',
              '    <span style="font-size:11px;font-weight:700;">Meta: ' + state.target + " °C</span>",
              '    <input type="range" class="demo-range" min="16" max="30" value="' + state.target + '" data-demo-range="target" aria-label="Temperatura meta" style="max-width:130px;">',
              "  </div>",
              '  <svg class="demo-svg" viewBox="0 0 260 66" width="100%" role="img" aria-label="Modelo real de termostato">',
              '    <rect width="260" height="66" rx="8" fill="#F8FAFC"/>',
              '    <text x="14" y="20" font-size="9" font-weight="700" fill="#334155">Potencia de calefacción: constante (100%)</text>',
              '    <rect x="14" y="28" width="232" height="10" rx="5" fill="#E2E8F0"/>',
              '    <rect x="14" y="28" width="' + (40 + barW) + '" height="10" rx="5" fill="#EA580C"/>',
              '    <text x="14" y="54" font-size="8.5" fill="#475569">Se apaga al alcanzar ' + state.target + " °C (no calienta más rápido a 30 °C).</text>",
              "  </svg>",
              "</div>"
            ].join("");
          }
        }
      ],
      screenRef: { scr: "scr-2", pin: 1 }
    }
  ];

  window.HCIApp.registerBlock(meta, principles);
})();
