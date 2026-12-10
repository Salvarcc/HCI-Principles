(function (global) {
  'use strict';
  var HCIApp = global.HCIApp = global.HCIApp || {};

  function esc(s) {
    return String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  /**
   * Renders a real platform screenshot with absolute percentage hotspot overlays.
   * @param {string} imgSrc - Relative path to screenshot asset
   * @param {string} alt - Accessible image description
   * @param {string} accent - Brand accent color
   * @param {Array} zones - List of { pin, left, top, width, height, pinPos, label }
   * @param {string|number} activePin - Currently highlighted pin number
   * @returns {string} HTML markup
   */
  function renderRealCapture(imgSrc, alt, accent, zones, activePin) {
    var activeStr = String(activePin || '');
    var overlays = zones.map(function (z) {
      var isAct = activeStr === String(z.pin) ? ' is-active' : '';
      var posCls = z.pinPos ? ' ' + z.pinPos : '';
      return (
        '<div class="app-hs-zone real-zone' + isAct + '" data-pin="' + z.pin + '" ' +
        'style="left:' + z.left + '%;top:' + z.top + '%;width:' + z.width + '%;height:' + z.height + '%;--app-accent:' + esc(accent) + '" ' +
        'title="' + esc(z.label || ('Pin ' + z.pin)) + '">' +
          '<button type="button" class="app-hs-pin' + posCls + isAct + '" data-pin="' + z.pin + '" style="background:' + esc(accent) + '" aria-label="Pin ' + z.pin + '">' + z.pin + '</button>' +
        '</div>'
      );
    }).join('');

    return (
      '<div class="real-capture-stage">' +
        '<img class="real-capture-img" src="' + esc(imgSrc) + '" alt="' + esc(alt) + '" loading="lazy" />' +
        overlays +
      '</div>'
    );
  }

  HCIApp.realAppsData = [
    {
      id: 'youtube',
      name: 'YouTube',
      category: 'Video · Búsqueda y descubrimiento',
      accent: '#DC2626',
      url: 'https://www.youtube.com/results?search_query=ux+design',
      tagline: 'Captura real de resultados de búsqueda: chips de filtro, barra lateral, capítulos desplegables y señales claras.',
      initialState: {},
      renderMockup: function (state, activePin) {
        return renderRealCapture(
          'assets/captures/youtube_search.png',
          'Captura real de YouTube mostrando resultados de búsqueda sobre UX Design',
          '#DC2626',
          [
            { pin: 1, left: 24.5, top: 1.0, width: 47.0, height: 5.5, pinPos: 'pin-br', label: 'Buscador con X y lupa' },
            { pin: 2, left: 7.0, top: 8.0, width: 87.0, height: 4.8, pinPos: 'pin-br', label: 'Chips de filtro y botón Filters' },
            { pin: 3, left: 0.5, top: 8.0, width: 5.5, height: 37.0, pinPos: 'pin-br', label: 'Barra lateral de navegación enfocada' },
            { pin: 4, left: 7.2, top: 50.5, width: 39.5, height: 35.5, pinPos: 'pin-br', label: 'Miniatura con badge de duración 8:18' },
            { pin: 5, left: 47.2, top: 73.5, width: 49.5, height: 5.5, pinPos: 'pin-tr-out', label: 'Fila desplegable 11 chapters' }
          ],
          activePin
        );
      },
      annotations: [
        {
          pin: 1,
          cat: 'nielsen',
          catLabel: 'Jakob Nielsen',
          principleId: 'nielsen-4',
          title: 'Consistencia y estándares + Control (X)',
          desc: 'Barra superior con lupa universal y botón «×» para limpiar la búsqueda en un solo clic.'
        },
        {
          pin: 2,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-5',
          title: 'Clasificación múltiple',
          desc: 'Chips «All, Shorts, Unwatched, Videos, Recently uploaded, Live» + Filters para llegar al contenido por distintas rutas.'
        },
        {
          pin: 3,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-7',
          title: 'Navegación enfocada',
          desc: 'Rail izquierdo compacto (Home, Shorts, Subscriptions, You) sin mezclar ajustes ni opciones secundarias.'
        },
        {
          pin: 4,
          cat: 'inclusive',
          catLabel: 'Diseño Inclusivo',
          principleId: 'inclusive-6',
          title: 'Prioriza el contenido',
          desc: 'Miniatura limpia con insignia de duración «8:18» en la esquina para decidir al instante según el tiempo disponible.'
        },
        {
          pin: 5,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-3',
          title: 'Revelación progresiva',
          desc: 'Fila desplegable «11 chapters» que oculta el índice interno hasta que el usuario decide expandirlo.'
        }
      ]
    },
    {
      id: 'figma',
      name: 'Figma',
      category: 'Diseño colaborativo · Landing y editor',
      accent: '#7C3AED',
      url: 'https://www.figma.com/',
      tagline: 'Captura real de Figma: jerarquía de CTAs, menú agrupado en opciones claras, canvas visual y banner descartable.',
      initialState: {},
      renderMockup: function (state, activePin) {
        return renderRealCapture(
          'assets/captures/figma.png',
          'Captura real de Figma mostrando barra superior, hero, vista previa del editor y banner inferior',
          '#7C3AED',
          [
            { pin: 1, left: 6.5, top: 2.0, width: 39.5, height: 6.0, pinPos: 'pin-br', label: 'Navegación principal agrupada' },
            { pin: 2, left: 2.8, top: 57.0, width: 39.0, height: 12.0, pinPos: 'pin-br', label: 'Contraste Get started vs Contact sales' },
            { pin: 3, left: 2.8, top: 36.0, width: 49.0, height: 18.0, pinPos: 'pin-tr-out', label: 'Hero minimalista con propuesta directa' },
            { pin: 4, left: 62.0, top: 22.0, width: 34.0, height: 55.0, pinPos: 'pin-tl', label: 'Vista previa de interfaz y audio' },
            { pin: 5, left: 0.5, top: 89.5, width: 98.5, height: 10.0, pinPos: 'pin-tr-out', label: 'Banner inferior Config 2027 con botón ×' }
          ],
          activePin
        );
      },
      annotations: [
        {
          pin: 1,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-2',
          title: 'Opciones significativas',
          desc: 'Agrupa el ecosistema en 5 categorías claras (Products, Solutions, Community, Resources, Pricing) sin abrumar.'
        },
        {
          pin: 2,
          cat: 'norman',
          catLabel: 'Don Norman',
          principleId: 'norman-1',
          title: 'Affordance y Significante visual',
          desc: 'Botón sólido oscuro «Get started» frente a contorno «Contact sales» para jerarquizar la acción primaria.'
        },
        {
          pin: 3,
          cat: 'nielsen',
          catLabel: 'Jakob Nielsen',
          principleId: 'nielsen-8',
          title: 'Diseño estético y minimalista',
          desc: 'Titular directo «Build with the full-stack creative canvas» sin bloques pesados que distraigan la lectura.'
        },
        {
          pin: 4,
          cat: 'norman',
          catLabel: 'Don Norman',
          principleId: 'norman-6',
          title: 'Modelo Conceptual',
          desc: 'Vista previa visual de tarjetas móviles y controles de audio que anticipan cómo opera la herramienta.'
        },
        {
          pin: 5,
          cat: 'nielsen',
          catLabel: 'Jakob Nielsen',
          principleId: 'nielsen-3',
          title: 'Control y libertad del usuario',
          desc: 'Banner inferior «Config 2027» con cierre «×» visible a la derecha para descartar el aviso en un clic.'
        }
      ]
    },
    {
      id: 'whatsapp',
      name: 'WhatsApp Web',
      category: 'Mensajería · Vinculación multidispositivo',
      accent: '#15803D',
      url: 'https://web.whatsapp.com/',
      tagline: 'Captura real de WhatsApp Web: onboarding numerado en 3 pasos, ruta alternativa sin cámara y ayuda visible.',
      initialState: {},
      renderMockup: function (state, activePin) {
        return renderRealCapture(
          'assets/captures/whatsapp.png',
          'Captura real de WhatsApp Web mostrando pasos de inicio de sesión con código QR y teléfono',
          '#15803D',
          [
            { pin: 1, left: 15.5, top: 11.5, width: 68.5, height: 18.0, pinPos: 'pin-tr-out', label: 'Banner de descarga para escritorio' },
            { pin: 2, left: 18.5, top: 45.0, width: 34.0, height: 17.5, pinPos: 'pin-tl', label: 'Instrucciones numeradas 1, 2, 3' },
            { pin: 3, left: 19.0, top: 71.0, width: 23.0, height: 4.5, pinPos: 'pin-br', label: 'Checkbox Stay logged in on this browser' },
            { pin: 4, left: 18.5, top: 63.0, width: 9.0, height: 4.5, pinPos: 'pin-br', label: 'Enlace Need help?' },
            { pin: 5, left: 63.0, top: 70.5, width: 17.5, height: 4.5, pinPos: 'pin-br', label: 'Ruta alterna con número telefónico' }
          ],
          activePin
        );
      },
      annotations: [
        {
          pin: 1,
          cat: 'inclusive',
          catLabel: 'Diseño Inclusivo',
          principleId: 'inclusive-7',
          title: 'Agrega valor',
          desc: 'Tarjeta «Download WhatsApp for Windows» que ofrece una app nativa más rápida sin bloquear la versión web.'
        },
        {
          pin: 2,
          cat: 'norman',
          catLabel: 'Don Norman',
          principleId: 'norman-2',
          title: 'Signifier y pasos guiados',
          desc: 'Lista 1-2-3 con el ícono real de WhatsApp integrado en el texto para reconocer dónde tocar en el teléfono.'
        },
        {
          pin: 3,
          cat: 'nielsen',
          catLabel: 'Jakob Nielsen',
          principleId: 'nielsen-7',
          title: 'Flexibilidad y eficiencia de uso',
          desc: 'Casilla «Stay logged in on this browser» para evitar re-escanear en sesiones futuras desde tu equipo personal.'
        },
        {
          pin: 4,
          cat: 'nielsen',
          catLabel: 'Jakob Nielsen',
          principleId: 'nielsen-10',
          title: 'Ayuda y documentación',
          desc: 'Enlace contextual «Need help?» ubicado exactamente debajo de los pasos de vinculación.'
        },
        {
          pin: 5,
          cat: 'inclusive',
          catLabel: 'Diseño Inclusivo',
          principleId: 'inclusive-5',
          title: 'Ofrece opciones',
          desc: 'Opción «Log in with phone number >» como alternativa si la cámara falla o no es cómodo escanear el QR.'
        }
      ]
    },
    {
      id: 'wikipedia',
      name: 'Wikipedia',
      category: 'Enciclopedia · Lectura personalizable',
      accent: '#334155',
      url: 'https://es.wikipedia.org/wiki/Dise%C3%B1o_de_experiencia_de_usuario',
      tagline: 'Captura real de Wikipedia: panel «Apariencia» para que el usuario mande, índice lateral y multi-idioma.',
      initialState: {},
      renderMockup: function (state, activePin) {
        return renderRealCapture(
          'assets/captures/wikipedia.png',
          'Captura real de Wikipedia mostrando artículo UX, índice izquierdo y panel derecho de Apariencia',
          '#334155',
          [
            { pin: 1, left: 23.5, top: 1.5, width: 37.5, height: 5.0, pinPos: 'pin-br', label: 'Buscador superior siempre visible' },
            { pin: 2, left: 68.5, top: 25.5, width: 10.0, height: 4.0, pinPos: 'pin-tl', label: 'Selector de 20 idiomas' },
            { pin: 3, left: 3.5, top: 29.5, width: 14.0, height: 59.0, pinPos: 'pin-tr-out', label: 'Índice lateral Contenidos' },
            { pin: 4, left: 59.5, top: 29.5, width: 14.5, height: 4.0, pinPos: 'pin-br', label: 'Pestañas Leer / Editar / Ver historial' },
            { pin: 5, left: 80.5, top: 29.5, width: 14.0, height: 54.0, pinPos: 'pin-tl', label: 'Panel Apariencia: Texto, Anchura, Color' }
          ],
          activePin
        );
      },
      annotations: [
        {
          pin: 1,
          cat: 'nielsen',
          catLabel: 'Jakob Nielsen',
          principleId: 'nielsen-6',
          title: 'Reconocer antes que recordar',
          desc: 'Buscador global siempre visible arriba para ubicar artículos sin memorizar URLs ni títulos exactos.'
        },
        {
          pin: 2,
          cat: 'inclusive',
          catLabel: 'Diseño Inclusivo',
          principleId: 'inclusive-1',
          title: 'Proporciona experiencias comparables',
          desc: 'Selector «20 idiomas» arriba a la derecha para acceder al mismo contenido estructurado en la lengua preferida.'
        },
        {
          pin: 3,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-4',
          title: 'Puertas de entrada',
          desc: 'El panel «Contenidos» ubica al instante a quien llega directo desde Google y facilita saltar entre secciones.'
        },
        {
          pin: 4,
          cat: 'nielsen',
          catLabel: 'Jakob Nielsen',
          principleId: 'nielsen-4',
          title: 'Consistencia y estándares',
          desc: 'Pestañas fijas «Leer | Editar | Ver historial» replicadas en exactamente la misma posición en todo el sitio.'
        },
        {
          pin: 5,
          cat: 'inclusive',
          catLabel: 'Diseño Inclusivo',
          principleId: 'inclusive-4',
          title: 'Deja al usuario mandar',
          desc: 'Panel «Apariencia» para ajustar tamaño de texto (Pequeño/Estándar/Grande), anchura de lectura y modo Claro/Oscuro.'
        }
      ]
    },
    {
      id: 'github',
      name: 'GitHub Explore',
      category: 'Desarrollo · Repositorios y tendencias',
      accent: '#1E293B',
      url: 'https://github.com/explore',
      tagline: 'Captura real de GitHub Explore: atajo de teclado «/», tarjetas como objetos con métricas y navegación enfocada.',
      initialState: {},
      renderMockup: function (state, activePin) {
        return renderRealCapture(
          'assets/captures/github.png',
          'Captura real de GitHub Explore mostrando barra de búsqueda con atajo /, video destacado, botón Star y desarrolladores',
          '#1E293B',
          [
            { pin: 1, left: 65.5, top: 1.5, width: 16.0, height: 5.0, pinPos: 'pin-bl', label: 'Barra de búsqueda con atajo /' },
            { pin: 2, left: 30.0, top: 9.5, width: 39.0, height: 4.8, pinPos: 'pin-br', label: 'Submenú Explore, Topics, Trending' },
            { pin: 3, left: 25.5, top: 23.5, width: 47.5, height: 61.5, pinPos: 'pin-tl', label: 'Tarjeta destacada Open Source Friday' },
            { pin: 4, left: 61.8, top: 94.5, width: 9.0, height: 4.5, pinPos: 'pin-br', label: 'Botón Star con contador 14.6k' },
            { pin: 5, left: 75.5, top: 18.5, width: 22.5, height: 63.0, pinPos: 'pin-tr-out', label: 'Lista Trending developers' }
          ],
          activePin
        );
      },
      annotations: [
        {
          pin: 1,
          cat: 'nielsen',
          catLabel: 'Jakob Nielsen',
          principleId: 'nielsen-7',
          title: 'Flexibilidad y eficiencia de uso',
          desc: 'Buscador con indicador de tecla «/»: los expertos enfocan con un toque de teclado sin soltar el código.'
        },
        {
          pin: 2,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-7',
          title: 'Navegación enfocada',
          desc: 'Submenú Explore, Topics, Trending, Collections, Events centrado únicamente en descubrimiento.'
        },
        {
          pin: 3,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-1',
          title: 'Objetos',
          desc: 'Cada recurso destacado funciona como entidad estructurada con miniatura, título, resumen y enlace.'
        },
        {
          pin: 4,
          cat: 'norman',
          catLabel: 'Don Norman',
          principleId: 'norman-3',
          title: 'Feedback y Affordance',
          desc: 'Botón «Star 14.6k» con contorno táctil y contador en vivo que confirma la acción al instante.'
        },
        {
          pin: 5,
          cat: 'humanai',
          catLabel: 'Human-AI',
          principleId: 'ai-cap-1',
          title: 'Recomendación curada y Crecimiento',
          desc: 'Módulo lateral «Trending developers» que sugiere perfiles relevantes con contexto y escala dinámicamente.'
        }
      ]
    },
    {
      id: 'duolingo',
      name: 'Duolingo',
      category: 'EdTech · Gamificación y entrada clara',
      accent: '#16A34A',
      url: 'https://www.duolingo.com/',
      tagline: 'Captura real de Duolingo: botón 3D con affordance táctil, selector de idioma humano y carrusel con mapeo claro.',
      initialState: {},
      renderMockup: function (state, activePin) {
        return renderRealCapture(
          'assets/captures/duolingo.png',
          'Captura real de Duolingo mostrando mascota, botones 3D GET STARTED y barra inferior de idiomas',
          '#16A34A',
          [
            { pin: 1, left: 71.5, top: 2.0, width: 17.5, height: 4.5, pinPos: 'pin-bl', label: 'Selector SITE LANGUAGE: ENGLISH' },
            { pin: 2, left: 19.0, top: 27.0, width: 23.0, height: 34.0, pinPos: 'pin-tl', label: 'Ilustración limpia sin ruido visual' },
            { pin: 3, left: 56.0, top: 50.0, width: 26.5, height: 7.0, pinPos: 'pin-tr-out', label: 'Botón 3D verde GET STARTED' },
            { pin: 4, left: 56.0, top: 58.0, width: 26.5, height: 7.0, pinPos: 'pin-br', label: 'Botón secundario I ALREADY HAVE AN ACCOUNT' },
            { pin: 5, left: 6.0, top: 91.5, width: 87.0, height: 7.0, pinPos: 'pin-tr-out', label: 'Carrusel horizontal de idiomas con flechas' }
          ],
          activePin
        );
      },
      annotations: [
        {
          pin: 1,
          cat: 'nielsen',
          catLabel: 'Jakob Nielsen',
          principleId: 'nielsen-2',
          title: 'Correspondencia con el mundo real',
          desc: 'Selector «SITE LANGUAGE: ENGLISH» legible en lenguaje humano en vez de códigos técnicos.'
        },
        {
          pin: 2,
          cat: 'nielsen',
          catLabel: 'Jakob Nielsen',
          principleId: 'nielsen-8',
          title: 'Diseño estético y minimalista',
          desc: 'Composición limpia con amplio aire blanco e ilustración amigable sin distracciones.'
        },
        {
          pin: 3,
          cat: 'norman',
          catLabel: 'Don Norman',
          principleId: 'norman-1',
          title: 'Affordance',
          desc: 'Botón verde «GET STARTED» con bisel 3D inferior que evoca una tecla física lista para presionar.'
        },
        {
          pin: 4,
          cat: 'norman',
          catLabel: 'Don Norman',
          principleId: 'norman-2',
          title: 'Signifier y Jerarquía',
          desc: 'Botón blanco «I ALREADY HAVE AN ACCOUNT» que diferencia claramente la entrada secundaria frente al registro.'
        },
        {
          pin: 5,
          cat: 'norman',
          catLabel: 'Don Norman',
          principleId: 'norman-5',
          title: 'Mapping y Crecimiento',
          desc: 'Carrusel inferior de banderas con flechas izquierda/derecha que mapean la dirección espacial y permiten sumar idiomas.'
        }
      ]
    },
    {
      id: 'pinterest',
      name: 'Pinterest',
      category: 'Inspiración visual · Ejemplos concretos',
      accent: '#E11D48',
      url: 'https://www.pinterest.com/',
      tagline: 'Captura real de Pinterest: placeholder con ejemplos concretos, cuadrícula visual extensible y jerarquía clara.',
      initialState: {},
      renderMockup: function (state, activePin) {
        return renderRealCapture(
          'assets/captures/pinterest.png',
          'Captura real de Pinterest mostrando barra de búsqueda con ejemplos, botones Log in / Sign up y collage visual',
          '#E11D48',
          [
            { pin: 1, left: 18.5, top: 2.0, width: 35.0, height: 6.0, pinPos: 'pin-br', label: 'Placeholder con ejemplos de búsqueda' },
            { pin: 2, left: 83.8, top: 1.8, width: 14.0, height: 6.5, pinPos: 'pin-bl', label: 'Log in rojo vs Sign up gris' },
            { pin: 3, left: 53.5, top: 10.0, width: 41.0, height: 57.0, pinPos: 'pin-tl', label: 'Collage visual extensible' },
            { pin: 4, left: 4.5, top: 47.5, width: 33.5, height: 7.0, pinPos: 'pin-br', label: 'Join Pinterest for free vs I already have an account' },
            { pin: 5, left: 20.0, top: 86.5, width: 59.0, height: 12.5, pinPos: 'pin-tr-out', label: 'Bloque inferior Bring your favorite ideas to life' }
          ],
          activePin
        );
      },
      annotations: [
        {
          pin: 1,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-6',
          title: 'Ejemplos',
          desc: 'Placeholder «Search for easy dinners, fashion, etc.» que ilustra con casos concretos qué se puede buscar.'
        },
        {
          pin: 2,
          cat: 'nielsen',
          catLabel: 'Jakob Nielsen',
          principleId: 'nielsen-4',
          title: 'Consistencia y estándares',
          desc: 'Acceso «Log in / Sign up» en la esquina superior derecha siguiendo la convención web estándar.'
        },
        {
          pin: 3,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-8',
          title: 'Crecimiento y Recomendación visual',
          desc: 'Composición de tarjetas visuales pensada para escalar con miles de intereses e ideas curadas.'
        },
        {
          pin: 4,
          cat: 'norman',
          catLabel: 'Don Norman',
          principleId: 'norman-2',
          title: 'Signifier y Jerarquía de acción',
          desc: 'Contraste entre el rojo sólido «Join Pinterest for free» y el neutro «I already have an account».'
        },
        {
          pin: 5,
          cat: 'inclusive',
          catLabel: 'Diseño Inclusivo',
          principleId: 'inclusive-6',
          title: 'Prioriza el contenido',
          desc: 'Titular breve y claro «Bring your favorite ideas to life» que resume el valor sin saturar.'
        }
      ]
    },
    {
      id: 'notion',
      name: 'Notion',
      category: 'Productividad · Espacio de trabajo e IA',
      accent: '#0F172A',
      url: 'https://www.notion.com/',
      tagline: 'Captura real de Notion: contenido prioritario, opciones claras de entrada, minimalismo editorial y módulo de IA.',
      initialState: {},
      renderMockup: function (state, activePin) {
        return renderRealCapture(
          'assets/captures/notion.png',
          'Captura real de Notion mostrando barra superior, aviso New, titular limpio y botones Get Notion free / Request a demo',
          '#0F172A',
          [
            { pin: 1, left: 3.5, top: 6.5, width: 28.0, height: 5.0, pinPos: 'pin-br', label: 'Menú superior Product, How to, Enterprise, Resources' },
            { pin: 2, left: 36.0, top: 0.8, width: 26.0, height: 4.0, pinPos: 'pin-tr-out', label: 'Badge New Introducing Notion Notetaker' },
            { pin: 3, left: 19.5, top: 23.5, width: 60.0, height: 21.0, pinPos: 'pin-tl', label: 'Titular principal de alto contraste' },
            { pin: 4, left: 36.0, top: 53.0, width: 27.0, height: 7.0, pinPos: 'pin-br', label: 'Doble opción: Get Notion free vs Request a demo' },
            { pin: 5, left: 3.5, top: 65.0, width: 92.0, height: 34.0, pinPos: 'pin-tr-out', label: 'Vista previa minimalista del workspace' }
          ],
          activePin
        );
      },
      annotations: [
        {
          pin: 1,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-7',
          title: 'Navegación enfocada',
          desc: 'Menú superior directo (Product, How to, Enterprise, Resources) organizado por propósito claro.'
        },
        {
          pin: 2,
          cat: 'nielsen',
          catLabel: 'Jakob Nielsen',
          principleId: 'nielsen-1',
          title: 'Visibilidad del estado y novedades',
          desc: 'Franja superior con insignia «New» y cierre «×» que comunica nuevas funciones sin invadir el hero.'
        },
        {
          pin: 3,
          cat: 'inclusive',
          catLabel: 'Diseño Inclusivo',
          principleId: 'inclusive-6',
          title: 'Prioriza el contenido',
          desc: 'Titular de alto contraste «A shared brain for your team and agents» que resume la propuesta y menciona la IA.'
        },
        {
          pin: 4,
          cat: 'inclusive',
          catLabel: 'Diseño Inclusivo',
          principleId: 'inclusive-5',
          title: 'Ofrece opciones',
          desc: 'Doble ruta «Get Notion free» (autoservicio inmediato) o «Request a demo» (acompañamiento para equipos).'
        },
        {
          pin: 5,
          cat: 'nielsen',
          catLabel: 'Jakob Nielsen',
          principleId: 'nielsen-8',
          title: 'Diseño estético y minimalista',
          desc: 'Vista previa limpia del producto con amplio espacio en blanco y jerarquía visual ordenada.'
        }
      ]
    },
    {
      id: 'airbnb',
      name: 'Airbnb',
      category: 'Viajes y reservas · Búsqueda segmentada',
      accent: '#DB2777',
      url: 'https://www.airbnb.com/',
      tagline: 'Captura real de Airbnb: barra segmentada Where/When/Who, pestañas por categoría y revelación progresiva.',
      initialState: {},
      renderMockup: function (state, activePin) {
        return renderRealCapture(
          'assets/captures/airbnb.png',
          'Captura real de Airbnb mostrando pestañas Homes/Hotels/Experiences, buscador segmentado y categorías de destinos',
          '#DB2777',
          [
            { pin: 1, left: 24.0, top: 1.5, width: 52.0, height: 7.5, pinPos: 'pin-tr-out', label: 'Pestañas: All, Homes, Hotels, Experiences, Services' },
            { pin: 2, left: 16.0, top: 11.5, width: 67.0, height: 9.0, pinPos: 'pin-br', label: 'Buscador segmentado Where | When | Who' },
            { pin: 3, left: 2.0, top: 41.5, width: 77.0, height: 5.0, pinPos: 'pin-tr-out', label: 'Subpestañas Popular, Arts & culture, Beach, Mountains' },
            { pin: 4, left: 2.0, top: 49.0, width: 90.0, height: 21.0, pinPos: 'pin-tl', label: 'Grilla de destinos y tipos de alojamiento' },
            { pin: 5, left: 80.0, top: 64.5, width: 10.0, height: 4.5, pinPos: 'pin-br', label: 'Control Show more para revelar más' }
          ],
          activePin
        );
      },
      annotations: [
        {
          pin: 1,
          cat: 'norman',
          catLabel: 'Don Norman',
          principleId: 'norman-6',
          title: 'Modelo Conceptual + Opciones',
          desc: 'Pestañas All, Homes, Hotels, Experiences y Services que representan con claridad cada categoría de viaje.'
        },
        {
          pin: 2,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-5',
          title: 'Clasificación múltiple y Restricciones',
          desc: 'Cápsula «Where | When | Who» + botón rosa de búsqueda que divide la consulta compleja en 3 pasos claros.'
        },
        {
          pin: 3,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-7',
          title: 'Navegación enfocada',
          desc: 'Pestañas temáticas (Popular, Arts & culture, Beach, Mountains, Outdoors) para filtrar sin cambiar de página.'
        },
        {
          pin: 4,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-1',
          title: 'Objetos',
          desc: 'Cada destino se presenta como un bloque uniforme con ciudad y tipo de renta (House rentals, Villa rentals).'
        },
        {
          pin: 5,
          cat: 'brown',
          catLabel: 'Dan Brown',
          principleId: 'brown-3',
          title: 'Revelación progresiva',
          desc: 'Botón «Show more ⌄» al final de la grilla para desplegar más destinos solo cuando el usuario los solicita.'
        }
      ]
    }
  ];
})(window);
