# Guía Interactiva de Principios HCI · Diseño UX

Aplicación web modular e interactiva orientada al estudio diario y la práctica aplicada de **47 principios fundamentales de Interacción Humano-Computador (HCI) y Diseño UX**, organizada en 5 bloques conceptuales con demostraciones en vivo, ejemplos cotidianos, pantallas anotadas y recreaciones interactivas de aplicaciones reales.

---

## Contenido y Cobertura

La guía cubre **47 principios** distribuidos en **5 bloques temáticos**:

1. **Principios de Interacción — Don Norman (6 principios)**  
   *Affordance*, *Signifier*, *Feedback*, *Constraints*, *Mapping* y *Modelo Conceptual*.
2. **10 Heurísticas de Usabilidad — Jakob Nielsen (10 principios)**  
   Visibilidad del estado del sistema, correspondencia con el mundo real, control y libertad del usuario, consistencia y estándares, prevención de errores, reconocer antes que recordar, flexibilidad y eficiencia, diseño estético y minimalista, diagnóstico y recuperación de errores, y ayuda y documentación.
3. **Arquitectura de la Información — Dan Brown (8 principios)**  
   Objetos, Opciones, Revelación, Puertas de entrada, Clasificación múltiple, Ejemplos, Navegación enfocada y Crecimiento.
4. **Diseño Inclusivo (7 principios)**  
   Experiencias comparables, considerar la situación del usuario, consistencia, dejar al usuario mandar, ofrecer opciones, priorizar el contenido y agregar valor.
5. **Human-AI Interaction & Emerging Interfaces (16 conceptos en 3 subbloques)**  
   - **5A · Capacidades de IA (5):** Recomendación, Clasificación, Predicción, Generación y Detección.  
   - **5B · Interfaces Emergentes (5):** Conversacional, Multimodal, Espacial / Realidad Aumentada (RA), Vestible y Contextual, e Interfaz Agéntica (operando con o sin IA).  
   - **5C · Control Humano-IA (6):** Expectativas realistas, Transparencia y Explicabilidad, Confianza calibrada, Control compartido (*Human-in-the-loop*), Costos de error y reversibilidad, y Personalización, Privacidad y Sesgos/Equidad.

---

## Características Principales

- **141 demos visuales interactivas (3 por principio):** cada principio incluye 3 ejemplos HTML/CSS/SVG diferenciados con controles en vivo (botones, interruptores, deslizadores, selectores y entradas de texto) impulsados por JavaScript.
- **Más de 141 ejemplos de la vida real:** al menos 3 referencias cotidianas en texto por cada principio (por ejemplo, manijas de puertas, interruptores basculantes o señalización física).
- **6 pantallas de muestra + mapa interactivo 47/47:** mapa organizado por bloques para explorar cómo se aplican los 47 principios sobre **CampusRide**, **Billetera Ágil**, **VitalRuta & AR**, **AulaAbierta**, **MercadoDirecto** y **ViajeSeguro**.
- **5 recreaciones interactivas de aplicaciones reales:** prototipos funcionales en HTML/CSS/SVG de **YouTube**, **Facebook**, **Figma**, **WhatsApp** y **Spotify** con controles manipulables y pines de anotación vinculados directamente a cada principio.
- **Repaso activo y herramientas de estudio:** tarjetas de memoria (*flashcards*), regla visual 60-30-10, lista de verificación práctica de diseño UI, búsqueda global en vivo, toggle opcional de etiquetas de numeración (`#1.1`..`#5.16`), modo compacto y notificaciones con acción *Deshacer*.
- **Interfaz en modo claro vibrante y tipografía fija:** construida con *Plus Jakarta Sans*, sidebar colapsable, diseño adaptable para escritorio y móvil, y cero dependencias externas de build.

---

## Arquitectura Modular

El proyecto utiliza `<script defer>` clásicos bajo el espacio de nombres `window.HCIApp` para funcionar de manera idéntica tanto abriendo `index.html` directamente (`file://`) como mediante un servidor HTTP o GitHub Pages:

```text
.
├── index.html
├── README.md
├── .gitignore
├── styles/
│   ├── tokens.css            # Paleta 60-30-10, tipografía y variables de diseño
│   ├── layout.css            # Sidebar colapsable, barra superior y rejilla responsiva
│   ├── components.css        # Tarjetas de principios, utilidades .demo-* y modales
│   └── screens-and-apps.css  # Pantallas anotadas, mapa 47/47 y apps reales
└── js/
    ├── namespace.js          # Espacio de nombres global window.HCIApp y registro de bloques
    ├── data-norman.js        # Bloque 1: Don Norman (6 principios)
    ├── data-nielsen.js       # Bloque 2: Jakob Nielsen (10 principios)
    ├── data-brown.js         # Bloque 3: Dan Brown (8 principios)
    ├── data-inclusive.js     # Bloque 4: Diseño Inclusivo (7 principios)
    ├── data-humanai.js       # Bloque 5: Human-AI & Interfaces Emergentes (16 conceptos)
    ├── data-screens.js       # 6 pantallas interactivas, mapa 47/47, flashcards y checklist UI
    ├── data-realapps.js      # 5 recreaciones interactivas de apps reales (YouTube, Facebook, Figma, WhatsApp, Spotify)
    ├── demo-engine.js        # Motor reactivo delegado para demos (data-demo-*) y apps reales (data-app-*)
    ├── renderers.js          # Renderizado de vistas, tarjetas, mapa, flashcards y checklist
    └── app.js                # Navegación, búsqueda global, filtros, persistencia local y toast Deshacer
```

---

## Uso Local y Publicación en GitHub Pages

### Ejecución local

1. **Apertura directa:** abre `index.html` directamente en cualquier navegador moderno (`file://`).
2. **Servidor local (opcional):**
   ```bash
   npx serve .
   # o con Python
   python -m http.server 8080
   ```
   Luego visita `http://localhost:8080`.

### GitHub Pages

Los archivos de entrada (`index.html`, `styles/`, `js/`) se encuentran en la raíz del repositorio para poder publicarse directamente desde **Settings → Pages → Deploy from a branch (`main` / `/root`)**.
