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
    id: "brown",
    viewId: "view-brown",
    title: "3 · Principios de Arquitectura de Información (Dan Brown)",
    subtitle: "Cómo estructurar contenidos, tarjetas, filtros y navegación para que nadie se pierda.",
    pillCount: "8 principios oficiales",
    callout: "",
    subgroups: []
  };

  var principles = [
    {
      id: "brown-1",
      section: "brown",
      subgroup: "",
      num: "#3.1",
      author: "Dan Brown",
      badge: "Dan Brown · AI",
      title: "Objetos",
      subtitle: "Tratar el contenido como entidades con atributos y ciclo de vida",
      summary: "El contenido no son solo páginas sueltas, sino entidades reales con atributos, relaciones y estados propios que evolucionan durante su ciclo de vida.",
      realLifeExamples: [
        { place: "Ficha de biblioteca", detail: "Cada libro es una entidad con código, autor y estado (disponible, prestado, en reparación) que define qué acciones permite." },
        { place: "Plataforma de cursos", detail: "Cada «Curso» es un objeto con docente, créditos, horario y estados (abierto, en progreso, completado)." },
        { place: "Pedido de e-commerce", detail: "Cada «Pedido» reúne código, artículos, dirección, estado de envío y acciones contextuales (rastrear, cancelar, devolver)." }
      ],
      visualExamples: [
        {
          id: "brown-1-ex1",
          tag: "Ciclo de vida",
          title: "Estados del objeto Reserva",
          caption: "Cambiar el estado del objeto actualiza sus acciones válidas al instante.",
          initialState: { stage: "reservada" },
          render: function (state) {
            var map = {
              reservada: { label: "1. Reservada", pill: "is-warn", action: "Confirmar check-in", next: "en_uso", info: "Sala SAL-208 · 6 pers." },
              en_uso: { label: "2. En uso", pill: "is-ok", action: "Finalizar uso", next: "finalizada", info: "Pantalla HDMI activa" },
              finalizada: { label: "3. Finalizada", pill: "", action: "Volver a reservar", next: "reservada", info: "Disponible para nuevo turno" }
            };
            var cur = map[state.stage] || map.reservada;
            return (
              '<div class="demo-col">' +
                '<div class="demo-row" style="justify-content:space-between;align-items:center;">' +
                  '<strong style="font-size:0.78rem;">Objeto: SAL-208</strong>' +
                  '<span class="demo-pill ' + cur.pill + '">' + cur.label + '</span>' +
                '</div>' +
                '<div class="demo-card" style="font-size:0.76rem;padding:8px;">' +
                  '<div><strong>Capacidad:</strong> 6 personas</div>' +
                  '<div><strong>Detalle:</strong> ' + cur.info + '</div>' +
                '</div>' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn demo-btn--primary" data-demo-set="stage:' + cur.next + '">' + cur.action + '</button>' +
                  '<button type="button" class="demo-btn demo-btn--ghost" data-demo-cycle="stage:reservada,en_uso,finalizada">Ciclar estado</button>' +
                '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-1-ex2",
          tag: "Vistas del objeto",
          title: "Un mismo objeto, 2 vistas",
          caption: "Los atributos estructurados permiten mostrar resumen o detalle sin duplicar datos.",
          initialState: { view: "tarjeta" },
          render: function (state) {
            var isCard = state.view === "tarjeta";
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (isCard ? "is-active" : "") + '" data-demo-set="view:tarjeta">Vista tarjeta</button>' +
                  '<button type="button" class="demo-btn ' + (!isCard ? "is-active" : "") + '" data-demo-set="view:detalle">Vista detalle</button>' +
                '</div>' +
                '<div class="demo-card" style="font-size:0.76rem;padding:8px;">' +
                  '<div style="font-weight:700;color:#1E3A8A;">Curso: Arquitectura de Información</div>' +
                  (isCard
                    ? '<div class="demo-status" style="margin-top:4px;">Estado: Abierto · 6 semanas</div>'
                    : '<div style="margin-top:4px;line-height:1.4;">Docente: A. Mendoza · Modalidad: Híbrida<br>Relaciones: 4 módulos · Prerrequisito: Diseño UX</div>') +
                '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-1-ex3",
          tag: "Atributos",
          title: "Texto plano vs. entidad tipada",
          caption: "Modelar atributos habilita filtros, comparaciones y estados coherentes.",
          initialState: { structured: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (state.structured ? "is-active" : "") + '" data-demo-toggle="structured">' +
                    (state.structured ? "Modo: Objeto con atributos ✓" : "Modo: Texto plano sin estructura") +
                  '</button>' +
                '</div>' +
                '<div class="demo-card" style="font-size:0.75rem;padding:8px;">' +
                  (state.structured
                    ? '<div class="demo-row" style="gap:4px;flex-wrap:wrap;">' +
                        '<span class="demo-pill is-ok">Precio: S/ 89</span>' +
                        '<span class="demo-pill">Stock: 12</span>' +
                        '<span class="demo-pill is-warn">Envío: Hoy</span>' +
                      '</div>' +
                      '<div class="demo-status" style="margin-top:5px;">Filtrable y ordenable automáticamente.</div>'
                    : '<div style="color:#64748B;">"Vendemos audífonos inalámbricos a 89 soles quedan doce unidades y llegan hoy mismo."</div>' +
                      '<div class="demo-status" style="margin-top:5px;">Difícil de filtrar, comparar o validar.</div>') +
                '</div>' +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-5", pin: 1 }
    },
    {
      id: "brown-2",
      section: "brown",
      subgroup: "",
      num: "#3.2",
      author: "Dan Brown",
      badge: "Dan Brown · AI",
      title: "Opciones",
      subtitle: "Ofrecer pocas alternativas significativas para no abrumar",
      summary: "Las personas deciden más rápido y con mayor seguridad cuando el número de opciones visibles es acotado y relevante para su objetivo (Ley de Hick).",
      realLifeExamples: [
        { place: "Carta de restaurante breve", detail: "Elegir entre 4 platos bien diferenciados toma segundos; una carta de 40 platos similares genera parálisis." },
        { place: "App de transporte", detail: "Mostrar 3 categorías claras (Económico, Confort, XL) evita confundir con 14 variantes técnicas." },
        { place: "Menú principal web", detail: "Limitar la barra superior a 5–6 secciones clave facilita ubicar cada destino de un vistazo." }
      ],
      visualExamples: [
        {
          id: "brown-2-ex1",
          tag: "Ley de Hick",
          title: "12 botones vs. 3 planes claros",
          caption: "Acotar las elecciones acelera la decisión y reduce dudas.",
          initialState: { focused: true, selected: "Pro" },
          render: function (state) {
            if (!state.focused) {
              var items = [];
              for (var i = 1; i <= 9; i++) {
                items.push('<span class="demo-pill" style="font-size:0.68rem;">Plan ' + i + '</span>');
              }
              return (
                '<div class="demo-col">' +
                  '<div class="demo-row" style="justify-content:space-between;align-items:center;">' +
                    '<button type="button" class="demo-btn" data-demo-toggle="focused">Simplificar a 3</button>' +
                    '<span class="demo-pill is-err">Sobrecarga</span>' +
                  '</div>' +
                  '<div class="demo-row" style="gap:4px;flex-wrap:wrap;">' + items.join("") + '</div>' +
                  '<div class="demo-status">Demasiadas variantes similares paralizan la elección.</div>' +
                '</div>'
              );
            }
            var plans = ["Básico", "Pro", "Equipos"];
            var btns = plans.map(function (p) {
              return '<button type="button" class="demo-btn ' + (state.selected === p ? "demo-btn--primary is-active" : "") + '" data-demo-set="selected:' + p + '">' + p + '</button>';
            }).join("");
            return (
              '<div class="demo-col">' +
                '<div class="demo-row" style="justify-content:space-between;align-items:center;">' +
                  '<button type="button" class="demo-btn is-active" data-demo-toggle="focused">Ver sobrecarga</button>' +
                  '<span class="demo-pill is-ok">3 opciones</span>' +
                '</div>' +
                '<div class="demo-row">' + btns + '</div>' +
                '<div class="demo-status">Elegido: <strong>' + esc(state.selected) + '</strong> · Decisión ágil y clara.</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-2-ex2",
          tag: "Densidad",
          title: "Medidor de opciones en menú",
          caption: "Ajusta la cantidad de botones y observa el impacto en carga cognitiva.",
          initialState: { count: 4 },
          render: function (state) {
            var n = Number(state.count) || 4;
            var statusCls = n <= 5 ? "is-ok" : (n <= 7 ? "is-warn" : "is-err");
            var statusTxt = n <= 5 ? "Óptimo" : (n <= 7 ? "Denso" : "Saturado");
            var pct = Math.round((n / 9) * 100);
            var barColor = n <= 5 ? "#10B981" : (n <= 7 ? "#F59E0B" : "#EF4444");
            return (
              '<div class="demo-col">' +
                '<div class="demo-row" style="justify-content:space-between;align-items:center;">' +
                  '<label style="font-size:0.75rem;font-weight:700;">Opciones: ' + n + '</label>' +
                  '<span class="demo-pill ' + statusCls + '">' + statusTxt + '</span>' +
                '</div>' +
                '<input type="range" class="demo-range" min="3" max="9" value="' + n + '" data-demo-range="count" aria-label="Cantidad de opciones en menú">' +
                '<svg class="demo-svg" viewBox="0 0 220 34" role="img" aria-label="Barra de carga cognitiva">' +
                  '<rect x="2" y="8" width="216" height="16" rx="8" fill="#E2E8F0"></rect>' +
                  '<rect x="2" y="8" width="' + Math.round(2.16 * pct) + '" height="16" rx="8" fill="' + barColor + '"></rect>' +
                '</svg>' +
                '<div class="demo-status">Menos de 6 categorías mantiene el escaneo veloz.</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-2-ex3",
          tag: "Agrupación",
          title: "Agrupar variantes de envío",
          caption: "Unificar micro-opciones en rutas significativas evita confusión.",
          initialState: { grouped: true, choice: "Exprés" },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (state.grouped ? "is-active" : "") + '" data-demo-toggle="grouped">' +
                    (state.grouped ? "Agrupado (3 rutas)" : "Sin agrupar (6 sueltas)") +
                  '</button>' +
                '</div>' +
                (state.grouped
                  ? '<div class="demo-row">' +
                      '<button type="button" class="demo-btn ' + (state.choice === "Estándar" ? "demo-btn--primary" : "") + '" data-demo-set="choice:Estándar">Estándar</button>' +
                      '<button type="button" class="demo-btn ' + (state.choice === "Exprés" ? "demo-btn--primary" : "") + '" data-demo-set="choice:Exprés">Exprés</button>' +
                      '<button type="button" class="demo-btn ' + (state.choice === "Retiro" ? "demo-btn--primary" : "") + '" data-demo-set="choice:Retiro">Retiro</button>' +
                    '</div>' +
                    '<div class="demo-status">Seleccionado: ' + esc(state.choice) + '</div>'
                  : '<div style="font-size:0.72rem;color:#64748B;">Moto A · Moto B · Courier 24h · Courier 48h · Casillero · Tienda</div>' +
                    '<div class="demo-status">El usuario debe comparar detalles técnicos innecesarios.</div>') +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-4", pin: 4 }
    },
    {
      id: "brown-3",
      section: "brown",
      subgroup: "",
      num: "#3.3",
      author: "Dan Brown",
      badge: "Dan Brown · AI",
      title: "Revelación",
      subtitle: "Divulgación progresiva: anticipar lo que se encontrará",
      summary: "Mostrar suficiente contexto en cada nivel para anticipar qué hay detrás de un enlace y revelar el detalle profundo de forma progresiva bajo demanda.",
      realLifeExamples: [
        { place: "Índice y contraportada", detail: "La reseña y los capítulos anticipan el contenido del libro antes de abrir las 300 páginas." },
        { place: "Catálogo de streaming", detail: "La tarjeta muestra póster, título y duración; al abrirla revela sinopsis, reparto y episodios." },
        { place: "Formulario de envío", detail: "Presenta dirección estándar primero y guarda «Facturación avanzada» dentro de un acordeón opcional." }
      ],
      visualExamples: [
        {
          id: "brown-3-ex1",
          tag: "Acordeón UX",
          title: "Vista previa + detalle bajo demanda",
          caption: "Revela el temario completo solo cuando la persona decide expandirlo.",
          initialState: { expanded: false },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<div class="demo-card" style="padding:8px;font-size:0.76rem;">' +
                  '<div class="demo-row" style="justify-content:space-between;align-items:center;">' +
                    '<strong>Diseño UX Aplicado</strong>' +
                    '<span class="demo-pill">4 módulos</span>' +
                  '</div>' +
                  '<button type="button" class="demo-btn demo-btn--ghost" style="margin-top:6px;" data-demo-toggle="expanded">' +
                    (state.expanded ? "Ocultar temario ▴" : "Ver temario ▾") +
                  '</button>' +
                  (state.expanded
                    ? '<div style="margin-top:6px;padding-top:6px;border-top:1px dashed #CBD5E1;line-height:1.45;">' +
                        '1. Investigación · 2. Arquitectura IA<br>3. Prototipado · 4. Pruebas de usabilidad' +
                      '</div>'
                    : '') +
                '</div>' +
                '<div class="demo-status">' + (state.expanded ? "Nivel 2 revelado al hacer clic." : "Nivel 1 limpio y escaneable.") + '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-3-ex2",
          tag: "Niveles",
          title: "Profundidad progresiva (1 → 3)",
          caption: "Controla cuánta información aparece en cada capa de la tarjeta.",
          initialState: { level: 1 },
          render: function (state) {
            var lvl = Number(state.level) || 1;
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (lvl === 1 ? "is-active" : "") + '" data-demo-set="level:1" data-demo-num="1">Nivel 1</button>' +
                  '<button type="button" class="demo-btn ' + (lvl === 2 ? "is-active" : "") + '" data-demo-set="level:2" data-demo-num="1">Nivel 2</button>' +
                  '<button type="button" class="demo-btn ' + (lvl === 3 ? "is-active" : "") + '" data-demo-set="level:3" data-demo-num="1">Nivel 3</button>' +
                '</div>' +
                '<div class="demo-card" style="padding:8px;font-size:0.75rem;">' +
                  '<strong>Audífonos Studio Pro</strong>' +
                  (lvl >= 2 ? '<div style="margin-top:3px;color:#334155;">Cancelación activa · 30h batería</div>' : '') +
                  (lvl >= 3 ? '<div style="margin-top:3px;color:#64748B;">Bluetooth 5.3 · USB-C · Peso 240g</div>' : '') +
                '</div>' +
                '<div class="demo-status">Mostrando capa ' + lvl + ' de 3.</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-3-ex3",
          tag: "Anticipación",
          title: "Enlaces vagos vs. informativos",
          caption: "El texto del enlace debe adelantar exactamente qué se abrirá.",
          initialState: { hints: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.hints ? "is-active" : "") + '" data-demo-toggle="hints">' +
                  (state.hints ? "Con pistas claras ✓" : "Etiquetas genéricas") +
                '</button>' +
                '<div class="demo-card" style="padding:8px;font-size:0.75rem;">' +
                  (state.hints
                    ? '<div>▸ <strong style="color:#1D4ED8;">Guía de Arquitectura (PDF, 1.4 MB)</strong></div>' +
                      '<div>▸ <strong style="color:#1D4ED8;">Video resumen (4 min · con CC)</strong></div>'
                    : '<div>▸ <span style="text-decoration:underline;">Clic aquí</span></div>' +
                      '<div>▸ <span style="text-decoration:underline;">Ver más</span></div>') +
                '</div>' +
                '<div class="demo-status">' + (state.hints ? "Sin sorpresas al navegar." : "El usuario no sabe qué encontrará.") + '</div>' +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-4", pin: 3 }
    },
    {
      id: "brown-4",
      section: "brown",
      subgroup: "",
      num: "#3.4",
      author: "Dan Brown",
      badge: "Dan Brown · AI",
      title: "Puertas de entrada",
      subtitle: "Considerar que el usuario ingresa desde páginas distintas al inicio",
      summary: "Muchos usuarios aterrizan en una vista interna desde un buscador o enlace compartido; cada página debe orientar dónde están y cómo continuar.",
      realLifeExamples: [
        { place: "Puerta lateral de mall", detail: "Un directorio «Usted está aquí» ubica al visitante aunque no haya entrado por la puerta principal." },
        { place: "Producto desde buscador", detail: "Al llegar directo a un artículo agotado, muestra migas de pan (Inicio > Audio > Audífonos) y opciones similares." },
        { place: "Enlace directo a una clase", detail: "Muestra el encabezado del curso al que pertenece y un botón claro para volver al temario general." }
      ],
      visualExamples: [
        {
          id: "brown-4-ex1",
          tag: "Contexto",
          title: "Página interna aislada vs. orientada",
          caption: "Breadcrumbs, cabecera y retorno evitan que el visitante quede perdido.",
          initialState: { oriented: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.oriented ? "is-active" : "") + '" data-demo-toggle="oriented">' +
                  (state.oriented ? "Con orientación ✓" : "Sin contexto de entrada") +
                '</button>' +
                '<div class="demo-card" style="padding:8px;font-size:0.74rem;">' +
                  (state.oriented
                    ? '<div style="font-weight:700;color:#1D4ED8;margin-bottom:3px;">AulaAbierta · Inicio &gt; UX &gt; Heurísticas</div>' +
                      '<div><strong>Guía de Evaluación Heurística</strong></div>' +
                      '<div class="demo-status" style="margin-top:4px;">Botón visible: «Ver todo el curso →»</div>'
                    : '<div><strong>Documento_Final_v2.pdf</strong></div>' +
                      '<div class="demo-status" style="margin-top:4px;">¿De qué sitio es? ¿Dónde está el resto?</div>') +
                '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-4-ex2",
          tag: "Rutas de llegada",
          title: "Simular origen de llegada",
          caption: "Aunque entre por buscador o chat, la vista mantiene señales de ubicación.",
          initialState: { entry: "buscador" },
          render: function (state) {
            var sources = {
              buscador: { label: "Buscador web", msg: "Aterrizaje directo: muestra ruta Inicio > Salud > Turnos." },
              enlace: { label: "Chat compartido", msg: "Enlace de colega: muestra resumen del proyecto y menú superior." },
              home: { label: "Portada", msg: "Flujo tradicional desde el inicio con contexto acumulado." }
            };
            var cur = sources[state.entry] || sources.buscador;
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (state.entry === "buscador" ? "is-active" : "") + '" data-demo-set="entry:buscador">Buscador</button>' +
                  '<button type="button" class="demo-btn ' + (state.entry === "enlace" ? "is-active" : "") + '" data-demo-set="entry:enlace">Enlace</button>' +
                  '<button type="button" class="demo-btn ' + (state.entry === "home" ? "is-active" : "") + '" data-demo-set="entry:home">Inicio</button>' +
                '</div>' +
                '<div class="demo-card" style="padding:8px;font-size:0.75rem;">' +
                  '<span class="demo-pill is-ok">' + cur.label + '</span>' +
                  '<div style="margin-top:5px;">' + cur.msg + '</div>' +
                '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-4-ex3",
          tag: "Recuperación",
          title: "Artículo agotado sin callejón",
          caption: "Si el recurso buscado no está disponible, ofrece rutas alternativas inmediatas.",
          initialState: { recovery: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.recovery ? "is-active" : "") + '" data-demo-toggle="recovery">' +
                  (state.recovery ? "Salida útil activa ✓" : "Callejón sin salida") +
                '</button>' +
                '<div class="demo-card" style="padding:8px;font-size:0.74rem;">' +
                  '<div><strong>Teclado Compacto X1</strong> · <span style="color:#B91C1C;">Agotado</span></div>' +
                  (state.recovery
                    ? '<div class="demo-row" style="margin-top:5px;">' +
                        '<span class="demo-pill is-ok">Ver 3 similares</span>' +
                        '<span class="demo-pill">Ir a Teclados</span>' +
                      '</div>'
                    : '<div class="demo-status" style="margin-top:5px;">Producto no disponible. Vuelva más tarde.</div>') +
                '</div>' +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-4", pin: 2 }
    },
    {
      id: "brown-5",
      section: "brown",
      subgroup: "",
      num: "#3.5",
      author: "Dan Brown",
      badge: "Dan Brown · AI",
      title: "Clasificación múltiple",
      subtitle: "Múltiples clasificaciones: diversas rutas hacia un mismo contenido",
      summary: "Distintas personas buscan un mismo recurso con criterios diferentes; ofrecer varias rutas (tema, formato, fecha, buscador) evita frustración sin duplicar contenido.",
      realLifeExamples: [
        { place: "Supermercado", detail: "Encuentras café en el pasillo de Desayunos, en la isla de Ofertas o preguntando en el buscador de la app." },
        { place: "Plataforma de streaming", detail: "Llegas a una película por género («Ciencia ficción»), por «Tendencias», por país o buscando por actor." },
        { place: "Biblioteca universitaria", detail: "Ubicas un libro por facultad, año de publicación, formato (digital/físico) o disponibilidad." }
      ],
      visualExamples: [
        {
          id: "brown-5-ex1",
          tag: "Rutas convergentes",
          title: "3 rutas hacia el mismo recurso",
          caption: "Distintos criterios mentales convergen en la misma ficha única.",
          initialState: { route: "tema" },
          render: function (state) {
            var r = state.route || "tema";
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (r === "tema" ? "is-active" : "") + '" data-demo-set="route:tema">Por tema</button>' +
                  '<button type="button" class="demo-btn ' + (r === "formato" ? "is-active" : "") + '" data-demo-set="route:formato">Por formato</button>' +
                  '<button type="button" class="demo-btn ' + (r === "duracion" ? "is-active" : "") + '" data-demo-set="route:duracion">Por duración</button>' +
                '</div>' +
                '<svg class="demo-svg" viewBox="0 0 260 66" role="img" aria-label="Tres rutas hacia Taller de Figma">' +
                  '<rect x="6" y="6" width="84" height="16" rx="4" fill="' + (r === "tema" ? "#7C3AED" : "#E2E8F0") + '"></rect>' +
                  '<text x="48" y="17" text-anchor="middle" font-size="8" font-weight="700" fill="' + (r === "tema" ? "#FFFFFF" : "#334155") + '">Diseño UI</text>' +
                  '<rect x="6" y="25" width="84" height="16" rx="4" fill="' + (r === "formato" ? "#7C3AED" : "#E2E8F0") + '"></rect>' +
                  '<text x="48" y="36" text-anchor="middle" font-size="8" font-weight="700" fill="' + (r === "formato" ? "#FFFFFF" : "#334155") + '">Video práctico</text>' +
                  '<rect x="6" y="44" width="84" height="16" rx="4" fill="' + (r === "duracion" ? "#7C3AED" : "#E2E8F0") + '"></rect>' +
                  '<text x="48" y="55" text-anchor="middle" font-size="8" font-weight="700" fill="' + (r === "duracion" ? "#FFFFFF" : "#334155") + '">Menos de 20m</text>' +
                  '<line x1="92" y1="14" x2="148" y2="33" stroke="' + (r === "tema" ? "#7C3AED" : "#CBD5E1") + '" stroke-width="2"></line>' +
                  '<line x1="92" y1="33" x2="148" y2="33" stroke="' + (r === "formato" ? "#7C3AED" : "#CBD5E1") + '" stroke-width="2"></line>' +
                  '<line x1="92" y1="52" x2="148" y2="33" stroke="' + (r === "duracion" ? "#7C3AED" : "#CBD5E1") + '" stroke-width="2"></line>' +
                  '<rect x="150" y="13" width="104" height="40" rx="6" fill="#EDE9FE" stroke="#7C3AED"></rect>' +
                  '<text x="202" y="31" text-anchor="middle" font-size="9" font-weight="700" fill="#5B21B6">Taller de Figma</text>' +
                  '<text x="202" y="44" text-anchor="middle" font-size="7.5" fill="#475569">Recurso único</text>' +
                '</svg>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-5-ex2",
          tag: "Facetas",
          title: "Filtrar por tema y formato",
          caption: "Combinar clasificaciones independientes permite hallar recursos al instante.",
          initialState: { topic: "todos", format: "todos" },
          render: function (state) {
            var items = [
              { name: "Prototipos Figma", topic: "ux", format: "video" },
              { name: "Guía Heurísticas", topic: "ux", format: "guia" },
              { name: "Consultas SQL", topic: "datos", format: "video" },
              { name: "Checklist WCAG", topic: "ux", format: "guia" }
            ];
            var filtered = items.filter(function (it) {
              var okT = state.topic === "todos" || it.topic === state.topic;
              var okF = state.format === "todos" || it.format === state.format;
              return okT && okF;
            });
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<select class="demo-select" data-demo-select="topic" aria-label="Filtrar por tema">' +
                    '<option value="todos"' + (state.topic === "todos" ? " selected" : "") + '>Tema: Todos</option>' +
                    '<option value="ux"' + (state.topic === "ux" ? " selected" : "") + '>Tema: UX</option>' +
                    '<option value="datos"' + (state.topic === "datos" ? " selected" : "") + '>Tema: Datos</option>' +
                  '</select>' +
                  '<button type="button" class="demo-btn ' + (state.format === "video" ? "is-active" : "") + '" data-demo-cycle="format:todos,video,guia">Fmt: ' + esc(state.format) + '</button>' +
                '</div>' +
                '<div class="demo-status">' +
                  (filtered.length ? filtered.map(function (i) { return i.name; }).join(" · ") : "Sin coincidencias") +
                '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-5-ex3",
          tag: "Búsqueda",
          title: "Etiqueta o palabra clave",
          caption: "Permite buscar por término libre o por atajos temáticos equivalentes.",
          initialState: { query: "figma" },
          render: function (state) {
            var q = String(state.query || "").trim().toLowerCase();
            var catalog = [
              { title: "Taller de Figma", tags: "figma prototipo ui" },
              { title: "Card Sorting", tags: "arquitectura ia tarjetas" },
              { title: "Accesibilidad Web", tags: "contraste teclado inclusive" }
            ];
            var matches = catalog.filter(function (c) {
              return !q || c.title.toLowerCase().indexOf(q) !== -1 || c.tags.indexOf(q) !== -1;
            });
            return (
              '<div class="demo-col">' +
                '<input type="text" class="demo-input" value="' + esc(state.query) + '" placeholder="Busca: figma, ia, contraste..." data-demo-input="query" aria-label="Buscar en catálogo">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn demo-btn--ghost" data-demo-set="query:figma">#figma</button>' +
                  '<button type="button" class="demo-btn demo-btn--ghost" data-demo-set="query:ia">#ia</button>' +
                  '<button type="button" class="demo-btn demo-btn--ghost" data-demo-set="query:">#todos</button>' +
                '</div>' +
                '<div class="demo-status">' + (matches.length ? matches.map(function (m) { return m.title; }).join(" · ") : "0 resultados") + '</div>' +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-5", pin: 2 }
    },
    {
      id: "brown-6",
      section: "brown",
      subgroup: "",
      num: "#3.6",
      author: "Dan Brown",
      badge: "Dan Brown · AI",
      title: "Ejemplos",
      subtitle: "Mostrar ejemplos que ayuden a comprender categorías",
      summary: "Las etiquetas abstractas no siempre se entienden solas; acompañarlas de ejemplos concretos aclara de inmediato qué contiene cada sección.",
      realLifeExamples: [
        { place: "Cartel de pasillo", detail: "Añadir «pilas, focos, cintas» debajo de «Ferretería ligera» evita recorrer todo el local adivinando." },
        { place: "Categoría e-commerce", detail: "Mostrar «Focos Wi-Fi, cerraduras, enchufes» bajo «Hogar inteligente» aclara su alcance real." },
        { place: "Buscador de viajes", detail: "Sugerir «Prueba: Cusco, Miraflores o código de vuelo» enseña qué formatos acepta el campo." }
      ],
      visualExamples: [
        {
          id: "brown-6-ex1",
          tag: "Etiquetas",
          title: "Categoría sola vs. con ejemplos",
          caption: "Los ejemplos concretos traducen conceptos amplios en elementos familiares.",
          initialState: { withExamples: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.withExamples ? "is-active" : "") + '" data-demo-toggle="withExamples">' +
                  (state.withExamples ? "Con ejemplos visibles ✓" : "Solo títulos abstractos") +
                '</button>' +
                '<div class="demo-card" style="padding:8px;font-size:0.75rem;">' +
                  '<div><strong>Productividad</strong>' + (state.withExamples ? ' <span style="color:#475569;">(Ej: Figma, Notion, hojas)</span>' : '') + '</div>' +
                  '<div style="margin-top:4px;"><strong>Analítica</strong>' + (state.withExamples ? ' <span style="color:#475569;">(Ej: SQL, Python, tableros)</span>' : '') + '</div>' +
                '</div>' +
                '<div class="demo-status">' + (state.withExamples ? "Claridad inmediata al primer vistazo." : "Etiquetas ambiguas generan clics de prueba.") + '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-6-ex2",
          tag: "Input guiado",
          title: "Placeholder con ejemplos reales",
          caption: "Mostrar ejemplos dentro del buscador reduce errores de consulta.",
          initialState: { domain: "viajes" },
          render: function (state) {
            var info = {
              viajes: { ph: "Ej: Cusco, Miraflores o vuelo LA204", chips: "Cusco · Miraflores · LA204" },
              cursos: { ph: "Ej: UX, Figma, evaluación heurística", chips: "Figma · Heurística · SQL" },
              tienda: { ph: "Ej: foco wifi, cable usb-c, silla", chips: "Foco Wi-Fi · USB-C" }
            };
            var cur = info[state.domain] || info.viajes;
            return (
              '<div class="demo-col">' +
                '<select class="demo-select" data-demo-select="domain" aria-label="Elegir dominio de búsqueda">' +
                  '<option value="viajes"' + (state.domain === "viajes" ? " selected" : "") + '>Dominio: Viajes</option>' +
                  '<option value="cursos"' + (state.domain === "cursos" ? " selected" : "") + '>Dominio: Cursos</option>' +
                  '<option value="tienda"' + (state.domain === "tienda" ? " selected" : "") + '>Dominio: Tienda</option>' +
                '</select>' +
                '<input type="text" class="demo-input" readonly value="" placeholder="' + cur.ph + '" aria-label="Ejemplo de placeholder">' +
                '<div class="demo-status">Sugerencias: ' + cur.chips + '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-6-ex3",
          tag: "Desambiguar",
          title: "¿Dónde buscar «Cerradura Wi-Fi»?",
          caption: "Sin ejemplos se duda entre dos secciones; con ejemplos la ruta es obvia.",
          initialState: { showHint: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.showHint ? "is-active" : "") + '" data-demo-toggle="showHint">' +
                  (state.showHint ? "Mostrar ejemplos: SÍ" : "Mostrar ejemplos: NO") +
                '</button>' +
                '<div class="demo-row">' +
                  '<div class="demo-card" style="flex:1;padding:6px;font-size:0.72rem;">' +
                    '<strong>Cómputo</strong>' +
                    (state.showHint ? '<div style="color:#64748B;">Laptops, monitores</div>' : '') +
                  '</div>' +
                  '<div class="demo-card" style="flex:1;padding:6px;font-size:0.72rem;border-color:' + (state.showHint ? "#059669" : "#CBD5E1") + ';">' +
                    '<strong>Hogar smart</strong>' +
                    (state.showHint ? '<div style="color:#047857;">Focos, cerraduras ✓</div>' : '') +
                  '</div>' +
                '</div>' +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-5", pin: 3 }
    },
    {
      id: "brown-7",
      section: "brown",
      subgroup: "",
      num: "#3.7",
      author: "Dan Brown",
      badge: "Dan Brown · AI",
      title: "Navegación enfocada",
      subtitle: "Organizar menús por lo que contienen sin mezclar criterios",
      summary: "Cada menú debe tener un propósito específico y no mezclar enlaces temáticos con promociones o utilidades de cuenta, manteniendo rutas predecibles.",
      realLifeExamples: [
        { place: "Señalética de hospital", detail: "Separa las rutas médicas (Emergencia, Pediatría) de los servicios utilitarios (Caja, Baños, Salida)." },
        { place: "Portal universitario", detail: "Distingue el menú académico (Carreras, Admisión) de la barra utilitaria (Intranet, Idioma, Contacto)." },
        { place: "App de música", detail: "Dedica la barra inferior solo a vistas principales (Inicio, Buscar, Biblioteca) sin mezclar anuncios." }
      ],
      visualExamples: [
        {
          id: "brown-7-ex1",
          tag: "Separación",
          title: "Menú mezclado vs. por propósito",
          caption: "Separar navegación principal y utilitaria elimina ruido al decidir.",
          initialState: { separated: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.separated ? "is-active" : "") + '" data-demo-toggle="separated">' +
                  (state.separated ? "Menús separados ✓" : "Todo mezclado ✕") +
                '</button>' +
                (state.separated
                  ? '<div class="demo-card" style="padding:7px;font-size:0.72rem;">' +
                      '<div><span class="demo-pill is-ok">Principal</span> Inicio · Catálogo · Rutas</div>' +
                      '<div style="margin-top:4px;"><span class="demo-pill">Utilidad</span> Ayuda · Mi perfil</div>' +
                    '</div>'
                  : '<div class="demo-card" style="padding:7px;font-size:0.72rem;">' +
                      '<span class="demo-pill is-err">Mezclado</span> Cursos · Oferta 2x1 · Salir · Blog · Perfil' +
                    '</div>') +
              '</div>'
            );
          }
        },
        {
          id: "brown-7-ex2",
          tag: "Tab bar móvil",
          title: "Barra inferior sin intrusos",
          caption: "Mantener solo destinos base preserva la memoria muscular.",
          initialState: { cleanTabs: true },
          render: function (state) {
            return (
              '<div class="demo-col">' +
                '<button type="button" class="demo-btn ' + (state.cleanTabs ? "is-active" : "") + '" data-demo-toggle="cleanTabs">' +
                  (state.cleanTabs ? "Barra limpia (3 ítems)" : "Con promo mezclada") +
                '</button>' +
                '<div class="demo-row" style="justify-content:space-around;background:#F1F5F9;padding:6px;border-radius:8px;font-size:0.72rem;font-weight:700;">' +
                  '<span>🏠 Inicio</span>' +
                  '<span>🔍 Buscar</span>' +
                  (!state.cleanTabs ? '<span style="color:#E11D48;">🔥 50% OFF</span>' : '') +
                  '<span>📚 Biblioteca</span>' +
                '</div>' +
                '<div class="demo-status">' + (state.cleanTabs ? "Propósito consistente en cada pestaña." : "Un anuncio rompe el modelo mental del menú.") + '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-7-ex3",
          tag: "Clasificador",
          title: "Resaltar intención de cada menú",
          caption: "Audita qué enlaces pertenecen a contenido y cuáles a utilidades.",
          initialState: { focus: "content" },
          render: function (state) {
            var f = state.focus || "content";
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (f === "content" ? "is-active" : "") + '" data-demo-set="focus:content">Contenido</button>' +
                  '<button type="button" class="demo-btn ' + (f === "utility" ? "is-active" : "") + '" data-demo-set="focus:utility">Utilidad</button>' +
                '</div>' +
                '<div class="demo-row" style="gap:4px;flex-wrap:wrap;">' +
                  '<span class="demo-pill ' + (f === "content" ? "is-ok" : "") + '">Temas</span>' +
                  '<span class="demo-pill ' + (f === "content" ? "is-ok" : "") + '">Rutas</span>' +
                  '<span class="demo-pill ' + (f === "utility" ? "is-warn" : "") + '">Idioma</span>' +
                  '<span class="demo-pill ' + (f === "utility" ? "is-warn" : "") + '">Cuenta</span>' +
                '</div>' +
                '<div class="demo-status">' + (f === "content" ? "Navegación primaria de estudio/catálogo." : "Controles de sesión y soporte aparte.") + '</div>' +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-4", pin: 1 }
    },
    {
      id: "brown-8",
      section: "brown",
      subgroup: "",
      num: "#3.8",
      author: "Dan Brown",
      badge: "Dan Brown · AI",
      title: "Crecimiento",
      subtitle: "Estructura preparada para escalar sin colapsar",
      summary: "Asumir desde el diseño inicial que el volumen de contenidos y categorías crecerá, creando una taxonomía extensible que escale sin rehacer la interfaz.",
      realLifeExamples: [
        { place: "Archivador extensible", detail: "Pasar de 15 a 300 carpetas funciona si existen separadores principales y subcódigos desde el primer día." },
        { place: "E-commerce en expansión", detail: "Usar categorías padre y filtros facetados evita terminar con 25 botones apretados en la cabecera." },
        { place: "Plataforma de cursos", detail: "Etiquetas temáticas y búsqueda combinable permiten crecer de 10 a 500 cursos sin saturar la portada." }
      ],
      visualExamples: [
        {
          id: "brown-8-ex1",
          tag: "Escala 20→500",
          title: "Menú plano vs. taxonomía extensible",
          caption: "Al multiplicar contenidos, las categorías padre + filtros absorben el crecimiento.",
          initialState: { volume: "500", scalable: true },
          render: function (state) {
            var is500 = state.volume === "500";
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn" data-demo-cycle="volume:20,500">Ítems: ' + esc(state.volume) + '</button>' +
                  '<button type="button" class="demo-btn ' + (state.scalable ? "is-active" : "") + '" data-demo-toggle="scalable">' +
                    (state.scalable ? "Escalable ✓" : "Lista plana") +
                  '</button>' +
                '</div>' +
                '<div class="demo-card" style="padding:7px;font-size:0.74rem;">' +
                  (state.scalable
                    ? '<div><strong>Diseño ▸</strong> ' + (is500 ? "3 subtemas + filtros" : "8 cursos") + '</div>' +
                      '<div><strong>Código ▸</strong> ' + (is500 ? "4 subtemas + búsqueda" : "7 cursos") + '</div>'
                    : (is500
                        ? '<div class="demo-pill is-err">Colapso: 28 enlaces sueltos</div>'
                        : '<div>Diseño (8) · Código (7) · Datos (5)</div>')) +
                '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-8-ex2",
          tag: "Simulador",
          title: "Agregar secciones al menú",
          caption: "Observa cuándo una barra superior necesita subniveles o «Explorar».",
          initialState: { cats: 4 },
          render: function (state) {
            var n = Number(state.cats) || 4;
            var overflow = n > 6;
            return (
              '<div class="demo-col">' +
                '<div class="demo-row" style="justify-content:space-between;align-items:center;">' +
                  '<div class="demo-row">' +
                    '<button type="button" class="demo-btn" data-demo-dec="cats" data-min="3">-</button>' +
                    '<span class="demo-pill">' + n + ' categorías</span>' +
                    '<button type="button" class="demo-btn" data-demo-inc="cats" data-max="12">+</button>' +
                  '</div>' +
                  '<span class="demo-pill ' + (overflow ? "is-warn" : "is-ok") + '">' + (overflow ? "Agrupar en Explorar ▾" : "Cabe directo") + '</span>' +
                '</div>' +
                '<div class="demo-status">' +
                  (overflow
                    ? "Más de 6 categorías padre se reorganizan en «Explorar ▾ + filtros» sin romper la barra."
                    : "Nivel inicial estable; preparado para expandirse en subcategorías.") +
                '</div>' +
              '</div>'
            );
          }
        },
        {
          id: "brown-8-ex3",
          tag: "Taxonomía",
          title: "Jerarquía rígida vs. facetas",
          caption: "Sumar atributos nuevos (nivel, idioma) escala sin crear carpetas infinitas.",
          initialState: { mode: "facetada" },
          render: function (state) {
            var isFacet = state.mode === "facetada";
            return (
              '<div class="demo-col">' +
                '<div class="demo-row">' +
                  '<button type="button" class="demo-btn ' + (isFacet ? "is-active" : "") + '" data-demo-set="mode:facetada">Facetada</button>' +
                  '<button type="button" class="demo-btn ' + (!isFacet ? "is-active" : "") + '" data-demo-set="mode:plana">Árbol rígido</button>' +
                '</div>' +
                '<div class="demo-card" style="padding:7px;font-size:0.74rem;">' +
                  (isFacet
                    ? '<div>Categoría base + <strong>Nivel</strong> + <strong>Idioma</strong> + <strong>Formato</strong></div>' +
                      '<div class="demo-status" style="margin-top:4px;">Crece horizontalmente sin rediseño.</div>'
                    : '<div>UX &gt; Español &gt; Básico &gt; Video &gt; 2026...</div>' +
                      '<div class="demo-status" style="margin-top:4px;">5 niveles profundos difíciles de mantener.</div>') +
                '</div>' +
              '</div>'
            );
          }
        }
      ],
      screenRef: { scr: "scr-5", pin: 4 }
    }
  ];

  app.registerBlock(meta, principles);
})();
