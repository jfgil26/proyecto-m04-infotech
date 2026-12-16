# InfoTech Catálogo - Práctica Web M04

Aplicación web interactiva desarrollada para la práctica final del módulo de **Lenguajes de Marcas y Sistemas de Gestión de Información (M04)** de 1º de ASIR. El proyecto está construido íntegramente con HTML5, CSS3 y JavaScript Vanilla sin librerías ni frameworks externos.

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

- **Maquetación en HTML5 (`index.html`):** Estructura organizada con etiquetas semánticas (`header`, `nav`, `main`, `section`, `article` y `footer`), favicon en la pestaña, rutas relativas y un formulario de cuatro campos asociados mediante `label` con validación nativa HTML5.
- **Estilos y diseño adaptable (`css/styles.css`):** Diseño *Mobile-First* escalado a tablet (`768px`) y escritorio (`1024px`) con `@media`, variables globales en `:root`, CSS Grid para la rejilla de tarjetas, Flexbox para cabecera y controles, modo oscuro y áreas táctiles mínimas de 48x48 píxeles.
- **Programación en JavaScript (`js/main.js`):** Consumo asíncrono de la API pública DummyJSON mediante `fetch` con `async/await` y control de errores con `try...catch`, filtrado dinámico por nombre y categoría sin recargar la página, botón para ocultar/mostrar la tabla y controles de modo oscuro y tamaño de fuente.

## 3. Bocetos y Capturas de Pantalla

### Bocetos previos de diseño
- **Versión Móvil:** ![Boceto Mobile](./assets/boceto-mobile.jpg)
- **Versión Escritorio:** ![Boceto Escritorio](./assets/boceto-desktop.jpg)

### Capturas de la aplicación funcionando
- **Vista en Escritorio:** ![Captura Escritorio](./assets/captura-escritorio.png)
- **Vista en Modo Oscuro:** ![Captura Modo Oscuro](./assets/captura-oscuro.png)
- **Vista en Móvil:** ![Captura Móvil](./assets/captura-movil.png)

## 4. Declaración Transparente de IA

Durante el desarrollo de esta práctica he utilizado herramientas de Inteligencia Artificial (Gemini) como apoyo técnico para generar los bocetos iniciales de diseño (`[DIB02]` y `[DIB03]`), estructurar la base del proyecto, resolver dudas de maquetación con CSS Grid y Flexbox, implementar las peticiones asíncronas con `fetch` y `try...catch` en JavaScript y revisar errores de código. Todo el código final, las pruebas en navegador, las capturas y los commits en GitHub han sido revisados, adaptados y desplegados por mí.