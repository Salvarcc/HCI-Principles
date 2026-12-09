/* ============================================================================
   js/data-screens.js
   6 Pantallas Anotadas (47/47), Mapa de Cobertura, Flashcards y Checklist UI
   ============================================================================ */
(function (HCI) {
  "use strict";

  HCI.screensData = [
    {
      id: "scr-1",
      tabLabel: "📱 1. CampusRide",
      badge: "Mobile 1 · Movilidad",
      badgeClass: "badge-norman",
      title: "«CampusRide» — Reserva rápida de transporte universitario",
      subtitle: "Cubre: Affordance, Signifier, Constraints, Visibilidad del estado, Reconocer antes que recordar, Considera situación del usuario, Predicción, Expectativas realistas, Multimodal.",
      device: "mobile",
      url: "",
      statusLeft: "08:42",
      statusRight: "5G · 88%",
      noteHint: "Aquí verás exactamente qué principio aplica en esa zona.",
      mockupHtml: `
        <div class="ui-bar hs-zone" data-scr="scr-1" data-pin="4" data-cat="nielsen" style="background:#F1F5F9;border-radius:8px;">
          <button type="button" class="hs-pin cat-nielsen" data-scr="scr-1" data-pin="4" aria-label="Pin 4">4</button>
          <strong>CampusRide</strong>
          <span style="font-size:0.72rem;font-weight:700;color:#0F766E;">Paso 2/3 · 2 libres</span>
        </div>
        <div class="hs-zone" data-scr="scr-1" data-pin="5" data-cat="nielsen">
          <button type="button" class="hs-pin cat-nielsen" data-scr="scr-1" data-pin="5" aria-label="Pin 5">5</button>
          <div style="font-size:0.7rem;color:#475569;font-weight:700;padding:0 4px;">Rutas recientes:</div>
          <div class="ui-chips"><span class="ui-chip on">Est. Angamos</span><span class="ui-chip">Javier Prado</span></div>
        </div>
        <div class="ui-card hs-zone" data-scr="scr-1" data-pin="8" data-cat="humanai">
          <button type="button" class="hs-pin cat-humanai" data-scr="scr-1" data-pin="8" aria-label="Pin 8">8</button>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span>📍 Destino: Campus Sur</span>
            <span class="ui-chip" style="background:#EFF6FF;color:#1D4ED8;">🎙️ Dictar</span>
          </div>
        </div>
        <div class="ui-card ai hs-zone" data-scr="scr-1" data-pin="7" data-cat="humanai">
          <button type="button" class="hs-pin cat-humanai" data-scr="scr-1" data-pin="7" aria-label="Pin 7">7</button>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;"><strong>Bus Línea B</strong><span class="ui-tag-ai">Predicción IA</span></div>
          <div>Llegada estimada: <strong>12–16 min</strong> (sujeto a tráfico)</div>
        </div>
        <div class="ui-card hs-zone" data-scr="scr-1" data-pin="2" data-cat="norman">
          <button type="button" class="hs-pin cat-norman" data-scr="scr-1" data-pin="2" aria-label="Pin 2">2</button>
          <div style="font-weight:700;margin-bottom:4px;">Elige horario (Lógica):</div>
          <div class="ui-chips">
            <span class="ui-chip" style="opacity:0.55;text-decoration:line-through;">08:00 Lleno</span>
            <span class="ui-chip on">09:15 ✓</span>
            <span class="ui-chip">10:00</span>
          </div>
        </div>
        <div class="ui-card hs-zone" data-scr="scr-1" data-pin="3" data-cat="norman">
          <button type="button" class="hs-pin cat-norman" data-scr="scr-1" data-pin="3" aria-label="Pin 3">3</button>
          <span>🔍 <span style="text-decoration:underline;color:#1D4ED8;font-weight:700;">Ver paradero en mapa →</span></span>
        </div>
        <div class="ui-card ok hs-zone" data-scr="scr-1" data-pin="6" data-cat="inclusive" style="padding:10px;text-align:center;">
          <button type="button" class="hs-pin cat-inclusive" data-scr="scr-1" data-pin="6" aria-label="Pin 6">6</button>
          <strong>Botones 48×48px</strong> · Uso cómodo a una mano en bus
        </div>
        <div class="ui-btn cta hs-zone" data-scr="scr-1" data-pin="1" data-cat="norman">
          <button type="button" class="hs-pin cat-norman" data-scr="scr-1" data-pin="1" aria-label="Pin 1">1</button>
          Confirmar reserva
        </div>
      `,
      pins: [
        { pin: 1, cat: "norman", catLabel: "Don Norman", title: "Affordance", desc: "El botón elevado con sombra inferior invita físicamente a presionarlo." },
        { pin: 2, cat: "norman", catLabel: "Don Norman", title: "Constraints (Restricciones: Lógica y Física)", desc: "El horario pasado «08:00 Lleno» está bloqueado y tachado para impedir reservas imposibles." },
        { pin: 3, cat: "norman", catLabel: "Don Norman", title: "Signifier (Significante)", desc: "Ícono de lupa + texto subrayado en azul con flecha indican dónde tocar." },
        { pin: 4, cat: "nielsen", catLabel: "Jakob Nielsen", title: "Visibilidad del estado del sistema", desc: "Muestra siempre «Paso 2/3» y «2 libres» para saber exactamente el avance." },
        { pin: 5, cat: "nielsen", catLabel: "Jakob Nielsen", title: "Reconocer antes que recordar", desc: "Chips visibles de rutas recientes evitan volver a recordar o escribir estaciones frecuentes." },
        { pin: 6, cat: "inclusive", catLabel: "Diseño Inclusivo", title: "Considera la situación del usuario", desc: "Áreas táctiles amplias de 48px abajo para quien viaja de pie con una mano (situacional)." },
        { pin: 7, cat: "humanai", catLabel: "Human-AI", title: "Predicción + Expectativas realistas", desc: "Muestra rango «12–16 min (sujeto a tráfico)» sin prometer exactitud falsa." },
        { pin: 8, cat: "humanai", catLabel: "Emerging Interfaces", title: "Interfaz Multimodal", desc: "Combina entrada por voz («🎙️ Dictar») y confirmación táctil visual conservando el estado." }
      ]
    },
    {
      id: "scr-2",
      tabLabel: "📱 2. Billetera Ágil",
      badge: "Mobile 2 · Finanzas",
      badgeClass: "badge-nielsen",
      title: "«Billetera Ágil» — Transferencias seguras y control de gastos",
      subtitle: "Cubre: Modelo Conceptual, Feedback, Control y libertad, Prevención de errores, Flexibilidad y eficiencia, Deja al usuario mandar, Detección, Clasificación.",
      device: "mobile",
      url: "",
      statusLeft: "14:20",
      statusRight: "Wi-Fi · 84%",
      noteHint: "Inspecciona cómo cada control evita errores financieros.",
      mockupHtml: `
        <div class="ui-grid-2 hs-zone" data-scr="scr-2" data-pin="1" data-cat="norman">
          <button type="button" class="hs-pin cat-norman" data-scr="scr-2" data-pin="1" aria-label="Pin 1">1</button>
          <div class="ui-card"><span>💳 Disponible</span><br><strong>S/ 640.00</strong></div>
          <div class="ui-card" style="background:#EFF6FF;"><span>🔒 Bóveda</span><br><strong>S/ 1,200</strong></div>
        </div>
        <div class="ui-card hs-zone" data-scr="scr-2" data-pin="5" data-cat="nielsen">
          <button type="button" class="hs-pin cat-nielsen" data-scr="scr-2" data-pin="5" aria-label="Pin 5">5</button>
          <div style="font-weight:700;margin-bottom:4px;">Atajos frecuentes:</div>
          <div class="ui-chips"><span class="ui-chip on">⚡ Repetir Luz</span><span class="ui-chip">🚇 Recarga Bus</span></div>
        </div>
        <div class="ui-card err hs-zone" data-scr="scr-2" data-pin="4" data-cat="nielsen">
          <button type="button" class="hs-pin cat-nielsen" data-scr="scr-2" data-pin="4" aria-label="Pin 4">4</button>
          <strong>⚠ Posible envío duplicado (S/ 85)</strong>
          <div>Ya enviaste S/ 85 hace 3 min. ¿Confirmar?</div>
          <div class="ui-chips"><span class="ui-chip">Cancelar</span><span class="ui-chip on">Sí, confirmar</span></div>
        </div>
        <div class="ui-card ai hs-zone" data-scr="scr-2" data-pin="7" data-cat="humanai">
          <button type="button" class="hs-pin cat-humanai" data-scr="scr-2" data-pin="7" aria-label="Pin 7">7</button>
          <strong>🛡 Alerta de consumo inusual</strong>
          <div>Cargo detectado fuera de tu zona habitual · [Bloquear] [Fui yo]</div>
        </div>
        <div class="ui-card hs-zone" data-scr="scr-2" data-pin="8" data-cat="humanai">
          <button type="button" class="hs-pin cat-humanai" data-scr="scr-2" data-pin="8" aria-label="Pin 8">8</button>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:6px;">
            <span>Metropolitano · S/ 5.00</span>
            <span class="ui-chip on">Transporte ✎</span>
          </div>
        </div>
        <div class="ui-card hs-zone" data-scr="scr-2" data-pin="6" data-cat="inclusive">
          <button type="button" class="hs-pin cat-inclusive" data-scr="scr-2" data-pin="6" aria-label="Pin 6">6</button>
          <span>🔔 Alertas promocionales: <strong>Desactivadas (tú mandas)</strong></span>
        </div>
        <div class="ui-card ok hs-zone" data-scr="scr-2" data-pin="2" data-cat="norman">
          <button type="button" class="hs-pin cat-norman" data-scr="scr-2" data-pin="2" aria-label="Pin 2">2</button>
          <strong>✓ S/ 50 movidos a Bóveda ahora mismo</strong>
        </div>
        <div class="ui-bar hs-zone" data-scr="scr-2" data-pin="3" data-cat="nielsen" style="background:#0F172A;color:#FFFFFF;border-radius:8px;">
          <button type="button" class="hs-pin cat-nielsen" data-scr="scr-2" data-pin="3" aria-label="Pin 3">3</button>
          <span>Operación lista</span>
          <span style="text-decoration:underline;color:#93C5FD;font-weight:800;">↺ Deshacer</span>
        </div>
      `,
      pins: [
        { pin: 1, cat: "norman", catLabel: "Don Norman", title: "Modelo Conceptual", desc: "Metáfora visual clara entre «💳 Disponible» (bolsillo) y «🔒 Bóveda» (caja fuerte)." },
        { pin: 2, cat: "norman", catLabel: "Don Norman", title: "Feedback (Retroalimentación)", desc: "Check verde inmediato confirma al instante que el movimiento a bóveda funcionó." },
        { pin: 3, cat: "nielsen", catLabel: "Jakob Nielsen", title: "Control y libertad del usuario", desc: "Botón visible «↺ Deshacer» ofrece salida de emergencia inmediata sin rehacer pasos." },
        { pin: 4, cat: "nielsen", catLabel: "Jakob Nielsen", title: "Prevención de errores", desc: "Modal de confirmación previo frena un pago duplicado antes de enviar dinero." },
        { pin: 5, cat: "nielsen", catLabel: "Jakob Nielsen", title: "Flexibilidad y eficiencia de uso", desc: "Atajos «⚡ Repetir Luz» aceleran pagos frecuentes para usuarios habituales." },
        { pin: 6, cat: "inclusive", catLabel: "Diseño Inclusivo", title: "Deja al usuario mandar", desc: "El usuario decide qué notificaciones recibir y cuándo pausar alertas." },
        { pin: 7, cat: "humanai", catLabel: "Human-AI", title: "Detección (IA)", desc: "Identifica anomalías fuera de patrón habitual y solicita decisión explícita humana." },
        { pin: 8, cat: "humanai", catLabel: "Human-AI", title: "Clasificación (IA) editable", desc: "Categoriza «Transporte» automáticamente pero incluye ícono «✎» para corregirla." }
      ]
    },
    {
      id: "scr-3",
      tabLabel: "⌚ 3. VitalRuta & AR",
      badge: "Mobile 3 + Emergentes · Salud & Bienestar",
      badgeClass: "badge-inclusive",
      title: "«VitalRuta» — App de salud, smartwatch y guía urbana AR",
      subtitle: "Cubre: Ofrece opciones, Agrega valor, Prioriza el contenido, Interfaz Vestible y Contextual, Interfaz Conversacional, Espacial / RA, Mapping.",
      device: "mobile",
      url: "",
      statusLeft: "14:45",
      statusRight: "Reloj conectado · 91%",
      noteHint: "Revisa Diseño Inclusivo e Interfaces Emergentes combinadas.",
      mockupHtml: `
        <div class="ui-card hs-zone" data-scr="scr-3" data-pin="3" data-cat="inclusive" style="background:#0F172A;color:#FFFFFF;">
          <button type="button" class="hs-pin cat-inclusive" data-scr="scr-3" data-pin="3" aria-label="Pin 3">3</button>
          <div style="font-size:0.7rem;color:#CBD5E1;">META PRINCIPAL DE HOY</div>
          <div style="font-size:1.25rem;font-weight:800;">4,200 / 5,000 pasos</div>
        </div>
        <div class="ui-card hs-zone" data-scr="scr-3" data-pin="1" data-cat="inclusive">
          <button type="button" class="hs-pin cat-inclusive" data-scr="scr-3" data-pin="1" aria-label="Pin 1">1</button>
          <div style="font-weight:700;margin-bottom:4px;">Registrar comida (elige tu vía):</div>
          <div class="ui-chips"><span class="ui-chip on">📷 Código</span><span class="ui-chip">🎙️ Voz</span><span class="ui-chip">⌨ Manual</span></div>
        </div>
        <div class="ui-card ok hs-zone" data-scr="scr-3" data-pin="2" data-cat="inclusive">
          <button type="button" class="hs-pin cat-inclusive" data-scr="scr-3" data-pin="2" aria-label="Pin 2">2</button>
          <span>🔊 <strong>Resumen en audio / Lectura fácil</strong> (útil con baja visión o caminando)</span>
        </div>
        <div class="ui-card hs-zone" data-scr="scr-3" data-pin="4" data-cat="humanai" style="border:2px solid #0F172A;background:#F1F5F9;">
          <button type="button" class="hs-pin cat-humanai" data-scr="scr-3" data-pin="4" aria-label="Pin 4">4</button>
          <strong>⌚ Smartwatch (Vestible):</strong> «Sal ahora, congestión en Av. Arequipa» · [OK] [Silenciar]
        </div>
        <div class="ui-card ai hs-zone" data-scr="scr-3" data-pin="5" data-cat="humanai">
          <button type="button" class="hs-pin cat-humanai" data-scr="scr-3" data-pin="5" aria-label="Pin 5">5</button>
          <strong>💬 Asistente (Con/Sin IA):</strong> «Caminé 20 min» → Propone: <em>+1,800 pasos</em> [Confirmar]
        </div>
        <div class="ui-card hs-zone" data-scr="scr-3" data-pin="6" data-cat="humanai" style="background:#0F172A;color:#38BDF8;">
          <button type="button" class="hs-pin cat-humanai" data-scr="scr-3" data-pin="6" aria-label="Pin 6">6</button>
          <strong>🕶 Vista Espacial / RA:</strong> Flecha ➡ Parque 150m (por cámara/GPS, sin obstruir vista)
        </div>
        <div class="ui-card hs-zone" data-scr="scr-3" data-pin="7" data-cat="norman">
          <button type="button" class="hs-pin cat-norman" data-scr="scr-3" data-pin="7" aria-label="Pin 7">7</button>
          <div style="display:flex;justify-content:space-between;font-size:0.72rem;font-weight:700;"><span>Suave (–)</span><span>Intensidad</span><span>Intenso (+)</span></div>
          <div style="height:8px;background:#E2E8F0;border-radius:99px;margin-top:5px;position:relative;"><div style="width:68%;height:100%;background:#2563EB;border-radius:99px;"></div></div>
        </div>
      `,
      pins: [
        { pin: 1, cat: "inclusive", catLabel: "Diseño Inclusivo", title: "Ofrece opciones", desc: "Múltiples vías equivalentes para la misma tarea: cámara/código, dictado por voz o teclado manual." },
        { pin: 2, cat: "inclusive", catLabel: "Diseño Inclusivo", title: "Agrega valor", desc: "El audio pensado para discapacidad visual aporta utilidad real a cualquier usuario que camina." },
        { pin: 3, cat: "inclusive", catLabel: "Diseño Inclusivo", title: "Prioriza el contenido", desc: "El dato crítico («4,200 / 5,000 pasos») ocupa el foco superior en escala grande sin ruido." },
        { pin: 4, cat: "humanai", catLabel: "Emerging Interfaces", title: "Vestible y Contextual", desc: "Microinteracción en reloj inteligente adaptada al momento/contexto (con opción de silenciar)." },
        { pin: 5, cat: "humanai", catLabel: "Emerging Interfaces", title: "Interfaz Conversacional", desc: "Interpreta diálogo natural (con IA) o botones rápidos fijos (sin IA) y pide confirmación." },
        { pin: 6, cat: "humanai", catLabel: "Emerging Interfaces", title: "Espacial / Realidad Aumentada (RA)", desc: "Superpone indicación direccional sobre cámara real (con o sin IA) cuidando la seguridad." },
        { pin: 7, cat: "norman", catLabel: "Don Norman", title: "Mapping (Mapeo)", desc: "Mover el deslizador hacia la derecha incrementa el valor de intensidad de forma natural." }
      ]
    },
    {
      id: "scr-4",
      tabLabel: "🖥️ 4. AulaAbierta",
      badge: "Desktop 1 · Educación",
      badgeClass: "badge-brown",
      title: "«AulaAbierta» — Lección web alcanzada por enlace directo",
      subtitle: "Cubre: Navegación enfocada, Puertas de entrada, Revelación, Opciones (AI), Experiencias comparables, Ayuda y documentación, Consistencia y estándares, Generación + Transparencia y Explicabilidad.",
      device: "desktop",
      url: "aulaabierta.edu/ux/hci/sesion-4",
      statusLeft: "",
      statusRight: "",
      noteHint: "Observa Arquitectura de Información y Accesibilidad en Desktop.",
      mockupHtml: `
        <div class="ui-bar hs-zone" data-scr="scr-4" data-pin="1" data-cat="brown" style="background:#0F172A;color:#FFFFFF;border-radius:8px;flex-wrap:wrap;gap:6px;">
          <span style="display:inline-flex;align-items:center;gap:5px;">
            <strong>AulaAbierta</strong>
            <button type="button" class="hs-pin cat-brown pin-inline" data-scr="scr-4" data-pin="1" style="position:static;display:inline-grid;place-items:center;flex-shrink:0;margin:0;" aria-label="Pin 1">1</button>
          </span>
          <span class="hs-zone" data-scr="scr-4" data-pin="4" data-cat="brown" style="display:inline-flex;align-items:center;gap:5px;padding:2px 8px;background:rgba(255,255,255,0.14);border-radius:6px;">
            <span>Cursos · Biblioteca · Calendario</span>
            <button type="button" class="hs-pin cat-brown pin-inline" data-scr="scr-4" data-pin="4" style="position:static;display:inline-grid;place-items:center;flex-shrink:0;margin:0;" aria-label="Pin 4">4</button>
          </span>
          <span class="hs-zone" data-scr="scr-4" data-pin="7" data-cat="nielsen" style="display:inline-flex;align-items:center;gap:5px;padding:2px 6px;">
            <span>🔍 · Ayuda · Perfil</span>
            <button type="button" class="hs-pin cat-nielsen pin-inline" data-scr="scr-4" data-pin="7" style="position:static;display:inline-grid;place-items:center;flex-shrink:0;margin:0;" aria-label="Pin 7">7</button>
          </span>
        </div>
        <div class="ui-card hs-zone" data-scr="scr-4" data-pin="2" data-cat="brown" style="padding:6px 10px;">
          <button type="button" class="hs-pin cat-brown" data-scr="scr-4" data-pin="2" aria-label="Pin 2">2</button>
          Inicio &gt; Diseño UX &gt; HCI &gt; <strong>Sesión 4: Heurísticas</strong>
        </div>
        <div class="ui-grid-2">
          <div style="display:flex;flex-direction:column;gap:8px;min-width:0;">
            <div class="ui-card hs-zone" data-scr="scr-4" data-pin="5" data-cat="inclusive" style="background:#0F172A;color:#FFFFFF;text-align:center;padding:16px 8px;">
              <button type="button" class="hs-pin cat-inclusive" data-scr="scr-4" data-pin="5" aria-label="Pin 5">5</button>
              <div style="font-size:1.3rem;">▶</div>
              <div style="font-size:0.72rem;background:rgba(255,255,255,0.16);padding:4px;border-radius:5px;margin-top:6px;">[CC] Subtítulos · Transcripción PDF</div>
            </div>
            <div class="ui-card ai hs-zone" data-scr="scr-4" data-pin="8" data-cat="humanai">
              <button type="button" class="hs-pin cat-humanai" data-scr="scr-4" data-pin="8" aria-label="Pin 8">8</button>
              <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;"><strong>Resumen de clase</strong><span class="ui-tag-ai">Generado por IA</span></div>
              <div>Citas verificables: <u>04:12</u>, <u>11:30</u> · [Editar] [Reportar]</div>
            </div>
          </div>
          <div style="display:flex;flex-direction:column;gap:8px;min-width:0;">
            <div class="ui-card hs-zone" data-scr="scr-4" data-pin="3" data-cat="brown">
              <button type="button" class="hs-pin cat-brown" data-scr="scr-4" data-pin="3" aria-label="Pin 3">3</button>
              <strong>Temario (Acordeón):</strong>
              <div>▸ Sem. 1: ISO 9241</div>
              <div>▾ Sem. 2: Lectura + Actividad</div>
              <div>▸ Sem. 3: Human-AI</div>
            </div>
            <div class="ui-card hs-zone" data-scr="scr-4" data-pin="6" data-cat="nielsen">
              <button type="button" class="hs-pin cat-nielsen" data-scr="scr-4" data-pin="6" aria-label="Pin 6">6</button>
              <strong>Entrega de taller (PDF)</strong>
              <div>Máx. 10 MB · <u style="color:#1D4ED8;">¿Cómo comprimir mi PDF?</u></div>
            </div>
          </div>
        </div>
      `,
      pins: [
        { pin: 1, cat: "brown", catLabel: "Dan Brown · AI", title: "Navegación enfocada", desc: "Separa la navegación de estudio (Cursos, Biblioteca) de utilidades de cuenta sin mezclar criterios." },
        { pin: 2, cat: "brown", catLabel: "Dan Brown · AI", title: "Puertas de entrada", desc: "Las migas de pan ubican al estudiante aunque llegue directo a esta página por un enlace externo." },
        { pin: 3, cat: "brown", catLabel: "Dan Brown · AI", title: "Revelación (Divulgación progresiva)", desc: "El temario muestra solo títulos y expande lecturas y actividades únicamente cuando el usuario hace clic." },
        { pin: 4, cat: "brown", catLabel: "Dan Brown · AI", title: "Opciones", desc: "Pocas categorías claras (3 principales) en lugar de un menú saturado para decidir sin fricción." },
        { pin: 5, cat: "inclusive", catLabel: "Diseño Inclusivo", title: "Proporciona experiencias comparables", desc: "Video con subtítulos [CC] y transcripción equivalente para lograr la misma comprensión." },
        { pin: 6, cat: "nielsen", catLabel: "Jakob Nielsen", title: "Ayuda y documentación", desc: "Enlace contextual «¿Cómo comprimir mi PDF?» justo en el punto donde surge la duda." },
        { pin: 7, cat: "nielsen", catLabel: "Jakob Nielsen", title: "Consistencia y estándares", desc: "Íconos estándar (🔍 lupa para buscar) y estructura repetida de forma predecible en todo el sitio." },
        { pin: 8, cat: "humanai", catLabel: "Human-AI", title: "Generación + Transparencia y Explicabilidad", desc: "Etiqueta «Generado por IA», muestra citas exactas (04:12) para verificar y botones para corregir." }
      ]
    },
    {
      id: "scr-5",
      tabLabel: "🖥️ 5. MercadoDirecto",
      badge: "Desktop 2 · E-commerce",
      badgeClass: "badge-brown",
      title: "«MercadoDirecto» — Catálogo comparativo y recuperación de errores",
      subtitle: "Cubre: Objetos, Clasificación múltiple, Ejemplos, Crecimiento, Diseño estético y minimalista, Correspondencia mundo real, Recuperarse de errores, Recomendación + Confianza calibrada.",
      device: "desktop",
      url: "mercadodirecto.pe/buscar?q=escritorio",
      statusLeft: "",
      statusRight: "",
      noteHint: "Revisa Objetos, Minimalismo, Errores y Recomendadores explicables.",
      mockupHtml: `
        <div class="ui-card hs-zone" data-scr="scr-5" data-pin="3" data-cat="brown">
          <button type="button" class="hs-pin cat-brown" data-scr="scr-5" data-pin="3" aria-label="Pin 3">3</button>
          🔍 <strong>Ejemplos:</strong> «silla ergonómica», «teclado silencioso», «lámpara LED»
        </div>
        <div class="ui-card ai hs-zone" data-scr="scr-5" data-pin="8" data-cat="humanai">
          <button type="button" class="hs-pin cat-humanai" data-scr="scr-5" data-pin="8" aria-label="Pin 8">8</button>
          <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:4px;">
            <span><span class="ui-tag-ai">Recomendado IA</span> Coincide 88% (envío hoy + 4.8★)</span>
            <span class="ui-chip">Cambiar a: Menor precio ▾</span>
          </div>
        </div>
        <div class="ui-grid-2">
          <div class="ui-card hs-zone" data-scr="scr-5" data-pin="2" data-cat="brown">
            <button type="button" class="hs-pin cat-brown" data-scr="scr-5" data-pin="2" aria-label="Pin 2">2</button>
            <strong>Filtrar por (Múltiple):</strong>
            <div>☑ Precio · ☑ Envío hoy · ☑ 4★+ · ☑ Marca</div>
          </div>
          <div class="ui-card hs-zone" data-scr="scr-5" data-pin="6" data-cat="nielsen">
            <button type="button" class="hs-pin cat-nielsen" data-scr="scr-5" data-pin="6" aria-label="Pin 6">6</button>
            <strong>Lenguaje cercano:</strong> «Llega mañana gratis · Paga sin intereses»
          </div>
        </div>
        <div class="ui-grid-2">
          <div class="ui-card hs-zone" data-scr="scr-5" data-pin="1" data-cat="brown">
            <button type="button" class="hs-pin cat-brown" data-scr="scr-5" data-pin="1" aria-label="Pin 1">1</button>
            <strong>Soporte Laptop (Objeto)</strong>
            <div>Precio: S/ 89 · <span style="color:#047857;">En stock</span> · [Guardar]</div>
          </div>
          <div class="ui-card hs-zone" data-scr="scr-5" data-pin="5" data-cat="nielsen">
            <button type="button" class="hs-pin cat-nielsen" data-scr="scr-5" data-pin="5" aria-label="Pin 5">5</button>
            <strong>Lámpara LED</strong>
            <div>S/ 119 · Llega hoy · (solo 3 datos limpios)</div>
          </div>
        </div>
        <div class="ui-card err hs-zone" data-scr="scr-5" data-pin="7" data-cat="nielsen">
          <button type="button" class="hs-pin cat-nielsen" data-scr="scr-5" data-pin="7" aria-label="Pin 7">7</button>
          <strong>Cupón «VERANO» venció ayer.</strong> Tienes envío gratis activo: <u style="color:#1D4ED8;">Aplicar ahora</u>
        </div>
        <div class="ui-card hs-zone" data-scr="scr-5" data-pin="4" data-cat="brown" style="text-align:center;">
          <button type="button" class="hs-pin cat-brown" data-scr="scr-5" data-pin="4" aria-label="Pin 4">4</button>
          Grilla modular escalable: <strong>Página 1 de 24</strong> (240 resultados)
        </div>
      `,
      pins: [
        { pin: 1, cat: "brown", catLabel: "Dan Brown · AI", title: "Objetos", desc: "Cada producto funciona como entidad viva con atributos (precio), estado (en stock) y acciones (guardar)." },
        { pin: 2, cat: "brown", catLabel: "Dan Brown · AI", title: "Clasificación múltiple", desc: "Múltiples rutas para hallar el mismo artículo: precio, fecha de entrega, calificación o marca." },
        { pin: 3, cat: "brown", catLabel: "Dan Brown · AI", title: "Ejemplos", desc: "Muestra búsquedas de ejemplo reales para aclarar rápidamente qué ofrece el catálogo." },
        { pin: 4, cat: "brown", catLabel: "Dan Brown · AI", title: "Crecimiento", desc: "Grilla con paginación soporta agregar cientos de productos nuevos sin romper la estructura." },
        { pin: 5, cat: "nielsen", catLabel: "Jakob Nielsen", title: "Diseño estético y minimalista", desc: "Muestra solo nombre, precio y entrega en cada tarjeta, sin relleno irrelevante." },
        { pin: 6, cat: "nielsen", catLabel: "Jakob Nielsen", title: "Correspondencia con el mundo real", desc: "Frases cotidianas («Llega mañana gratis») en vez de códigos logísticos internos." },
        { pin: 7, cat: "nielsen", catLabel: "Jakob Nielsen", title: "Ayudar a reconocer, diagnosticar y recuperarse de errores", desc: "Explica en claro por qué falló el cupón y ofrece recuperación directa («Aplicar envío gratis»)." },
        { pin: 8, cat: "humanai", catLabel: "Human-AI", title: "Recomendación + Confianza calibrada", desc: "Muestra coincidencia del 88% (no 100% ciego) y permite cambiar al orden manual por precio." }
      ]
    },
    {
      id: "scr-6",
      tabLabel: "🖥️ 6. ViajeSeguro IA",
      badge: "Desktop 3 · Agentes & Control Humano",
      badgeClass: "badge-humanai",
      title: "«ViajeSeguro» — Planificador de itinerario con agente supervisado",
      subtitle: "Cubre: Interfaz Agéntica, Control compartido / Human-in-the-loop, Costos de error y reversibilidad, Personalización/Privacidad/Sesgos, Sé consistente, Constraints Cultural.",
      device: "desktop",
      url: "viajeseguro.app/planificador-agente",
      statusLeft: "",
      statusRight: "",
      noteHint: "Observa cómo se controla un agente sin perder la agencia humana.",
      mockupHtml: `
        <div class="ui-bar hs-zone" data-scr="scr-6" data-pin="5" data-cat="inclusive" style="background:#0F172A;color:#FFFFFF;border-radius:8px;flex-wrap:wrap;gap:6px;">
          <button type="button" class="hs-pin cat-inclusive" data-scr="scr-6" data-pin="5" aria-label="Pin 5">5</button>
          <strong>ViajeSeguro</strong>
          <span>🔍 Buscar · 📅 Fechas · 🔔 Alertas · 👤 Perfil</span>
        </div>
        <div class="ui-card ai hs-zone" data-scr="scr-6" data-pin="1" data-cat="humanai">
          <button type="button" class="hs-pin cat-humanai" data-scr="scr-6" data-pin="1" aria-label="Pin 1">1</button>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:4px;flex-wrap:wrap;"><strong>Plan del Agente (Permiso máx. S/ 900)</strong><span class="ui-tag-ai">Interfaz Agéntica</span></div>
          <div>✓ 1. Comparó 5 vuelos · ✓ 2. Armó borrador reversible</div>
        </div>
        <div class="ui-card hs-zone" data-scr="scr-6" data-pin="3" data-cat="humanai" style="background:#FFFBEB;border-color:#F59E0B;">
          <button type="button" class="hs-pin cat-humanai" data-scr="scr-6" data-pin="3" aria-label="Pin 3">3</button>
          <strong>⏸ Acción irreversible (Costo alto):</strong> Emitir pago S/ 840 requiere tu aprobación
        </div>
        <div class="ui-card hs-zone" data-scr="scr-6" data-pin="2" data-cat="humanai">
          <button type="button" class="hs-pin cat-humanai" data-scr="scr-6" data-pin="2" aria-label="Pin 2">2</button>
          <div style="font-weight:700;margin-bottom:4px;">Control compartido (Human-in-the-loop):</div>
          <div class="ui-chips">
            <span class="ui-chip on">✓ Aprobar</span>
            <span class="ui-chip">✎ Editar tramo</span>
            <span class="ui-chip">✕ Rechazar</span>
            <span class="ui-chip">Modo manual</span>
          </div>
        </div>
        <div class="ui-card hs-zone" data-scr="scr-6" data-pin="4" data-cat="humanai">
          <button type="button" class="hs-pin cat-humanai" data-scr="scr-6" data-pin="4" aria-label="Pin 4">4</button>
          <strong>🔒 Privacidad y Sesgos:</strong> Datos usados: fechas y presupuesto · <u>Borrar historial</u> · <u>Pedir revisión</u>
        </div>
        <div class="ui-grid-2 hs-zone" data-scr="scr-6" data-pin="6" data-cat="norman" style="padding:4px;">
          <button type="button" class="hs-pin cat-norman" data-scr="scr-6" data-pin="6" aria-label="Pin 6">6</button>
          <div class="ui-btn cta">Cancelar viaje (Rojo)</div>
          <div class="ui-btn green">Confirmar pago (Verde)</div>
        </div>
      `,
      pins: [
        { pin: 1, cat: "humanai", catLabel: "Emerging Interfaces", title: "Interfaz Agéntica", desc: "Muestra cada paso realizado por el agente bajo límites claros de presupuesto y permisos." },
        { pin: 2, cat: "humanai", catLabel: "Human-AI", title: "Control compartido / Human-in-the-loop", desc: "Permite aprobar, editar, rechazar o cambiar a búsqueda manual antes de cualquier ejecución." },
        { pin: 3, cat: "humanai", catLabel: "Human-AI", title: "Costos de error y reversibilidad", desc: "El borrador es automático y reversible; el cobro irreversible exige pausa y confirmación humana." },
        { pin: 4, cat: "humanai", catLabel: "Human-AI", title: "Personalización, Privacidad y Sesgos", desc: "Transparenta qué datos se usan, deja borrar el historial y solicitar revisión ante sesgos." },
        { pin: 5, cat: "inclusive", catLabel: "Diseño Inclusivo", title: "Sé consistente", desc: "Mismos íconos universales (lupa, calendario, perfil) y jerarquía visual consistente entre pantallas." },
        { pin: 6, cat: "norman", catLabel: "Don Norman", title: "Constraints (Restricción Cultural)", desc: "Rojo a la izquierda para «Cancelar» (riesgo/detener) y verde a la derecha para «Confirmar»." }
      ]
    }
  ];

  HCI.principleMapData = [
    { id: "norman-1", name: "Affordance", cat: "norman", scr: "scr-1", pin: 1 },
    { id: "norman-2", name: "Signifier (Significante)", cat: "norman", scr: "scr-1", pin: 3 },
    { id: "norman-3", name: "Feedback (Retroalimentación)", cat: "norman", scr: "scr-2", pin: 2 },
    { id: "norman-4", name: "Constraints (Restricciones)", cat: "norman", scr: "scr-1", pin: 2 },
    { id: "norman-5", name: "Mapping (Mapeo)", cat: "norman", scr: "scr-3", pin: 7 },
    { id: "norman-6", name: "Modelo Conceptual", cat: "norman", scr: "scr-2", pin: 1 },

    { id: "nielsen-1", name: "Visibilidad del estado", cat: "nielsen", scr: "scr-1", pin: 4 },
    { id: "nielsen-2", name: "Correspondencia mundo real", cat: "nielsen", scr: "scr-5", pin: 6 },
    { id: "nielsen-3", name: "Control y libertad", cat: "nielsen", scr: "scr-2", pin: 3 },
    { id: "nielsen-4", name: "Consistencia y estándares", cat: "nielsen", scr: "scr-4", pin: 7 },
    { id: "nielsen-5", name: "Prevención de errores", cat: "nielsen", scr: "scr-2", pin: 4 },
    { id: "nielsen-6", name: "Reconocer antes que recordar", cat: "nielsen", scr: "scr-1", pin: 5 },
    { id: "nielsen-7", name: "Flexibilidad y eficiencia", cat: "nielsen", scr: "scr-2", pin: 5 },
    { id: "nielsen-8", name: "Diseño estético y minimalista", cat: "nielsen", scr: "scr-5", pin: 5 },
    { id: "nielsen-9", name: "Reconocer y recuperarse de errores", cat: "nielsen", scr: "scr-5", pin: 7 },
    { id: "nielsen-10", name: "Ayuda y documentación", cat: "nielsen", scr: "scr-4", pin: 6 },

    { id: "brown-1", name: "Objetos", cat: "brown", scr: "scr-5", pin: 1 },
    { id: "brown-2", name: "Opciones", cat: "brown", scr: "scr-4", pin: 4 },
    { id: "brown-3", name: "Revelación", cat: "brown", scr: "scr-4", pin: 3 },
    { id: "brown-4", name: "Puertas de entrada", cat: "brown", scr: "scr-4", pin: 2 },
    { id: "brown-5", name: "Clasificación múltiple", cat: "brown", scr: "scr-5", pin: 2 },
    { id: "brown-6", name: "Ejemplos", cat: "brown", scr: "scr-5", pin: 3 },
    { id: "brown-7", name: "Navegación enfocada", cat: "brown", scr: "scr-4", pin: 1 },
    { id: "brown-8", name: "Crecimiento", cat: "brown", scr: "scr-5", pin: 4 },

    { id: "inclusive-1", name: "Experiencias comparables", cat: "inclusive", scr: "scr-4", pin: 5 },
    { id: "inclusive-2", name: "Considera situación del usuario", cat: "inclusive", scr: "scr-1", pin: 6 },
    { id: "inclusive-3", name: "Sé consistente", cat: "inclusive", scr: "scr-6", pin: 5 },
    { id: "inclusive-4", name: "Deja al usuario mandar", cat: "inclusive", scr: "scr-2", pin: 6 },
    { id: "inclusive-5", name: "Ofrece opciones", cat: "inclusive", scr: "scr-3", pin: 1 },
    { id: "inclusive-6", name: "Prioriza el contenido", cat: "inclusive", scr: "scr-3", pin: 3 },
    { id: "inclusive-7", name: "Agrega valor", cat: "inclusive", scr: "scr-3", pin: 2 },

    { id: "ai-cap-1", name: "IA: Recomendación", cat: "humanai", scr: "scr-5", pin: 8 },
    { id: "ai-cap-2", name: "IA: Clasificación", cat: "humanai", scr: "scr-2", pin: 8 },
    { id: "ai-cap-3", name: "IA: Predicción", cat: "humanai", scr: "scr-1", pin: 7 },
    { id: "ai-cap-4", name: "IA: Generación", cat: "humanai", scr: "scr-4", pin: 8 },
    { id: "ai-cap-5", name: "IA: Detección", cat: "humanai", scr: "scr-2", pin: 7 },
    { id: "em-1", name: "Interfaz Conversacional", cat: "humanai", scr: "scr-3", pin: 5 },
    { id: "em-2", name: "Interfaz Multimodal", cat: "humanai", scr: "scr-1", pin: 8 },
    { id: "em-3", name: "Espacial / RA", cat: "humanai", scr: "scr-3", pin: 6 },
    { id: "em-4", name: "Vestible y Contextual", cat: "humanai", scr: "scr-3", pin: 4 },
    { id: "em-5", name: "Interfaz Agéntica", cat: "humanai", scr: "scr-6", pin: 1 },
    { id: "ctrl-1", name: "Expectativas realistas", cat: "humanai", scr: "scr-1", pin: 7 },
    { id: "ctrl-2", name: "Transparencia y Explicabilidad", cat: "humanai", scr: "scr-4", pin: 8 },
    { id: "ctrl-3", name: "Confianza calibrada", cat: "humanai", scr: "scr-5", pin: 8 },
    { id: "ctrl-4", name: "Control compartido / HITL", cat: "humanai", scr: "scr-6", pin: 2 },
    { id: "ctrl-5", name: "Costos de error y reversibilidad", cat: "humanai", scr: "scr-6", pin: 3 },
    { id: "ctrl-6", name: "Personalización, Privacidad y Sesgos", cat: "humanai", scr: "scr-6", pin: 4 }
  ];

  HCI.flashcardsData = [
    {
      q: "¿Cuál es la diferencia entre Affordance y Signifier (Don Norman)?",
      a: "Affordance es la posibilidad de acción percibida en el objeto (p. ej., un botón sugiere ser pulsado). Signifier es la señal perceptible explícita (ícono, etiqueta, sombra, flecha) que indica dónde y cómo actuar."
    },
    {
      q: "¿Cuáles son los 3 tipos de Constraints (Restricciones) de Don Norman?",
      a: "1) Física (limita físicamente rango/formato, ej. teclado numérico), 2) Lógica (deshabilita opciones según reglas previas, ej. fechas pasadas), 3) Cultural (convenciones compartidas, ej. rojo=peligro, verde=confirmar)."
    },
    {
      q: "¿En qué se diferencian Nielsen H5 (Prevención) y H9 (Recuperación de errores)?",
      a: "H5 evita que el error suceda (confirmaciones, restricciones, validaciones en vivo). H9 actúa cuando el error ya ocurrió: explica en lenguaje claro qué pasó y cómo recuperarse."
    },
    {
      q: "¿Qué significa 'Diseño estético y minimalista' (Nielsen H8)?",
      a: "No significa quitar información necesaria, sino jerarquizar y eliminar ruido visual irrelevante que compite con las tareas principales."
    },
    {
      q: "Menciona los 8 Principios de Arquitectura de Información de Dan Brown",
      a: "1. Objetos, 2. Opciones, 3. Revelación (divulgación progresiva), 4. Puertas de entrada, 5. Clasificación múltiple, 6. Ejemplos, 7. Navegación enfocada, 8. Crecimiento."
    },
    {
      q: "¿Qué exige la regla Responsive de la UPC respecto al contenido web vs. móvil?",
      a: "Una única Arquitectura de Información 100% responsive; la versión móvil debe conservar al menos el 80% de contenidos y funcionalidades priorizadas (el 20% restante solo se excluye/adapta si se justifica)."
    },
    {
      q: "¿Cuál es el espectro de limitaciones en 'Considera la situación del usuario' (Diseño Inclusivo)?",
      a: "Permanente (condición continua, ej. ceguera), Temporal (lesión o estado pasajero, ej. brazo enyesado) y Situacional / Contextual (entorno momentáneo, ej. ruido en el bus o reflejo solar)."
    },
    {
      q: "¿Las interfaces emergentes siempre usan Inteligencia Artificial?",
      a: "NO. Human-AI Interaction estudia sistemas inteligentes, mientras Emerging Interfaces estudia modalidades (Conversacional, Multimodal, Espacial/RA, Vestible, Agéntica). Pueden usarse CON IA o SIN IA (por reglas, marcadores QR o árboles fijos)."
    },
    {
      q: "¿Cuáles son las 5 capacidades comunes de la IA según U4S14?",
      a: "1. Recomendación, 2. Clasificación, 3. Predicción, 4. Generación, 5. Detección (¡cuidado con la ortografía exacta: Detección!)."
    },
    {
      q: "¿Cómo funciona la Regla 60-30-10 en el diseño visual de interfaces?",
      a: "60% Color Dominante (fondos neutros y espacios amplios que evitan fatiga visual), 30% Color Secundario (tarjetas, encabezados, estructura y tipografía principal) y 10% Color de Acento (botones CTA, estados activos y focos de acción con alto contraste)."
    }
  ];

  HCI.checklistData = [
    {
      id: "chk-interaccion",
      title: "Interacción y Affordance (Don Norman)",
      detail: "Controles con affordance clara, significantes perceptibles, restricciones (física, lógica y cultural), mapeo natural y feedback inmediato."
    },
    {
      id: "chk-usabilidad",
      title: "Usabilidad y Salidas de Emergencia (Jakob Nielsen)",
      detail: "Estado visible del sistema, botón «Deshacer» ante acciones críticas, prevención antes de errores irreversibles, consistencia y mensajes claros de recuperación."
    },
    {
      id: "chk-arquitectura",
      title: "Arquitectura de Información (Dan Brown)",
      detail: "Navegación enfocada sin menús saturados, puertas de entrada con migas de pan, divulgación progresiva (revelación), clasificación múltiple y ejemplos concretos."
    },
    {
      id: "chk-inclusivo",
      title: "Diseño Inclusivo y Responsive (UPC)",
      detail: "Experiencias comparables (subtítulos CC y transcripción), al menos 80% de contenido en móvil, múltiples vías de entrada y control real del usuario sobre alertas y ritmo."
    },
    {
      id: "chk-humanai",
      title: "Control Humano-IA e Interfaces Emergentes",
      detail: "Expectativas realistas desde el inicio, etiquetas claras de IA con fuentes explicables, confianza calibrada, human-in-the-loop y confirmación antes de acciones de alto costo."
    },
    {
      id: "chk-visual",
      title: "Diseño Visual y Regla 60-30-10",
      detail: "Jerarquía equilibrada con 60% fondo dominante, 30% estructura/tinta, 10% acento CTA, contraste WCAG AA (≥ 4.5:1) y cero desbordamiento horizontal en móvil."
    }
  ];
})(window.HCIApp = window.HCIApp || {});
