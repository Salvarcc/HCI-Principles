(function () {
  "use strict";

  var esc = function (v) {
    if (window.HCIApp && typeof window.HCIApp.escapeHtml === "function") {
      return window.HCIApp.escapeHtml(v);
    }
    return String(v == null ? "" : v)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  };

  var meta = {
    id: "humanai",
    viewId: "view-humanai",
    title: "5 · Human-AI Interaction & Emerging Interfaces",
    subtitle: "Dividido en 3 subbloques claros: qué puede hacer la IA, nuevas interfaces (con/sin IA) y cómo el humano conserva el control.",
    pillCount: "16 conceptos · 3 subbloques",
    callout: "<strong>Distinción conceptual clave:</strong> <em>Human-AI Interaction</em> estudia sistemas inteligentes que infieren, recomiendan, predicen, clasifican, generan o detectan (Amershi et al., Microsoft HAX, Heer); <em>Emerging Interfaces</em> estudia nuevas modalidades y entornos (voz, multimodal, espacial/RA, vestible, agéntica) que <strong>pueden funcionar con IA o sin IA</strong>.",
    subgroups: [
      { id: "ai-cap", panelId: "sub-cap", label: "5A · Capacidades de IA (5)" },
      { id: "emerging", panelId: "sub-em", label: "5B · Interfaces Emergentes (5)" },
      { id: "control", panelId: "sub-ctrl", label: "5C · Control Humano-IA (6)" }
    ]
  };

  var principles = [
    /* =====================================================================
     * 5A · CAPACIDADES DE IA (5)
     * ===================================================================== */
    {
      id: "ai-cap-1",
      section: "humanai",
      subgroup: "ai-cap",
      num: "#5.1",
      author: "Capacidades de IA · Amershi et al.",
      badge: "Capacidad IA · 1/5",
      title: "Recomendación",
      subtitle: "Sugerir opciones relevantes según contexto y preferencias",
      summary: "La IA analiza historial, preferencias declaradas y contexto para sugerir contenidos, productos, rutas u horarios útiles, explicando el criterio sin ocultar alternativas manuales.",
      realLifeExamples: [
        { place: "Plataforma de streaming", detail: "Sugiere documentales breves de 30 min por la noche explicando «Porque viste diseño industrial», con opción de ocultar." },
        { place: "Plataforma de cursos", detail: "Recomienda un módulo de repaso antes de una entrega o proyecto según temas por reforzar, manteniendo visible el temario completo." },
        { place: "App de música", detail: "Arma listas diarias según hora y actividad, permitiendo marcar «No es para mí» para ajustar futuras sugerencias." }
      ],
      visualExamples: [
        {
          id: "ai-cap-1-ex1",
          tag: "Cursos UX",
          title: "Sugerencia con motivo y descarte",
          caption: "Explicar por qué aparece una recomendación y dejar descartarla evita cajas negras.",
          initialState: { showWhy: true, dismissed: false, enrolled: false },
          render: function (s) {
            if (s.dismissed) {
              return `
                <div class="demo-card">
                  <div class="demo-row" style="justify-content:space-between;">
                    <span class="demo-pill is-warn">Sugerencia ocultada</span>
                    <button type="button" class="demo-btn demo-btn--ghost" data-demo-toggle="dismissed">↺ Mostrar de nuevo</button>
                  </div>
                  <div class="demo-status">No volverá a mostrarse salvo que cambies tus intereses.</div>
                </div>
              `;
            }
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill is-ok">✦ Sugerido · Curso UX</span>
                  <button type="button" class="demo-btn demo-btn--ghost" data-demo-toggle="showWhy">${s.showWhy ? "Ocultar motivo" : "¿Por qué?"}</button>
                </div>
                <strong style="font-size:0.84rem;">Taller de Heurísticas y SUS</strong>
                ${s.showWhy ? `<div class="demo-status">Motivo: coincide con tu horario libre (18:00) y temas por reforzar.</div>` : ""}
                <div class="demo-row">
                  <button type="button" class="demo-btn ${s.enrolled ? "is-active" : "demo-btn--primary"}" data-demo-toggle="enrolled">${s.enrolled ? "✓ Inscrito" : "Inscribirme"}</button>
                  <button type="button" class="demo-btn demo-btn--danger" data-demo-toggle="dismissed">No relevante</button>
                </div>
              </div>
            `;
          }
        },
        {
          id: "ai-cap-1-ex2",
          tag: "Streaming",
          title: "Orden IA vs. orden manual",
          caption: "Una única sugerencia no debe ocultar criterios alternativos de ordenamiento.",
          initialState: { sort: "ia" },
          render: function (s) {
            var items = {
              ia: ["1. Diseño de Interacción (94% afín)", "2. Microinteracciones (87% afín)"],
              duracion: ["1. Microinteracciones (12 min)", "2. Diseño de Interacción (32 min)"],
              recientes: ["1. Accesibilidad Web (Hoy)", "2. Diseño de Interacción (Ayer)"]
            };
            var labels = { ia: "Recomendado IA", duracion: "Menor duración", recientes: "Más recientes" };
            var list = items[s.sort] || items.ia;
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.sort === "ia" ? "is-warn" : "is-ok"}">${labels[s.sort]}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-cycle="sort:ia,duracion,recientes">Cambiar orden ▾</button>
                </div>
                <div class="demo-col">
                  <div class="demo-status">${list[0]}</div>
                  <div class="demo-status">${list[1]}</div>
                </div>
              </div>
            `;
          }
        },
        {
          id: "ai-cap-1-ex3",
          tag: "Contexto SVG",
          title: "Adaptación al momento del día",
          caption: "El contexto temporal orienta la duración sugerida manteniendo transparencia.",
          initialState: { context: "noche" },
          render: function (s) {
            var cfg = {
              manana: { w1: 95, w2: 145, lbl1: "Resumen 8m", lbl2: "Podcast 15m", note: "Mañana: formatos breves de trayecto" },
              tarde: { w1: 155, w2: 110, lbl1: "Taller 40m", lbl2: "Guía 25m", note: "Tarde: bloques de práctica profunda" },
              noche: { w1: 130, w2: 75, lbl1: "Docu 25m", lbl2: "Repaso 10m", note: "Noche: lectura visual relajada" }
            };
            var c = cfg[s.context] || cfg.noche;
            return `
              <div class="demo-col">
                <div class="demo-row" style="justify-content:space-between;">
                  <label style="font-size:0.74rem;font-weight:700;">Momento:</label>
                  <select class="demo-select" data-demo-select="context" aria-label="Momento del día">
                    <option value="manana" ${s.context === "manana" ? "selected" : ""}>Mañana</option>
                    <option value="tarde" ${s.context === "tarde" ? "selected" : ""}>Tarde</option>
                    <option value="noche" ${s.context === "noche" ? "selected" : ""}>Noche</option>
                  </select>
                </div>
                <svg class="demo-svg" viewBox="0 0 260 72" width="100%" role="img" aria-label="Afinidad por contexto">
                  <rect width="260" height="72" rx="8" fill="#F8FAFC"/>
                  <text x="10" y="20" font-size="10" font-weight="700" fill="#334155">${c.lbl1}</text>
                  <rect x="92" y="10" width="${c.w1}" height="14" rx="7" fill="#EA580C"/>
                  <text x="10" y="44" font-size="10" font-weight="700" fill="#334155">${c.lbl2}</text>
                  <rect x="92" y="34" width="${c.w2}" height="14" rx="7" fill="#2563EB"/>
                  <text x="10" y="63" font-size="9.5" fill="#475569">${c.note}</text>
                </svg>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-5", pin: 8 }
    },

    {
      id: "ai-cap-2",
      section: "humanai",
      subgroup: "ai-cap",
      num: "#5.2",
      author: "Capacidades de IA · Amershi et al.",
      badge: "Capacidad IA · 2/5",
      title: "Clasificación",
      subtitle: "Ordenar correos, imágenes o solicitudes en categorías",
      summary: "Agrupa automáticamente entradas heterogéneas (mensajes, gastos, tickets o fotos) en etiquetas comprensibles, permitiendo siempre al usuario corregir una categoría errónea.",
      realLifeExamples: [
        { place: "Billetera móvil", detail: "Clasifica gastos automáticamente en «Alimentación», «Transporte» y «Estudios» con opción de recategorizar con un toque." },
        { place: "Bandeja de correo", detail: "Separa mensajes en «Principal», «Notificaciones» y «Promociones» con el botón visible «Mover a Principal»." },
        { place: "Galería de fotos", detail: "Agrupa recibos, apuntes de pizarra y retratos en carpetas automáticas que pueden renombrarse o corregirse." }
      ],
      visualExamples: [
        {
          id: "ai-cap-2-ex1",
          tag: "Gastos",
          title: "Etiqueta automática editable",
          caption: "Clasificar ahorra tiempo, pero exige edición directa cuando la IA se equivoca.",
          initialState: { cat: "Ocio" },
          render: function (s) {
            var ok = s.cat === "Alimentación";
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <strong style="font-size:0.82rem;">Café Central · S/ 14.00</strong>
                  <span class="demo-pill ${ok ? "is-ok" : "is-warn"}">${esc(s.cat)}</span>
                </div>
                <div class="demo-row" style="justify-content:space-between;">
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-cycle="cat:Ocio,Alimentación,Estudios">✎ Cambiar categoría</button>
                </div>
                <div class="demo-status">${ok ? "✓ Corregido a Alimentación; tu presupuesto se actualizó." : "IA etiquetó como «Ocio». Toca para corregir."}</div>
              </div>
            `;
          }
        },
        {
          id: "ai-cap-2-ex2",
          tag: "Bandeja",
          title: "Rescatar mensaje mal clasificado",
          caption: "Si un aviso importante cae en Promociones, moverlo debe requerir un clic.",
          initialState: { tab: "promo", rescued: false },
          render: function (s) {
            var inHere = (s.tab === "promo" && !s.rescued) || (s.tab === "principal" && s.rescued);
            return `
              <div class="demo-card">
                <div class="demo-row">
                  <button type="button" class="demo-btn ${s.tab === "principal" ? "is-active" : "demo-btn--ghost"}" data-demo-set="tab:principal">Principal ${s.rescued ? "(1)" : "(0)"}</button>
                  <button type="button" class="demo-btn ${s.tab === "promo" ? "is-active" : "demo-btn--ghost"}" data-demo-set="tab:promo">Promos ${s.rescued ? "(0)" : "(1)"}</button>
                </div>
                ${inHere ? `
                  <div class="demo-status">
                    <strong>Coord. Académica:</strong> Cambio de aula hoy 15:00
                    <div style="margin-top:4px;">
                      <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="rescued">${s.rescued ? "Devolver a Promos" : "Mover a Principal"}</button>
                    </div>
                  </div>
                ` : `<div class="demo-status">Sin mensajes en esta carpeta. Revisa la otra pestaña.</div>`}
              </div>
            `;
          }
        },
        {
          id: "ai-cap-2-ex3",
          tag: "Umbral SVG",
          title: "Confianza de clasificación de tickets",
          caption: "Casos por debajo del umbral pasan a revisión humana en vez de etiquetarse a ciegas.",
          initialState: { threshold: 75 },
          render: function (s) {
            var autoPct = Math.max(20, Math.min(95, 130 - s.threshold));
            var barW = Math.round((autoPct / 100) * 180);
            return `
              <div class="demo-col">
                <div class="demo-row" style="justify-content:space-between;">
                  <span style="font-size:0.74rem;font-weight:700;">Umbral auto: ${s.threshold}%</span>
                  <span class="demo-pill is-ok">${autoPct}% auto</span>
                </div>
                <input type="range" class="demo-range" min="55" max="95" step="5" value="${s.threshold}" data-demo-range="threshold" aria-label="Umbral de confianza">
                <svg class="demo-svg" viewBox="0 0 260 56" width="100%" role="img" aria-label="Tickets automáticos vs revisión manual">
                  <rect width="260" height="56" rx="8" fill="#F8FAFC"/>
                  <rect x="12" y="12" width="236" height="16" rx="8" fill="#FEF3C7"/>
                  <rect x="12" y="12" width="${barW}" height="16" rx="8" fill="#059669"/>
                  <text x="12" y="44" font-size="9.5" font-weight="700" fill="#065F46">Auto: ${autoPct}%</text>
                  <text x="148" y="44" font-size="9.5" font-weight="700" fill="#92400E">Revisión: ${100 - autoPct}%</text>
                </svg>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-2", pin: 8 }
    },

    {
      id: "ai-cap-3",
      section: "humanai",
      subgroup: "ai-cap",
      num: "#5.3",
      author: "Capacidades de IA · Microsoft HAX",
      badge: "Capacidad IA · 3/5",
      title: "Predicción",
      subtitle: "Estimar tiempos, demanda o probabilidad de eventos",
      summary: "Calcula estimaciones probabilísticas (tiempo de llegada, aforo o presupuesto futuro) comunicando que son aproximaciones con margen de variación y no certezas absolutas.",
      realLifeExamples: [
        { place: "App de transporte o mapas", detail: "Estima «Llegada entre 18 y 23 min según tráfico actual» en vez de prometer un minuto exacto garantizado." },
        { place: "Biblioteca o cafetería", detail: "Predice franjas de mayor concurrencia («Mayor ocupación esperada de 12:00 a 14:00») para planificar la visita." },
        { place: "App de finanzas", detail: "Estima el gasto proyectado de fin de mes dentro de un rango probable según consumos previos." }
      ],
      visualExamples: [
        {
          id: "ai-cap-3-ex1",
          tag: "Ruta ETA",
          title: "Rango honesto vs. cifra exacta",
          caption: "Expresar rangos calibra la expectativa frente a variaciones del entorno.",
          initialState: { honest: true },
          render: function (s) {
            return `
              <div class="demo-col">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.honest ? "is-ok" : "is-err"}">${s.honest ? "Con margen" : "Falsa certeza"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="honest">${s.honest ? "Ver sin margen" : "Mostrar rango"}</button>
                </div>
                <svg class="demo-svg" viewBox="0 0 260 72" width="100%" role="img" aria-label="Comparación de predicción con y sin margen">
                  <rect width="260" height="72" rx="8" fill="#F8FAFC"/>
                  <rect x="16" y="16" width="228" height="12" rx="6" fill="#E2E8F0"/>
                  ${s.honest
                    ? `<rect x="78" y="16" width="96" height="12" rx="6" fill="#2563EB"/>
                       <text x="130" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#1D4ED8">Estimado: 17 – 23 min</text>
                       <text x="130" y="60" text-anchor="middle" font-size="9" fill="#475569">Sujeto a tráfico en tiempo real</text>`
                    : `<circle cx="110" cy="22" r="7" fill="#DC2626"/>
                       <text x="130" y="45" text-anchor="middle" font-size="11" font-weight="700" fill="#B91C1C">Llegas en 19 min exactos</text>
                       <text x="130" y="60" text-anchor="middle" font-size="9" fill="#991B1B">Oculta incertidumbre y frustra si cambia</text>`}
                </svg>
              </div>
            `;
          }
        },
        {
          id: "ai-cap-3-ex2",
          tag: "Aforo SVG",
          title: "Demanda estimada por hora",
          caption: "Consultar la curva esperada ayuda a elegir horarios menos congestionados.",
          initialState: { hour: 13 },
          render: function (s) {
            var occMap = { 8: 25, 9: 35, 10: 50, 11: 68, 12: 88, 13: 92, 14: 75, 15: 60, 16: 54, 17: 64, 18: 72, 19: 48, 20: 30 };
            var pct = occMap[s.hour] || 60;
            var level = pct >= 80 ? "Alta (±10%)" : pct >= 55 ? "Media (±8%)" : "Baja (±5%)";
            var color = pct >= 80 ? "#DC2626" : pct >= 55 ? "#D97706" : "#059669";
            return `
              <div class="demo-col">
                <div class="demo-row" style="justify-content:space-between;">
                  <span style="font-size:0.74rem;font-weight:700;">Hora: ${s.hour}:00</span>
                  <span class="demo-pill ${pct >= 80 ? "is-err" : pct >= 55 ? "is-warn" : "is-ok"}">${level}</span>
                </div>
                <input type="range" class="demo-range" min="8" max="20" step="1" value="${s.hour}" data-demo-range="hour" aria-label="Hora estimada">
                <svg class="demo-svg" viewBox="0 0 260 54" width="100%" role="img" aria-label="Medidor de ocupación">
                  <rect width="260" height="54" rx="8" fill="#F8FAFC"/>
                  <rect x="14" y="14" width="232" height="14" rx="7" fill="#E2E8F0"/>
                  <rect x="14" y="14" width="${Math.round((pct / 100) * 232)}" height="14" rx="7" fill="${color}"/>
                  <text x="14" y="44" font-size="9.5" font-weight="700" fill="#334155">Ocupación probable en biblioteca: ${pct}%</text>
                </svg>
              </div>
            `;
          }
        },
        {
          id: "ai-cap-3-ex3",
          tag: "Finanzas",
          title: "Proyección mensual con supuestos",
          caption: "Explicar qué supuesto altera la predicción permite anticipar cambios.",
          initialState: { scenario: "estable" },
          render: function (s) {
            var data = {
              estable: { range: "S/ 410 – 460", cls: "is-ok", msg: "Base: tus gastos fijos habituales." },
              viaje: { range: "S/ 230 – 290", cls: "is-warn", msg: "Incluye estimado de transporte extra." },
              imprevisto: { range: "S/ 80 – 160", cls: "is-err", msg: "Alerta: margen ajustado fin de mes." }
            };
            var d = data[s.scenario] || data.estable;
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span style="font-size:0.74rem;font-weight:700;">Saldo proyectado</span>
                  <span class="demo-pill ${d.cls}">${d.range}</span>
                </div>
                <div class="demo-status">${d.msg}</div>
                <button type="button" class="demo-btn demo-btn--primary" data-demo-cycle="scenario:estable,viaje,imprevisto">Simular otro escenario ↻</button>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-1", pin: 7 }
    },

    {
      id: "ai-cap-4",
      section: "humanai",
      subgroup: "ai-cap",
      num: "#5.4",
      author: "Capacidades de IA · Stanford CS329X",
      badge: "Capacidad IA · 4/5",
      title: "Generación",
      subtitle: "Producir borradores de texto, resúmenes, imágenes o respuestas",
      summary: "Crea contenido nuevo a partir de instrucciones del usuario. Como puede producir errores convincentes (alucinaciones), debe etiquetarse como borrador generado y facilitar verificación y edición.",
      realLifeExamples: [
        { place: "Plataforma educativa", detail: "Genera un resumen preliminar de una clase grabada marcado como «Borrador IA — verifica con las diapositivas»." },
        { place: "Cliente de correo", detail: "Redacta una respuesta sugerida editable antes de que la persona decida aprobarla, cambiarla o descartarla." },
        { place: "Editor de notas", detail: "Propone una lista de tareas a partir de una minuta de reunión, dejando cada ítem editable." }
      ],
      visualExamples: [
        {
          id: "ai-cap-4-ex1",
          tag: "Correo",
          title: "Borrador IA editable antes de enviar",
          caption: "Nunca enviar texto generado automáticamente sin revisión humana.",
          initialState: { draft: "Confirmo la reunión para el jueves a las 15:00.", status: "borrador" },
          render: function (s) {
            var badgeCls = s.status === "enviado" ? "is-ok" : s.status === "descartado" ? "is-err" : "is-warn";
            var label = s.status === "enviado" ? "✓ Enviado por ti" : s.status === "descartado" ? "Descartado" : "✦ Borrador IA";
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${badgeCls}">${label}</span>
                  ${s.status !== "borrador" ? `<button type="button" class="demo-btn demo-btn--ghost" data-demo-set="status:borrador">Volver</button>` : ""}
                </div>
                <input type="text" class="demo-input" value="${esc(s.draft)}" data-demo-input="draft" aria-label="Editar borrador generado">
                <div class="demo-row">
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-set="status:enviado">Aprobar y usar</button>
                  <button type="button" class="demo-btn demo-btn--danger" data-demo-set="status:descartado">Descartar</button>
                </div>
              </div>
            `;
          }
        },
        {
          id: "ai-cap-4-ex2",
          tag: "Alucinación",
          title: "Verificar citas contra la fuente",
          caption: "La fluidez lingüística no garantiza veracidad; las citas permiten contrastar.",
          initialState: { showSources: false },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill is-warn">✦ Resumen IA</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="showSources">${s.showSources ? "Ocultar fuentes" : "Verificar fuentes"}</button>
                </div>
                <div class="demo-status">«La sala B2 cierra a las 22:00 todos los sábados.»</div>
                ${s.showSources
                  ? `<div class="demo-pill is-err" style="white-space:normal;border-radius:8px;padding:6px 8px;">⚠ Fuente oficial (pág. 3): sábados cierra a las 18:00. Corrige antes de publicar.</div>`
                  : `<div class="demo-status">Pulsa «Verificar fuentes» para auditar el dato.</div>`}
              </div>
            `;
          }
        },
        {
          id: "ai-cap-4-ex3",
          tag: "Estilo",
          title: "Regenerar tono manteniendo el sentido",
          caption: "Permitir ajustar tono o brevedad evita reescribir todo desde cero.",
          initialState: { tone: "breve" },
          render: function (s) {
            var texts = {
              breve: "«Nos vemos el jueves 15:00 en sala B2.»",
              formal: "«Estimado equipo, confirmamos la sesión del jueves a las 15:00 h.»",
              cercano: "«¡Hola! Quedamos el jueves a las 3 pm en la sala B2.»"
            };
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill is-ok">Tono: ${s.tone}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-cycle="tone:breve,formal,cercano">Cambiar tono ↻</button>
                </div>
                <div class="demo-status">${texts[s.tone]}</div>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-4", pin: 8 }
    },

    {
      id: "ai-cap-5",
      section: "humanai",
      subgroup: "ai-cap",
      num: "#5.5",
      author: "Capacidades de IA · Microsoft HAX",
      badge: "Capacidad IA · 5/5",
      title: "Detección",
      subtitle: "Señalar anomalías, duplicados, riesgos o patrones relevantes",
      summary: "Identifica señales inusuales o condiciones críticas (movimientos sospechosos, duplicados, olvido de adjuntos) para alertar a la persona y prevenir pérdidas sin bloquearla arbitrariamente.",
      realLifeExamples: [
        { place: "Billetera o banca móvil", detail: "Detecta un cobro inusual en otra ciudad y envía alerta inmediata con botones «Fui yo» o «Bloquear tarjeta»." },
        { place: "Plataforma de reservas", detail: "Detecta choque de horario («Ya tienes otra sala reservada a las 15:00; revisa antes de confirmar»)." },
        { place: "Cliente de correo", detail: "Advierte si escribiste «adjunto el archivo» pero olvidaste anexar el documento antes de enviar." }
      ],
      visualExamples: [
        {
          id: "ai-cap-5-ex1",
          tag: "Duplicado",
          title: "Alerta de transferencia similar",
          caption: "Advierte un posible duplicado sin impedir el envío legítimo si el usuario confirma.",
          initialState: { decision: "pendiente" },
          render: function (s) {
            if (s.decision === "cancelado") {
              return `
                <div class="demo-card">
                  <span class="demo-pill is-ok">✓ Segundo envío cancelado</span>
                  <div class="demo-status">Se evitó cobrar S/ 120 dos veces.</div>
                  <button type="button" class="demo-btn demo-btn--ghost" data-demo-set="decision:pendiente">Probar de nuevo</button>
                </div>
              `;
            }
            if (s.decision === "confirmado") {
              return `
                <div class="demo-card">
                  <span class="demo-pill is-warn">✓ Envío autorizado por ti</span>
                  <div class="demo-status">Transferencia de S/ 120 ejecutada tras confirmación.</div>
                  <button type="button" class="demo-btn demo-btn--ghost" data-demo-set="decision:pendiente">Reiniciar</button>
                </div>
              `;
            }
            return `
              <div class="demo-card">
                <span class="demo-pill is-warn">⚠ Posible duplicado</span>
                <div class="demo-status">Ya enviaste S/ 120 hace 2 min al mismo contacto.</div>
                <div class="demo-row">
                  <button type="button" class="demo-btn demo-btn--ghost" data-demo-set="decision:cancelado">Cancelar envío</button>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-set="decision:confirmado">Sí, enviar</button>
                </div>
              </div>
            `;
          }
        },
        {
          id: "ai-cap-5-ex2",
          tag: "Correo",
          title: "Detección de adjunto faltante",
          caption: "La detección preventiva en vivo evita correos incompletos.",
          initialState: { msg: "Hola, adjunto el informe final.", attached: false },
          render: function (s) {
            var mentions = /adjunto|anexo/i.test(s.msg);
            var alert = mentions && !s.attached;
            return `
              <div class="demo-card">
                <input type="text" class="demo-input" value="${esc(s.msg)}" data-demo-input="msg" aria-label="Cuerpo del correo">
                <div class="demo-row" style="justify-content:space-between;">
                  <button type="button" class="demo-btn ${s.attached ? "is-active" : "demo-btn--ghost"}" data-demo-toggle="attached">${s.attached ? "📎 informe.pdf ✓" : "📎 Adjuntar PDF"}</button>
                  <span class="demo-pill ${alert ? "is-warn" : "is-ok"}">${alert ? "⚠ Falta adjunto" : "✓ Listo"}</span>
                </div>
              </div>
            `;
          }
        },
        {
          id: "ai-cap-5-ex3",
          tag: "Anomalía SVG",
          title: "Patrón fuera de rango habitual",
          caption: "Visualizar la desviación respecto al promedio ayuda a validar la alerta.",
          initialState: { tx: "inusual" },
          render: function (s) {
            var isWeird = s.tx === "inusual";
            return `
              <div class="demo-col">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${isWeird ? "is-err" : "is-ok"}">${isWeird ? "Pico anómalo (S/ 980)" : "Gasto habitual (S/ 45)"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-cycle="tx:inusual,habitual">Cambiar caso</button>
                </div>
                <svg class="demo-svg" viewBox="0 0 260 66" width="100%" role="img" aria-label="Gráfico de anomalía de gasto">
                  <rect width="260" height="66" rx="8" fill="#F8FAFC"/>
                  <rect x="20" y="38" width="24" height="16" rx="3" fill="#94A3B8"/>
                  <rect x="60" y="34" width="24" height="20" rx="3" fill="#94A3B8"/>
                  <rect x="100" y="36" width="24" height="18" rx="3" fill="#94A3B8"/>
                  <rect x="140" y="35" width="24" height="19" rx="3" fill="#94A3B8"/>
                  <rect x="180" y="${isWeird ? 8 : 34}" width="26" height="${isWeird ? 46 : 20}" rx="3" fill="${isWeird ? "#DC2626" : "#059669"}"/>
                  <text x="193" y="${isWeird ? 63 : 63}" text-anchor="middle" font-size="8.5" font-weight="700" fill="${isWeird ? "#B91C1C" : "#065F46"}">Hoy</text>
                </svg>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-2", pin: 7 }
    },

    /* =====================================================================
     * 5B · INTERFACES EMERGENTES (5) — Con IA vs. Sin IA
     * ===================================================================== */
    {
      id: "em-1",
      section: "humanai",
      subgroup: "emerging",
      num: "#5.6",
      author: "Interfaces Emergentes · Stanford CS329X",
      badge: "Interfaz Emergente · 1/5",
      title: "Interfaz Conversacional",
      subtitle: "Interacción por diálogo de texto o voz (con IA o sin IA)",
      summary: "Permite expresar solicitudes mediante diálogo. Con IA usa comprensión de lenguaje natural (NLU) para interpretar frases abiertas; sin IA opera con árboles de decisión deterministas, botones rápidos y menús fijos.",
      realLifeExamples: [
        { place: "Con IA · Reserva de salas", detail: "El usuario escribe «Necesito una sala con proyector mañana tarde»; el asistente interpreta criterios, propone opciones y pide confirmación." },
        { place: "Sin IA · Banca por WhatsApp", detail: "Bot de menú numérico determinista («Responde 1 para saldo, 2 para bloqueo») sin inferencia probabilística." },
        { place: "Asistente de soporte", detail: "Combina diálogo guiado con botones visibles de comandos válidos y opción de pasar a formulario clásico." }
      ],
      visualExamples: [
        {
          id: "em-1-ex1",
          tag: "Con vs. Sin IA",
          title: "Diálogo abierto vs. menú por reglas",
          caption: "No toda interfaz conversacional usa IA; ambas deben mostrar límites y opciones.",
          initialState: { withAI: true },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.withAI ? "is-warn" : "is-ok"}">${s.withAI ? "Con IA (NLU)" : "Sin IA (Reglas)"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="withAI">${s.withAI ? "Ver Sin IA" : "Ver Con IA"}</button>
                </div>
                ${s.withAI
                  ? `<div class="demo-status"><strong>Tú:</strong> «Sala p/ 6 mañana 4pm»<br><strong>IA:</strong> Propongo Sala B2 (16:00). ¿Confirmas?</div>`
                  : `<div class="demo-status"><strong>Bot fijo:</strong> Elige opción:<br><strong>[1]</strong> Ver saldo · <strong>[2]</strong> Bloquear tarjeta</div>`}
              </div>
            `;
          }
        },
        {
          id: "em-1-ex2",
          tag: "Desambiguar",
          title: "Aclarar ambigüedad antes de actuar",
          caption: "Cuando el lenguaje natural es impreciso, la IA pregunta en vez de adivinar.",
          initialState: { cap: "sin_definir", confirmed: false },
          render: function (s) {
            if (s.confirmed) {
              return `
                <div class="demo-card">
                  <span class="demo-pill is-ok">✓ Sala reservada (${s.cap})</span>
                  <div class="demo-status">Confirmada tras aclarar capacidad y horario 15:00.</div>
                  <button type="button" class="demo-btn demo-btn--ghost" data-demo-set="confirmed:false">Reiniciar</button>
                </div>
              `;
            }
            return `
              <div class="demo-card">
                <div class="demo-status"><strong>Tú:</strong> «Sala mañana tarde» → ¿Cuántas personas?</div>
                <div class="demo-row">
                  <button type="button" class="demo-btn ${s.cap === "4p" ? "is-active" : "demo-btn--ghost"}" data-demo-set="cap:4p">4 pers.</button>
                  <button type="button" class="demo-btn ${s.cap === "8p" ? "is-active" : "demo-btn--ghost"}" data-demo-set="cap:8p">8 pers.</button>
                  ${s.cap !== "sin_definir" ? `<button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="confirmed">Confirmar</button>` : ""}
                </div>
              </div>
            `;
          }
        },
        {
          id: "em-1-ex3",
          tag: "Ruta directa",
          title: "Salir del chat hacia control directo",
          caption: "Antipatrón: forzar conversación cuando un filtro visual es más rápido.",
          initialState: { manualView: false },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.manualView ? "is-ok" : "is-warn"}">${s.manualView ? "Búsqueda manual" : "Modo chat"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="manualView">${s.manualView ? "Volver a chat" : "Ir a filtros"}</button>
                </div>
                ${s.manualView
                  ? `<div class="demo-status">📅 Fecha: <strong>Jue 15:00</strong> · 💺 Cap: <strong>6</strong> · [Ver 4 salas]</div>`
                  : `<div class="demo-status">«No entendí 'sala con pizarra grande'.» → Usa filtros directos.</div>`}
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-3", pin: 5 }
    },

    {
      id: "em-2",
      section: "humanai",
      subgroup: "emerging",
      num: "#5.7",
      author: "Interfaces Emergentes · ISO 9241-210",
      badge: "Interfaz Emergente · 2/5",
      title: "Interfaz Multimodal",
      subtitle: "Combinar voz, texto, imagen y toque en una misma tarea",
      summary: "Integra distintas modalidades de entrada y salida conservando el estado de la tarea. Con IA transcribe voz natural o interpreta fotos; sin IA combina toque, QR/código de barras y audio por reglas fijas.",
      realLifeExamples: [
        { place: "Con IA · App de delivery o gastos", detail: "Dictas un pedido por voz mientras caminas y confirmas visualmente el resumen en pantalla antes de pagar." },
        { place: "Sin IA · Biblioteca o tienda", detail: "Escaneas el código de barras de un libro con la cámara para abrir su ficha y completas la reserva tocando la pantalla." },
        { place: "Navegador vehicular", detail: "Combina indicaciones sonoras giro a giro con un mapa táctil simplificado." }
      ],
      visualExamples: [
        {
          id: "em-2-ex1",
          tag: "Continuidad",
          title: "Conservar el estado entre modalidades",
          caption: "Cambiar de voz a cámara o tacto no debe hacer perder lo ya ingresado.",
          initialState: { mode: "voz" },
          render: function (s) {
            var cues = {
              voz: "🎙️ Dictando: «2 pasajes a Arequipa»",
              qr: "📷 Escaneando código de reserva #881",
              tacto: "👆 Confirmando en pantalla táctil"
            };
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill is-ok">Estado guardado ✓</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-cycle="mode:voz,qr,tacto">Cambiar vía ↻</button>
                </div>
                <div class="demo-status">${cues[s.mode]}</div>
                <div class="demo-status"><strong>Borrador activo:</strong> 2 pasajes · S/ 240</div>
              </div>
            `;
          }
        },
        {
          id: "em-2-ex2",
          tag: "Entorno",
          title: "Alternativa ante ruido o privacidad",
          caption: "La voz falla en lugares ruidosos o compartidos; el tacto ofrece respaldo inmediato.",
          initialState: { noisy: false },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.noisy ? "is-warn" : "is-ok"}">${s.noisy ? "Bus ruidoso" : "Casa tranquila"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="noisy">Cambiar entorno</button>
                </div>
                <div class="demo-status">${s.noisy
                  ? "🔊 Ruido alto: voz pausada → usa <strong>toque rápido</strong> o texto discreto."
                  : "🎙️ Entorno silencioso: dictado por voz disponible sin manos."}</div>
              </div>
            `;
          }
        },
        {
          id: "em-2-ex3",
          tag: "Con vs. Sin IA",
          title: "Flujo multimodal con o sin IA",
          caption: "Tanto la transcripción con IA como un lector QR sin IA desembocan en verificación visual.",
          initialState: { aiMode: true },
          render: function (s) {
            return `
              <div class="demo-col">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.aiMode ? "is-warn" : "is-ok"}">${s.aiMode ? "Con IA (Voz/Foto)" : "Sin IA (QR/Tacto)"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="aiMode">Alternar</button>
                </div>
                <svg class="demo-svg" viewBox="0 0 260 62" width="100%" role="img" aria-label="Flujo multimodal">
                  <rect width="260" height="62" rx="8" fill="#F8FAFC"/>
                  <rect x="10" y="14" width="96" height="34" rx="6" fill="${s.aiMode ? "#FFEDD5" : "#DBEAFE"}" stroke="${s.aiMode ? "#EA580C" : "#2563EB"}"/>
                  <text x="58" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0F172A">${s.aiMode ? "🎙️ Voz natural" : "📷 Código QR"}</text>
                  <line x1="108" y1="31" x2="132" y2="31" stroke="#475569" stroke-width="2"/>
                  <rect x="134" y="14" width="116" height="34" rx="6" fill="#D1FAE5" stroke="#059669"/>
                  <text x="192" y="34" text-anchor="middle" font-size="9.5" font-weight="700" fill="#065F46">✓ Confirmar visual</text>
                </svg>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-1", pin: 8 }
    },

    {
      id: "em-3",
      section: "humanai",
      subgroup: "emerging",
      num: "#5.8",
      author: "Interfaces Emergentes · HCI Espacial",
      badge: "Interfaz Emergente · 3/5",
      title: "Espacial / Realidad Aumentada (RA)",
      subtitle: "Información digital superpuesta al entorno físico",
      summary: "Sitúa elementos digitales sobre el espacio real mediante cámara, sensores o visores, cuidando confort y seguridad. Con IA reconoce objetos o planos por visión; sin IA usa marcadores QR, GPS o brújula.",
      realLifeExamples: [
        { place: "Con IA · Muebles en RA", detail: "Detecta el plano del piso y la iluminación de la sala para previsualizar un sofá a escala real." },
        { place: "Sin IA · Ruta en campus o museo", detail: "Apuntas la cámara a un marcador QR en la pared para proyectar flechas hacia el aula usando brújula y GPS." },
        { place: "Mantenimiento asistido", detail: "Superpone una etiqueta sobre el interruptor exacto sin tapar el tablero físico." }
      ],
      visualExamples: [
        {
          id: "em-3-ex1",
          tag: "Con vs. Sin IA",
          title: "Visión espacial con IA vs. marcador",
          caption: "La RA no exige IA necesariamente; un QR o GPS puede anclar indicaciones.",
          initialState: { useAI: true },
          render: function (s) {
            return `
              <div class="demo-col">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.useAI ? "is-warn" : "is-ok"}">${s.useAI ? "Con IA (Visión)" : "Sin IA (QR/GPS)"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="useAI">Cambiar modo</button>
                </div>
                <svg class="demo-svg" viewBox="0 0 260 72" width="100%" role="img" aria-label="Comparación RA con y sin IA">
                  <rect width="260" height="72" rx="8" fill="#0F172A"/>
                  ${s.useAI
                    ? `<rect x="24" y="14" width="212" height="44" rx="6" fill="#1E293B" stroke="#38BDF8" stroke-dasharray="4 3"/>
                       <text x="130" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#38BDF8">Sofá 3D (1.90 m)</text>
                       <text x="130" y="49" text-anchor="middle" font-size="8.5" fill="#CBD5E1">IA detecta piso e iluminación</text>`
                    : `<rect x="24" y="14" width="212" height="44" rx="6" fill="#1E293B" stroke="#34D399"/>
                       <text x="130" y="34" text-anchor="middle" font-size="10.5" font-weight="700" fill="#34D399">➡ Aula 304 (15 m)</text>
                       <text x="130" y="49" text-anchor="middle" font-size="8.5" fill="#CBD5E1">Anclado a QR + brújula sin IA</text>`}
                </svg>
              </div>
            `;
          }
        },
        {
          id: "em-3-ex2",
          tag: "Seguridad",
          title: "Evitar obstruir la vista física",
          caption: "La atención se divide entre el entorno real y la capa digital; prioriza seguridad.",
          initialState: { cleanHUD: true },
          render: function (s) {
            return `
              <div class="demo-col">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.cleanHUD ? "is-ok" : "is-err"}">${s.cleanHUD ? "HUD seguro" : "Vista obstruida"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="cleanHUD">${s.cleanHUD ? "Simular saturación" : "Limpiar HUD"}</button>
                </div>
                <svg class="demo-svg" viewBox="0 0 260 66" width="100%" role="img" aria-label="Confort y seguridad en RA">
                  <rect width="260" height="66" rx="8" fill="#1E293B"/>
                  <line x1="80" y1="66" x2="115" y2="20" stroke="#475569" stroke-width="2"/>
                  <line x1="180" y1="66" x2="145" y2="20" stroke="#475569" stroke-width="2"/>
                  ${s.cleanHUD
                    ? `<rect x="85" y="44" width="90" height="16" rx="8" fill="#059669"/>
                       <text x="130" y="55" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FFFFFF">➡ Gira 20 m</text>`
                    : `<rect x="20" y="10" width="220" height="46" rx="6" fill="#DC2626" opacity="0.88"/>
                       <text x="130" y="30" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FFFFFF">POPUP GIGANTE + CHAT + ANUNCIOS</text>
                       <text x="130" y="44" text-anchor="middle" font-size="8" fill="#FEE2E2">Tapa escalones y obstáculos reales</text>`}
                </svg>
              </div>
            `;
          }
        },
        {
          id: "em-3-ex3",
          tag: "Escala RA",
          title: "Medición espacial con margen",
          caption: "Verificar medidas reales en el entorno evita errores de compra.",
          initialState: { widthCm: 160 },
          render: function (s) {
            var fits = s.widthCm <= 180;
            var w = Math.round((s.widthCm / 220) * 180);
            return `
              <div class="demo-col">
                <div class="demo-row" style="justify-content:space-between;">
                  <span style="font-size:0.74rem;font-weight:700;">Ancho: ${s.widthCm} cm</span>
                  <span class="demo-pill ${fits ? "is-ok" : "is-err"}">${fits ? "Cabe (≤180 cm)" : "Excede pared"}</span>
                </div>
                <input type="range" class="demo-range" min="100" max="220" step="10" value="${s.widthCm}" data-demo-range="widthCm" aria-label="Ancho del mueble en RA">
                <svg class="demo-svg" viewBox="0 0 260 44" width="100%" role="img" aria-label="Escala espacial en pared de 180 cm">
                  <rect width="260" height="44" rx="8" fill="#0F172A"/>
                  <line x1="168" y1="6" x2="168" y2="38" stroke="#94A3B8" stroke-dasharray="3 2"/>
                  <rect x="20" y="12" width="${w}" height="20" rx="4" fill="${fits ? "#38BDF8" : "#F43F5E"}" opacity="0.85"/>
                  <text x="26" y="25" font-size="8.5" font-weight="700" fill="#0F172A">${s.widthCm} cm</text>
                </svg>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-3", pin: 6 }
    },

    {
      id: "em-4",
      section: "humanai",
      subgroup: "emerging",
      num: "#5.9",
      author: "Interfaces Emergentes · HCI Ubicua",
      badge: "Interfaz Emergente · 4/5",
      title: "Vestible y Contextual",
      subtitle: "Relojes inteligentes y alertas adaptadas al entorno",
      summary: "Dispositivos cercanos al cuerpo (smartwatch, audífonos) que aprovechan contexto como hora, movimiento o ubicación. Con IA priorizan avisos o predicen rutinas; sin IA disparan reglas fijas por hora o geocerca.",
      realLifeExamples: [
        { place: "Con IA · Salida inteligente", detail: "El reloj sugiere salir 10 min antes al detectar congestión inusual en tu ruta diaria hacia el trabajo o campus." },
        { place: "Sin IA · Alerta horaria fija", detail: "Vibración discreta en la muñeca a las 14:45 («Tu sala B2 abre en 15 min») configurada por regla simple." },
        { place: "Audífonos contextuales", detail: "Anuncian la parada cercana al cruzar la geocerca del paradero mientras caminas con las manos ocupadas." }
      ],
      visualExamples: [
        {
          id: "em-4-ex1",
          tag: "Smartwatch",
          title: "Microinteracción con opción de silenciar",
          caption: "Las alertas en muñeca deben resolverse en segundos y respetar interrupciones.",
          initialState: { action: "pendiente" },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.action === "mute" ? "is-warn" : "is-ok"}">⌚ ${s.action === "ok" ? "Confirmado" : s.action === "mute" ? "Silenciado 1 h" : "14:45 · Alerta"}</span>
                  ${s.action !== "pendiente" ? `<button type="button" class="demo-btn demo-btn--ghost" data-demo-set="action:pendiente">Reiniciar</button>` : ""}
                </div>
                <div class="demo-status">${s.action === "mute" ? "Notificaciones pausadas durante tu reunión." : "Sal en 5 min hacia Sala B2."}</div>
                <div class="demo-row">
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-set="action:ok">✓ OK</button>
                  <button type="button" class="demo-btn demo-btn--ghost" data-demo-set="action:mute">🔕 Silenciar</button>
                </div>
              </div>
            `;
          }
        },
        {
          id: "em-4-ex2",
          tag: "Con vs. Sin IA",
          title: "Regla fija vs. ajuste por contexto",
          caption: "Misma pulsera vestible: puede operar por horario fijo o por predicción contextual.",
          initialState: { smart: true },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.smart ? "is-warn" : "is-ok"}">${s.smart ? "Con IA (Tráfico)" : "Sin IA (Regla fija)"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="smart">Cambiar</button>
                </div>
                <div class="demo-status">${s.smart
                  ? "🚦 Tráfico alto detectado → Aviso adelantado a las 07:35 («Sal 10 min antes»)."
                  : "⏰ Alarma fija todos los días a las 07:45 sin consultar tráfico."}</div>
              </div>
            `;
          }
        },
        {
          id: "em-4-ex3",
          tag: "Legibilidad",
          title: "Síntesis para pantalla pequeña",
          caption: "Un vestible debe priorizar un dato accionable y evitar párrafos extensos.",
          initialState: { density: "resumen" },
          render: function (s) {
            var isShort = s.density === "resumen";
            return `
              <div class="demo-col">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${isShort ? "is-ok" : "is-err"}">${isShort ? "1 vistazo (2s)" : "Texto saturado"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-cycle="density:resumen,completa">${isShort ? "Ver saturado" : "Simplificar"}</button>
                </div>
                <svg class="demo-svg" viewBox="0 0 260 64" width="100%" role="img" aria-label="Pantalla de reloj inteligente">
                  <rect width="260" height="64" rx="8" fill="#F8FAFC"/>
                  <rect x="64" y="6" width="132" height="52" rx="14" fill="#0F172A" stroke="#475569" stroke-width="2"/>
                  ${isShort
                    ? `<text x="130" y="28" text-anchor="middle" font-size="10" font-weight="700" fill="#38BDF8">120 lpm</text>
                       <text x="130" y="44" text-anchor="middle" font-size="9" fill="#F8FAFC">Ritmo óptimo ✓</text>`
                    : `<text x="130" y="23" text-anchor="middle" font-size="7" fill="#FCA5A5">Tu frecuencia cardíaca promedio</text>
                       <text x="130" y="34" text-anchor="middle" font-size="7" fill="#FCA5A5">de los últimos 15 minutos indica</text>
                       <text x="130" y="45" text-anchor="middle" font-size="7" fill="#FCA5A5">actividad moderada continua...</text>`}
                </svg>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-3", pin: 4 }
    },

    {
      id: "em-5",
      section: "humanai",
      subgroup: "emerging",
      num: "#5.10",
      author: "Interfaces Emergentes · Stanford CS329X",
      badge: "Interfaz Emergente · 5/5",
      title: "Interfaz Agéntica",
      subtitle: "Ejecución de secuencias de tareas con permisos delimitados",
      summary: "Sistemas que planifican y ejecutan pasos en herramientas en nombre del usuario. Con IA planifican subtareas dinámicas; sin IA siguen reglas fijas. Exigen permisos delimitados, trazabilidad visible y confirmación antes de acciones sensibles.",
      realLifeExamples: [
        { place: "Con IA · Agente de viajes", detail: "Compara vuelos y hoteles dentro de un tope de S/ 900, arma un borrador y espera aprobación explícita antes de cobrar." },
        { place: "Sin IA · Regla bancaria automática", detail: "Macro determinista: «Cada día 1 del mes, separa S/ 200 en tu bóveda de ahorro y envía comprobante»." },
        { place: "Asistente de agenda", detail: "Busca huecos entre 4 calendarios, redacta invitación y pide confirmación antes de enviarla a externos." }
      ],
      visualExamples: [
        {
          id: "em-5-ex1",
          tag: "Bitácora",
          title: "Trazabilidad y pausa antes de cobrar",
          caption: "El usuario debe ver qué hizo el agente, qué falta y poder detenerlo.",
          initialState: { state: "pausa" },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-status">
                  ✓ 1. Comparó 5 vuelos (≤ S/ 900)<br>
                  ✓ 2. Borrador reversible: S/ 840<br>
                  ${s.state === "aprobado"
                    ? "<strong>✓ 3. Compra aprobada por ti</strong>"
                    : s.state === "detenido"
                    ? "<strong>✕ 3. Agente detenido (sin cobro)</strong>"
                    : "<strong>⏸ 3. Esperando tu aprobación (S/ 840)</strong>"}
                </div>
                <div class="demo-row">
                  <button type="button" class="demo-btn ${s.state === "aprobado" ? "is-active" : "demo-btn--primary"}" data-demo-set="state:aprobado">Aprobar</button>
                  <button type="button" class="demo-btn ${s.state === "detenido" ? "is-active" : "demo-btn--danger"}" data-demo-set="state:detenido">Detener</button>
                  ${s.state !== "pausa" ? `<button type="button" class="demo-btn demo-btn--ghost" data-demo-set="state:pausa">Reset</button>` : ""}
                </div>
              </div>
            `;
          }
        },
        {
          id: "em-5-ex2",
          tag: "Permisos",
          title: "Delimitar presupuesto autorizado",
          caption: "Los permisos acotados evitan sorpresas cuando el agente opera herramientas.",
          initialState: { budget: 900 },
          render: function (s) {
            var ok = 840 <= s.budget;
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span style="font-size:0.74rem;font-weight:700;">Tope máx.: S/ ${s.budget}</span>
                  <span class="demo-pill ${ok ? "is-ok" : "is-err"}">${ok ? "Vuelo S/ 840 OK" : "Bloqueado (> tope)"}</span>
                </div>
                <input type="range" class="demo-range" min="600" max="1200" step="50" value="${s.budget}" data-demo-range="budget" aria-label="Tope de presupuesto del agente">
                <div class="demo-status">${ok ? "Dentro de permiso: pasa a revisión humana." : "Excede tu límite: el agente detiene la propuesta."}</div>
              </div>
            `;
          }
        },
        {
          id: "em-5-ex3",
          tag: "Con vs. Sin IA",
          title: "Planificación dinámica vs. macro fija",
          caption: "Un agente puede replanificar con IA o ejecutar una regla fija sin IA.",
          initialState: { agenticAI: true },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.agenticAI ? "is-warn" : "is-ok"}">${s.agenticAI ? "Con IA (Dinámico)" : "Sin IA (Regla fija)"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="agenticAI">Cambiar</button>
                </div>
                <div class="demo-status">${s.agenticAI
                  ? "Vuelo agotado → agente busca ruta alterna y pide nueva aprobación."
                  : "Si es día 1 del mes → mover S/ 200 a bóveda (flujo determinista)."}</div>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-6", pin: 1 }
    },

    /* =====================================================================
     * 5C · CONTROL HUMANO-IA (6)
     * ===================================================================== */
    {
      id: "ctrl-1",
      section: "humanai",
      subgroup: "control",
      num: "#5.11",
      author: "Amershi et al. · Modelos Mentales",
      badge: "Control Humano-IA · 1/6",
      title: "Expectativas realistas",
      subtitle: "Comunicar alcance, límites e incertidumbre desde el inicio",
      summary: "El usuario forma un modelo mental de lo que la IA sabe y puede fallar. La interfaz debe explicar qué tareas resuelve, cuáles no y evitar promesas engañosas como «siempre acierta» o «resultado garantizado».",
      realLifeExamples: [
        { place: "Planificador de horarios", detail: "En lugar de decir «La IA creará tu horario perfecto», explica «Sugerimos franjas según disponibilidad; revisa antes de confirmar»." },
        { place: "Asistente de viajes", detail: "Muestra ejemplos reales de consultas soportadas («Buscar vuelos directos») y aclara que precios y cupos varían en vivo." },
        { place: "Corrector de estilo", detail: "Aclara en su encabezado que sugiere redacción general y no valida citas legales ni bibliográficas." }
      ],
      visualExamples: [
        {
          id: "ctrl-1-ex1",
          tag: "Copy UX",
          title: "Promesa inflada vs. alcance honesto",
          caption: "Prometer perfección induce sobreconfianza y abandono tras el primer error.",
          initialState: { realistic: true },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.realistic ? "is-ok" : "is-err"}">${s.realistic ? "✓ Realista" : "✕ Promesa irreal"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="realistic">Comparar</button>
                </div>
                <div class="demo-status">${s.realistic
                  ? "«Sugerimos horarios según tus filtros. Puede haber variaciones; confirma antes de reservar.»"
                  : "«Nuestra IA 100% precisa siempre acierta y elige el horario perfecto por ti.»"}</div>
              </div>
            `;
          }
        },
        {
          id: "ctrl-1-ex2",
          tag: "Alcance",
          title: "Qué hace y qué no hace la IA",
          caption: "Delimitar límites en el estado inicial evita frustración en la primera prueba.",
          initialState: { tab: "puede" },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row">
                  <button type="button" class="demo-btn ${s.tab === "puede" ? "is-active" : "demo-btn--ghost"}" data-demo-set="tab:puede">✓ Sí resuelve</button>
                  <button type="button" class="demo-btn ${s.tab === "nopuede" ? "is-active" : "demo-btn--ghost"}" data-demo-set="tab:nopuede">✕ Límites</button>
                </div>
                <div class="demo-status">${s.tab === "puede"
                  ? "• Resumir tus notas cargadas<br>• Proponer franjas según disponibilidad"
                  : "• No consulta precios en tiempo real<br>• No reemplaza verificación humana"}</div>
              </div>
            `;
          }
        },
        {
          id: "ctrl-1-ex3",
          tag: "Ejemplos",
          title: "Ejemplos representativos al inicio",
          caption: "Los ejemplos guiados enseñan al usuario cómo aprovechar la ayuda disponible.",
          initialState: { prompt: "horario" },
          render: function (s) {
            var res = {
              horario: "Muestra 3 franjas probables (revisables manualmente).",
              cupos: "Estima demanda histórica; el cupo oficial se valida al confirmar."
            };
            return `
              <div class="demo-card">
                <div class="demo-row">
                  <button type="button" class="demo-btn ${s.prompt === "horario" ? "is-active" : "demo-btn--ghost"}" data-demo-set="prompt:horario">Ej: Horarios</button>
                  <button type="button" class="demo-btn ${s.prompt === "cupos" ? "is-active" : "demo-btn--ghost"}" data-demo-set="prompt:cupos">Ej: Cupos</button>
                </div>
                <div class="demo-status">${res[s.prompt]}</div>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-1", pin: 7 }
    },

    {
      id: "ctrl-2",
      section: "humanai",
      subgroup: "control",
      num: "#5.12",
      author: "Microsoft HAX · Amershi et al.",
      badge: "Control Humano-IA · 2/6",
      title: "Transparencia y Explicabilidad",
      subtitle: "Etiquetar la IA y mostrar factores comprensibles sin falsa exactitud",
      summary: "Transparencia indica qué hace la IA y etiqueta claramente sus resultados; explicabilidad muestra los criterios o fuentes que sustentan una salida. Una explicación comprensible no equivale a garantía de exactitud.",
      realLifeExamples: [
        { place: "E-commerce", detail: "Etiqueta «Ordenado por recomendación IA» y explica «Envío hoy + reseñas verificadas», permitiendo ordenar por precio." },
        { place: "Biblioteca digital", detail: "Al resumir un artículo académico con IA, enlaza directamente las páginas o fuentes citadas para verificación." },
        { place: "Portal de empleo", detail: "Muestra qué habilidades de tu perfil coincidieron con la vacante en lugar de ocultar una valoración opaca." }
      ],
      visualExamples: [
        {
          id: "ctrl-2-ex1",
          tag: "Criterios",
          title: "Explicación vaga vs. criterios útiles",
          caption: "Decir «porque lo decidió la IA» es un antipatrón que impide decidir o corregir.",
          initialState: { clearWhy: true },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.clearWhy ? "is-ok" : "is-err"}">${s.clearWhy ? "✓ Explicable" : "✕ Caja negra"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="clearWhy">Alternar</button>
                </div>
                <div class="demo-status">${s.clearWhy
                  ? "Sugerido porque:<br>• Cumple tu tope (< S/ 150)<br>• Disponible hoy en tu distrito"
                  : "Resultado seleccionado automáticamente por el algoritmo."}</div>
              </div>
            `;
          }
        },
        {
          id: "ctrl-2-ex2",
          tag: "Evidencia",
          title: "Explicación ≠ exactitud garantizada",
          caption: "Incluso con criterios claros, la persona debe poder contrastar la fuente real.",
          initialState: { checkedSource: false },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-status"><strong>Resumen IA:</strong> «Aprobado por mayoría (80%) según pág. 14.»</div>
                <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="checkedSource">${s.checkedSource ? "Cerrar fuente pág. 14" : "🔍 Contrastar pág. 14"}</button>
                ${s.checkedSource
                  ? `<div class="demo-pill is-err" style="white-space:normal;border-radius:8px;padding:6px 8px;">En pág. 14 figura 58%, no 80%. La explicación no garantizaba exactitud.</div>`
                  : `<div class="demo-status">Parece convincente, pero conviene abrir la evidencia.</div>`}
              </div>
            `;
          }
        },
        {
          id: "ctrl-2-ex3",
          tag: "Etiqueta",
          title: "Identificar contenido generado por IA",
          caption: "Distinguir visualmente lo generado o recomendado por IA preserva la transparencia.",
          initialState: { labeled: true },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  ${s.labeled ? `<span class="demo-pill is-warn">✦ Generado por IA</span>` : `<span class="demo-pill">Sin etiqueta</span>`}
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="labeled">${s.labeled ? "Ocultar aviso" : "Etiquetar IA"}</button>
                </div>
                <div class="demo-status">${s.labeled
                  ? "El lector sabe que es un borrador automático sujeto a revisión."
                  : "Riesgo: el usuario asume que es información oficial verificada."}</div>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-4", pin: 8 }
    },

    {
      id: "ctrl-3",
      section: "humanai",
      subgroup: "control",
      num: "#5.13",
      author: "Stanford CS329X · Amershi et al.",
      badge: "Control Humano-IA · 3/6",
      title: "Confianza calibrada",
      subtitle: "Evitar sobreconfianza, infrautilización y sesgo de automatización",
      summary: "La meta no es maximizar la confianza ciega, sino ajustarla al desempeño real del sistema: evitar sobreconfianza (aceptar errores sin revisar), infrautilización (rechazar ayuda útil) y sesgo de automatización.",
      realLifeExamples: [
        { place: "Plataforma de traducción", detail: "Indica «Confianza media en jerga regional — revisa términos clave antes de enviar»." },
        { place: "Gestión académica", detail: "Al señalar posible cita faltante, presenta el fragmento comparado para juicio humano y nunca aplica sanciones automáticas." },
        { place: "Asistente clínico o contable", detail: "Muestra casos históricos de error y niveles de certeza para incentivar revisión selectiva." }
      ],
      visualExamples: [
        {
          id: "ctrl-3-ex1",
          tag: "Espectro SVG",
          title: "Calibración entre dos extremos",
          caption: "Tanto desconfiar en exceso como aceptar a ciegas deterioran la decisión.",
          initialState: { trust: 52 },
          render: function (s) {
            var zone = s.trust < 35 ? "Infrautilización" : s.trust > 70 ? "Sobreconfianza" : "Confianza calibrada ✓";
            var cls = s.trust < 35 ? "is-err" : s.trust > 70 ? "is-warn" : "is-ok";
            var x = Math.round(16 + ((s.trust - 10) / 85) * 224);
            return `
              <div class="demo-col">
                <div class="demo-row" style="justify-content:space-between;">
                  <span style="font-size:0.74rem;font-weight:700;">Nivel: ${s.trust}%</span>
                  <span class="demo-pill ${cls}">${zone}</span>
                </div>
                <input type="range" class="demo-range" min="10" max="95" step="5" value="${s.trust}" data-demo-range="trust" aria-label="Nivel de confianza del usuario">
                <svg class="demo-svg" viewBox="0 0 260 48" width="100%" role="img" aria-label="Medidor de confianza calibrada">
                  <rect width="260" height="48" rx="8" fill="#F8FAFC"/>
                  <rect x="16" y="18" width="66" height="12" rx="4" fill="#FEE2E2"/>
                  <rect x="86" y="15" width="88" height="18" rx="5" fill="#D1FAE5" stroke="#059669"/>
                  <rect x="178" y="18" width="66" height="12" rx="4" fill="#FEF3C7"/>
                  <circle cx="${x}" cy="24" r="7" fill="#0F172A"/>
                </svg>
              </div>
            `;
          }
        },
        {
          id: "ctrl-3-ex2",
          tag: "Incertidumbre",
          title: "Señalar términos con baja certeza",
          caption: "Mostrar dónde duda el modelo dirige la revisión humana justo donde hace falta.",
          initialState: { showUncert: true },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.showUncert ? "is-warn" : "is-ok"}">${s.showUncert ? "Incertidumbre visible" : "Oculta"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="showUncert">${s.showUncert ? "Ocultar alerta" : "Mostrar certeza"}</button>
                </div>
                <div class="demo-status">${s.showUncert
                  ? "«Enviar la <mark style='background:#FEF3C7;padding:0 3px;border-radius:3px;'>orden</mark> hoy» (confianza 54%: ¿orden o pedido?)."
                  : "«Enviar la orden hoy» (sin aviso de ambigüedad)."}</div>
              </div>
            `;
          }
        },
        {
          id: "ctrl-3-ex3",
          tag: "Sesgo auto.",
          title: "Contrastar antes de aceptar",
          caption: "Evitar el sesgo de automatización exige facilitar la verificación rápida.",
          initialState: { verified: false },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-status"><strong>Sugerencia #1 IA:</strong> Proveedor A (91% match)</div>
                <button type="button" class="demo-btn ${s.verified ? "is-active" : "demo-btn--primary"}" data-demo-toggle="verified">${s.verified ? "✓ Stock verificado" : "🔍 Verificar stock real"}</button>
                <div class="demo-status">${s.verified
                  ? "Detectado: Proveedor A sin stock hoy. Cambias al Proveedor B."
                  : "Si aceptas sin revisar (sesgo de automatización), fallaría la entrega."}</div>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-5", pin: 8 }
    },

    {
      id: "ctrl-4",
      section: "humanai",
      subgroup: "control",
      num: "#5.14",
      author: "Heer (2019) · Amershi et al.",
      badge: "Control Humano-IA · 4/6",
      title: "Control compartido / Human-in-the-loop",
      subtitle: "Agencia humana: aceptar, editar, rechazar, ignorar o usar ruta manual",
      summary: "La supervisión humana debe ser significativa con información y tiempo suficientes. La persona conserva agencia para aceptar, modificar, rechazar o ignorar sugerencias, y siempre dispone de una ruta manual.",
      realLifeExamples: [
        { place: "Reserva de vuelos", detail: "El asistente propone un itinerario completo, pero cada tramo es editable y exige confirmación final explícita." },
        { place: "App de diseño o correo", detail: "Botones directos «Aplicar», «Editar», «No es relevante» y «Escribir manualmente» junto a la propuesta." },
        { place: "Agenda inteligente", detail: "Advierte un choque horario (iniciativa del sistema) sin mover ni cancelar reuniones automáticamente." }
      ],
      visualExamples: [
        {
          id: "ctrl-4-ex1",
          tag: "Agencia HITL",
          title: "Aceptar, editar, rechazar o manual",
          caption: "Un solo botón de aprobar sin edición ni ruta manual no es control real.",
          initialState: { choice: "propuesta", customText: "Av. Arequipa 08:15" },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-status"><strong>Ruta IA:</strong> ${esc(s.customText)}</div>
                <div class="demo-row">
                  <button type="button" class="demo-btn ${s.choice === "aceptado" ? "is-active" : "demo-btn--primary"}" data-demo-set="choice:aceptado">✓ Aceptar</button>
                  <button type="button" class="demo-btn ${s.choice === "editando" ? "is-active" : "demo-btn--ghost"}" data-demo-set="choice:editando">✎ Editar</button>
                  <button type="button" class="demo-btn ${s.choice === "rechazado" ? "is-active" : "demo-btn--danger"}" data-demo-set="choice:rechazado">✕ Rechazar</button>
                  <button type="button" class="demo-btn ${s.choice === "manual" ? "is-active" : "demo-btn--ghost"}" data-demo-set="choice:manual">Manual</button>
                </div>
                ${s.choice === "editando"
                  ? `<input type="text" class="demo-input" value="${esc(s.customText)}" data-demo-input="customText" aria-label="Editar ruta propuesta">`
                  : `<div class="demo-status">Estado: <strong>${s.choice}</strong></div>`}
              </div>
            `;
          }
        },
        {
          id: "ctrl-4-ex2",
          tag: "Iniciativa",
          title: "Iniciativa del usuario vs. sistema",
          caption: "La intervención del sistema debe ser oportuna, no interrumpir con ruido.",
          initialState: { init: "sistema_oportuno" },
          render: function (s) {
            var map = {
              usuario: { pill: "Iniciativa humana", cls: "is-ok", msg: "Tú pides ayuda pulsando «Sugerir» cuando la necesitas." },
              sistema_oportuno: { pill: "Alerta oportuna", cls: "is-warn", msg: "IA avisa conflicto horario justo antes de confirmar." },
              intrusivo: { pill: "✕ Intrusivo", cls: "is-err", msg: "Popups repetidos bloquean tu edición cada 5 segundos." }
            };
            var m = map[s.init] || map.sistema_oportuno;
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${m.cls}">${m.pill}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-cycle="init:sistema_oportuno,usuario,intrusivo">Probar otro ↻</button>
                </div>
                <div class="demo-status">${m.msg}</div>
              </div>
            `;
          }
        },
        {
          id: "ctrl-4-ex3",
          tag: "Feedback",
          title: "Alcance de tu corrección",
          caption: "Informar si una corrección aplica solo ahora o cambia futuras sugerencias.",
          initialState: { globalPref: false },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.globalPref ? "is-warn" : "is-ok"}">${s.globalPref ? "Para siempre" : "Solo esta sesión"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="globalPref">Cambiar alcance</button>
                </div>
                <div class="demo-status">${s.globalPref
                  ? "Actualiza tu perfil para futuras recomendaciones."
                  : "Se ocultó solo en esta búsqueda sin alterar tu historial."}</div>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-6", pin: 2 }
    },

    {
      id: "ctrl-5",
      section: "humanai",
      subgroup: "control",
      num: "#5.15",
      author: "Microsoft HAX · ISO 9241-11",
      badge: "Control Humano-IA · 5/6",
      title: "Costos de error y reversibilidad",
      subtitle: "Automatizar solo bajo riesgo reversible; asistir en decisiones sensibles",
      summary: "La autonomía de la IA debe responder al impacto de una falla. Acciones repetitivas de bajo riesgo y reversibles pueden automatizarse con «Deshacer»; decisiones costosas o irreversibles requieren asistencia y confirmación humana.",
      realLifeExamples: [
        { place: "Notas o correo (bajo riesgo)", detail: "Ordena o etiqueta borradores automáticamente ofreciendo un botón inmediato «Deshacer»." },
        { place: "Aerolínea o banca (alto costo)", detail: "Prepara el formulario de cancelación de vuelo o transferencia, pero exige revisión y aprobación humana antes de ejecutar." },
        { place: "Tienda online", detail: "Genera borradores de precios en vista previa sin publicarlos en vivo hasta que el encargado confirme." }
      ],
      visualExamples: [
        {
          id: "ctrl-5-ex1",
          tag: "Matriz SVG",
          title: "¿Automatizar o asistir según riesgo?",
          caption: "A mayor impacto o menor reversibilidad, mayor supervisión humana.",
          initialState: { task: "etiquetar" },
          render: function (s) {
            var cfg = {
              etiquetar: { mode: "AUTOMATIZAR + DESHACER", cls: "is-ok", col: "#059669", label: "Etiquetar notas (reversible)" },
              reservar_sala: { mode: "ASISTIR + REVISIÓN", cls: "is-warn", col: "#D97706", label: "Reservar sala (impacto medio)" },
              cobrar_vuelo: { mode: "CONFIRMACIÓN OBLIGATORIA", cls: "is-err", col: "#DC2626", label: "Cobrar pasaje (irreversible)" }
            };
            var c = cfg[s.task] || cfg.etiquetar;
            return `
              <div class="demo-col">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${c.cls}">${c.mode}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-cycle="task:etiquetar,reservar_sala,cobrar_vuelo">Otra tarea ↻</button>
                </div>
                <svg class="demo-svg" viewBox="0 0 260 56" width="100%" role="img" aria-label="Nivel de riesgo de tarea">
                  <rect width="260" height="56" rx="8" fill="#F8FAFC"/>
                  <rect x="12" y="10" width="236" height="36" rx="6" fill="#FFFFFF" stroke="${c.col}" stroke-width="2"/>
                  <text x="130" y="32" text-anchor="middle" font-size="10" font-weight="700" fill="${c.col}">${c.label}</text>
                </svg>
              </div>
            `;
          }
        },
        {
          id: "ctrl-5-ex2",
          tag: "Reversible",
          title: "Automatización segura con Deshacer",
          caption: "Si la acción es de bajo impacto, la recuperación instantánea da tranquilidad.",
          initialState: { undone: false },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-status">${s.undone
                  ? "↺ Acción revertida: los 4 recibos volvieron a su carpeta original."
                  : "✦ IA agrupó 4 recibos en «Compras» automáticamente."}</div>
                <button type="button" class="demo-btn ${s.undone ? "demo-btn--ghost" : "demo-btn--primary"}" data-demo-toggle="undone">${s.undone ? "Reaplicar agrupación" : "↺ Deshacer ahora"}</button>
              </div>
            `;
          }
        },
        {
          id: "ctrl-5-ex3",
          tag: "Irreversible",
          title: "Confirmación previa en alto impacto",
          caption: "Un cobro o envío definitivo nunca debe ejecutarse de forma silenciosa.",
          initialState: { reviewed: false, paid: false },
          render: function (s) {
            if (s.paid) {
              return `
                <div class="demo-card">
                  <span class="demo-pill is-ok">✓ Pago S/ 840 autorizado</span>
                  <div class="demo-status">Ejecutado solo tras revisión humana explícita.</div>
                  <button type="button" class="demo-btn demo-btn--ghost" data-demo-set="paid:false">Reiniciar</button>
                </div>
              `;
            }
            return `
              <div class="demo-card">
                <span class="demo-pill is-err">⚠ No reembolsable · S/ 840</span>
                <div class="demo-row" style="justify-content:space-between;">
                  <button type="button" class="demo-btn ${s.reviewed ? "is-active" : "demo-btn--ghost"}" data-demo-toggle="reviewed">${s.reviewed ? "☑ Revisé monto y fecha" : "☐ Marcar revisión"}</button>
                  ${s.reviewed ? `<button type="button" class="demo-btn demo-btn--primary" data-demo-set="paid:true">Confirmar</button>` : ""}
                </div>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-6", pin: 3 }
    },

    {
      id: "ctrl-6",
      section: "humanai",
      subgroup: "control",
      num: "#5.16",
      author: "Amershi et al. · Lew & Schumacher",
      badge: "Control Humano-IA · 6/6",
      title: "Personalización, Privacidad y Sesgos/Equidad",
      subtitle: "Editar preferencias, minimizar datos y cuestionar resultados injustos",
      summary: "Permitir revisar o restablecer cómo la IA personaliza sugerencias; explicar qué datos mínimos usa evitando exponer información sensible; y vigilar sesgos ofreciendo canales para cuestionar decisiones automatizadas.",
      realLifeExamples: [
        { place: "Streaming o e-commerce", detail: "Panel «Tus intereses» donde se puede borrar un tema puntual («Ya no recomendar esto») o pausar la personalización." },
        { place: "Banca o educación", detail: "Aviso claro de qué datos mínimos alimentan una evaluación y botón visible «Solicitar revisión humana»." },
        { place: "Reconocimiento de voz", detail: "Se entrena y prueba con distintos acentos e idiomas para evitar excluir a grupos de usuarios." }
      ],
      visualExamples: [
        {
          id: "ctrl-6-ex1",
          tag: "Preferencias",
          title: "Editar y pausar intereses de IA",
          caption: "Una preferencia pasada no siempre representa tu necesidad actual.",
          initialState: { prefDesign: true, prefGaming: true, paused: false },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row">
                  <button type="button" class="demo-btn ${s.prefDesign ? "is-active" : "demo-btn--ghost"}" data-demo-toggle="prefDesign">UX ${s.prefDesign ? "✓" : "✕"}</button>
                  <button type="button" class="demo-btn ${s.prefGaming ? "is-active" : "demo-btn--ghost"}" data-demo-toggle="prefGaming">Juegos ${s.prefGaming ? "✓" : "✕"}</button>
                  <button type="button" class="demo-btn ${s.paused ? "demo-btn--danger" : "demo-btn--ghost"}" data-demo-toggle="paused">${s.paused ? "IA pausada" : "Pausar IA"}</button>
                </div>
                <div class="demo-status">${s.paused
                  ? "Personalización pausada: ves catálogo general sin perfilado."
                  : `Feed según: ${[s.prefDesign ? "UX" : "", s.prefGaming ? "Juegos" : ""].filter(Boolean).join(" + ") || "Sin filtros activos"}`}</div>
              </div>
            `;
          }
        },
        {
          id: "ctrl-6-ex2",
          tag: "Privacidad",
          title: "Minimización de datos al servicio IA",
          caption: "Enviar solo lo estrictamente necesario protege datos personales frente a terceros.",
          initialState: { minimized: true },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-row" style="justify-content:space-between;">
                  <span class="demo-pill ${s.minimized ? "is-ok" : "is-err"}">${s.minimized ? "🔒 Datos mínimos" : "⚠ Exposición excesiva"}</span>
                  <button type="button" class="demo-btn demo-btn--primary" data-demo-toggle="minimized">Comparar</button>
                </div>
                <div class="demo-status">${s.minimized
                  ? "Enviado al modelo: <strong>solo tema y horario</strong> (sin nombre ni DNI)."
                  : "Riesgo: se envió correo, teléfono y dirección sin necesidad."}</div>
              </div>
            `;
          }
        },
        {
          id: "ctrl-6-ex3",
          tag: "Equidad",
          title: "Cuestionar decisión o sesgo",
          caption: "Todo sistema con IA debe ofrecer una vía accesible para apelar exclusiones.",
          initialState: { reported: false },
          render: function (s) {
            return `
              <div class="demo-card">
                <div class="demo-status">${s.reported
                  ? "✓ Caso #318 enviado a revisión humana; verás respuesta en 24 h."
                  : "⚖ El filtro automático excluyó sedes con rampa accesible."}</div>
                <button type="button" class="demo-btn ${s.reported ? "demo-btn--ghost" : "demo-btn--primary"}" data-demo-toggle="reported">${s.reported ? "Cancelar reporte" : "Cuestionar / Pedir revisión"}</button>
              </div>
            `;
          }
        }
      ],
      screenRef: { scr: "scr-6", pin: 4 }
    }
  ];

  if (window.HCIApp && typeof window.HCIApp.registerBlock === "function") {
    window.HCIApp.registerBlock(meta, principles);
  }
})();
