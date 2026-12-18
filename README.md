<p align="center">
  <img src="img/logo.svg" alt="Logotipo de Vulnera" width="100">
</p>

<h1 align="center">Vulnera</h1>

<p align="center">Buscador de vulnerabilidades con datos de la European Union Vulnerability Database (EUVD), gestionada por ENISA.</p>

<p align="center">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black">
  <img alt="Vercel" src="https://img.shields.io/badge/Vercel-000000?style=flat-square&logo=vercel&logoColor=white">
</p>

<p align="center">
  <strong><a href="https://vulnera-ble.vercel.app/">Abrir Vulnera</a></strong> ·
  <a href="https://euvd.enisa.europa.eu/">Portal de EUVD</a> ·
  <a href="https://github.com/seseby/Vulnera/issues">Informar de un problema</a>
</p>

![Página de inicio de Vulnera](img/screenshots/inicio.png)

## Descripción

Vulnera permite buscar un producto o una tecnología, identificar las vulnerabilidades de mayor severidad y abrir la ficha oficial de cada registro. Si ya conoces el identificador CVE, puedes consultarlo directamente.

La aplicación está dirigida a estudiantes de informática, administradores de sistemas y profesionales de ciberseguridad.

## Funcionalidades

- Búsqueda por identificador CVE o palabra clave y filtrado por severidad.
- Identificadores EUVD y CVE, puntuación CVSS y enlace a la ficha oficial.
- Contadores por severidad para el conjunto de la búsqueda.
- Paginación de 20 resultados con filtros persistentes entre páginas.
- Panel de filtros plegable, navegación por secciones y temas claro y oscuro.
- Diseño adaptable a móviles y escritorio con un enfoque *mobile-first*.
- Indicadores de carga y mensajes de error o de búsqueda sin resultados.

## Vista previa

| Buscador y filtros | Tabla de resultados |
| --- | --- |
| ![Filtros y contadores de severidad](img/screenshots/buscador.png) | ![Resultados con puntuaciones CVSS](img/screenshots/resultados.png) |

| Tema claro | Versión móvil |
| --- | :---: |
| ![Interfaz en modo claro](img/screenshots/tema-claro.png) | <img src="img/screenshots/mobile.png" alt="Vulnera en móvil" width="180"> |

## Tecnologías

| Tecnología | Utilidad |
|---|---|
| HTML5 | Estructura semántica de la aplicación |
| CSS3 | Diseño visual, responsive y accesibilidad |
| JavaScript | Interactividad, manipulación del DOM y lógica |
| JSON | Intercambio de datos con la API |
| EUVD API | Obtención de información sobre vulnerabilidades |
| Git | Control de versiones |
| GitHub | Alojamiento del repositorio |
| Vercel | Despliegue y configuración del proxy de la API |

La aplicación está desarrollada con tecnologías web nativas,
sin utilizar frameworks ni librerías externas.

## Arquitectura

```mermaid
flowchart TD
    A["Formulario de búsqueda"] --> B["JavaScript · Fetch API"]
    B --> C["Vercel · /api/search"]
    C --> D["API de EUVD"]
    D -->|JSON| C
    C -->|Respuesta| E["Procesamiento en el navegador"]
    E --> F["Tabla y paginación"]
    E --> G["Contadores por severidad"]
    F --> H["Ficha oficial de EUVD"]
```

## Estructura del proyecto

```text
Vulnera/
├── css/
│   └── styles.css
├── js/
│   └── main.js
├── img/
│   ├── logo.svg
│   ├── eu.svg
│   ├── boceto-mobile.jpg
│   ├── boceto-desktop.jpg
│   └── screenshots/
│       ├── buscador.png
│       ├── inicio.png
│       ├── mobile.png
│       ├── resultados.png
│       └── tema-claro.png
│
├── index.html
├── vercel.json
└── README.md
```

## Decisiones técnicas

### Integración con EUVD

Vulnera obtiene los datos de vulnerabilidades mediante peticiones
asíncronas utilizando Fetch API y async/await.

Se utiliza una configuración de rewrites en Vercel para redirigir
las peticiones realizadas desde `/api/` hacia el servicio externo
de EUVD y evitar problemas de CORS en el navegador.

