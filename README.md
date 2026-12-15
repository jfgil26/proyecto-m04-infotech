# InfoTech Catálogo - Práctica Web M04

En este repositorio he subido mi aplicación web interactiva para la práctica final del módulo de **Lenguajes de Marcas y Sistemas de Gestión de Información (M04)** de 1º de ASIR. Para desarrollar esta página he utilizado únicamente HTML5, CSS3 y JavaScript.

## 1. Ficha del Proyecto

| Apartado | Detalle |
| :--- | :--- |
| **Temática** | Catálogo web interactivo de productos con buscador en tiempo real y tabla comparativa. |
| **Objetivo** | Consultar artículos desde una API pública, filtrarlos por nombre o categoría, visualizar sus datos en una tabla ocultable y añadir productos nuevos mediante un formulario validado. |
| **Público objetivo** | Usuarios de entre 18 y 45 años interesados en consultar precios, valoraciones y stock de productos desde el móvil o el ordenador. |
| **Alcance** | Global, accesible desde cualquier navegador al estar desplegada en Vercel. |
| **Nombre del sitio** | InfoTech Catálogo |
| **Logotipo** | `./assets/logo.svg` (Logotipo vectorial en formato SVG creado con el dibujo de un monitor). |
| **Paleta de colores** | Primario Indigo (`#3F51B5`), Primario Oscuro (`#303F9F`), Secundario Amber (`#FFC107`), Fondo claro (`#F5F7FA`) y Texto (`#212121`). |
| **API externa** | DummyJSON Products API — `https://dummyjson.com/products?limit=24` |
| **Tipografía principal** | Montserrat (`H1: 32px`, `H2: 24px`, `H3: 18px`). |
| **Tipografía secundaria** | Open Sans (`16px` para los párrafos). |
| **Repositorio GitHub** | `https://github.com/jfgil26/proyecto-m04-infotech` |
| **Despliegue Vercel** | `https://proyecto-m04-infotech.vercel.app/` |

## 2. Qué he realizado en cada apartado

* **Maquetación en HTML5 (`index.html`):** He estructurado toda la página utilizando etiquetas semánticas (`header`, `nav`, `main`, `section`, `article` y `footer`) para que el código esté bien ordenado. Además, he añadido el favicon en la pestaña, rutas relativas para los archivos y un formulario con cuatro campos asociados con sus etiquetas `label` y validación nativa.
* **Estilos y diseño adaptable (`css/styles.css`):** He seguido el enfoque *Mobile-First* empezando por pantallas de móvil y adaptándolo después a tablet y ordenador con `@media`. He definido los colores, fuentes y espacios dentro de `:root`, he utilizado CSS Grid para las tarjetas y Flexbox para los menús y botones, dejando un tamaño mínimo de 48x48 píxeles para facilitar el uso táctil.
* **Programación en JavaScript (`js/main.js`):** He implementado la conexión con la API pública de DummyJSON mediante `fetch` usando `async` y `await` dentro de un bloque `try...catch` para controlar errores de red. También he programado el buscador por texto y categoría sin recargar la página, el botón para ocultar o mostrar la tabla y los controles de modo oscuro y tamaño de letra.

## 3. Bocetos y Capturas de Pantalla

### Bocetos previos de diseño
* **Versión Móvil:** ![Boceto Mobile](./assets/boceto-mobile.jpeg)
* **Versión Escritorio:** ![Boceto Escritorio](./assets/boceto-desktop.jpeg)

### Capturas de la aplicación funcionando
* **Vista en Escritorio:** ![Captura Escritorio](./assets/captura-escritorio.png)
* **Vista en Modo Oscuro:** ![Captura Modo Oscuro](./assets/captura-oscuro.png)
* **Vista en Móvil:** ![Captura Móvil](./assets/captura-movil.png)

## 4. Declaración Transparente de IA

Para hacer esta práctica he consultado la herramienta de Inteligencia Artificial Gemini como apoyo cuando me han surgido dudas durante el desarrollo. En concreto, la he utilizado para entender mejor cómo aplicar el diseño *Mobile-First* con CSS Grid, para revisar que los campos de mi formulario tuvieran bien puestas las etiquetas de accesibilidad y tambien la he usado para hacer algunas comprobaciones con los bocetos junto a consultas en internet para los mismos. Todo el código lo he ido probando y subiendo yo mismo paso a paso a mi repositorio de GitHub.