La gestión de errores se realiza mediante try/catch/finally,
mostrando mensajes informativos al usuario cuando se producen
problemas durante las consultas.

### Contadores y paginación

La API devuelve los resultados por páginas. Contar únicamente las filas visibles daría una imagen parcial de la búsqueda. Por eso, cuando no hay un filtro de severidad activo, Vulnera consulta en paralelo los cuatro rangos de puntuación CVSS mediante `Promise.all()`.

Al filtrar por una severidad, la aplicación utiliza el total de la propia respuesta. Al cambiar de página, conserva los contadores y los filtros de la búsqueda.

### Seguridad y buenas prácticas

Durante el desarrollo se han aplicado las siguientes medidas:

- Uso de textContent y createElement para representar datos externos
  sin interpretarlos como código HTML.
- Codificación de los parámetros de búsqueda mediante
  encodeURIComponent.
- Validación nativa del formato de los identificadores CVE.
- Protección de enlaces externos mediante noopener y noreferrer.
- Bloqueo de los controles de búsqueda durante las peticiones.
- Gestión de respuestas incorrectas y errores de conexión.

Estas medidas reducen determinados riesgos y mejoran la
robustez de la aplicación, aunque no sustituyen una auditoría
de seguridad completa.

## Limitaciones

- La disponibilidad y actualización de los datos dependen de EUVD.
- Los contadores de severidad no incluyen vulnerabilidades sin
  clasificación o con puntuación CVSS igual a cero.
- El funcionamiento completo de la API requiere el proxy
  configurado en Vercel.

## Documentación académica

Proyecto Endterm de **M04 — Lenguajes de marcas y sistemas de gestión de información**, desarrollado durante el ciclo de ASIR en La Salle FP Online (2026-2027).

<details>
<summary><strong>Planificación del proyecto</strong></summary>

| Requisito | Descripción |
|---|---|
| Temática | Ciberseguridad y vulnerabilidades informáticas |
| Objetivo | Facilitar la búsqueda, consulta y clasificación de vulnerabilidades según su severidad CVSS |
| Target | Estudiantes de informática, técnicos IT y profesionales de ciberseguridad |
| Alcance | Mundial |
| Nombre del sitio | Vulnera |
| Logo | <img src="img/logo.svg" alt="Logo de Vulnera" width="80"> |
| Paleta de colores | Fondo (#0F172A), cabecera (#0B1120), primario (#38BDF8), paneles (#1E293B), bordes (#334155) y texto (#FFFFFF) |
| API externa | European Union Vulnerability Database (EUVD) |
| Endpoint | https://euvdservices.enisa.europa.eu/api/search |
| Tipografía principal | Inter, con Arial como alternativa. Encabezados adaptados al tamaño de pantalla |
| Tipografía secundaria | Inter, Arial y sans-serif (16px como tamaño base) |
| Repositorio GitHub | https://github.com/seseby/Vulnera |
| Despliegue Vercel | https://vulnera-ble.vercel.app/ |

</details>

<details>
<summary><strong>Diseño previo y prototipos</strong></summary>

Antes de comenzar el desarrollo se realizaron dos bocetos
mediante Canva para definir la estructura visual de la aplicación
y su adaptación a diferentes dispositivos.

### Versión móvil

![Boceto móvil](img/boceto-mobile.jpg)

### Versión escritorio

![Boceto escritorio](img/boceto-desktop.jpg)

</details>

<details>
<summary><strong>Declaración transparente de IA</strong></summary>

Durante el desarrollo del proyecto se ha utilizado ChatGPT
como herramienta de apoyo y aprendizaje.

Su uso ha estado presente en las siguientes tareas:

- Selección e integración de la API externa.
- Apoyo en la implementación de HTML, CSS y JavaScript.
- Explicación de conceptos y funcionalidades.
- Revisión de fragmentos de código.
- Identificación y resolución de errores.

El desarrollo se ha realizado de forma progresiva, comprobando
el funcionamiento de las funcionalidades y realizando pruebas
durante las distintas fases del proyecto.

Los bocetos iniciales de la interfaz se han realizado mediante Canva.

</details>

## Autor

**[Ionut Sebastian Cristea](https://github.com/seseby)** · Estudiante de Administración de Sistemas Informáticos en Red (ASIR)

[Portfolio académico](https://github.com/seseby/ASIR)
