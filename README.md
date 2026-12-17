# Vulnera

Vulnera es una aplicación web interactiva orientada a la búsqueda,
consulta y clasificación de vulnerabilidades informáticas mediante
datos proporcionados por la European Union Vulnerability Database
(EUVD), gestionada por ENISA.

El proyecto forma parte del Endterm del módulo de Lenguajes de
Marcas y Sistemas de Gestión de Información del ciclo superior
de ASIR en La Salle.

## Acceso a la aplicación

- [Aplicación web](https://vulnera-nine.vercel.app/)
- [Repositorio GitHub](https://github.com/seseby/Vulnera)
- [Portal oficial de EUVD](https://euvd.enisa.europa.eu/)

## Planificación del proyecto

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
| Despliegue Vercel | https://vulnera-nine.vercel.app/ |

## Funcionalidades

- Consulta de vulnerabilidades mediante datos reales de EUVD.
- Búsqueda por identificador CVE.
- Búsqueda por palabras clave, productos y tecnologías.
- Filtrado dinámico por severidad.
- Clasificación de vulnerabilidades según su puntuación CVSS.
- Contadores globales de resultados por severidad.
- Visualización de identificadores CVE y EUVD.
- Paginación de 20 resultados por página.
- Conservación de filtros durante la navegación entre páginas.
- Acceso a información detallada en el portal oficial de EUVD.
- Panel de filtros plegable.
- Tema claro y oscuro.
- Navegación con indicador de sección activa.
- Diseño responsive Mobile-First.
- Gestión de estados de carga, errores y búsquedas sin resultados.

## Tecnologías utilizadas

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

## Estructura del proyecto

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

## Diseño previo

Antes de comenzar el desarrollo se realizaron dos bocetos
mediante Canva para definir la estructura visual de la aplicación
y su adaptación a diferentes dispositivos.

### Versión móvil

![Boceto móvil](img/boceto-mobile.jpg)

### Versión escritorio

![Boceto escritorio](img/boceto-desktop.jpg)

## Funcionamiento de la aplicación

### Página principal

La interfaz presenta una introducción al proyecto y permite
acceder directamente al buscador de vulnerabilidades.

![Página principal](img/screenshots/inicio.png)

### Búsqueda y filtrado

El usuario puede buscar vulnerabilidades mediante un identificador
CVE o una palabra clave y filtrar los resultados según su severidad.

Los contadores muestran los totales por severidad correspondientes
a la búsqueda, independientemente de la página visualizada.

![Búsqueda y filtrado](img/screenshots/buscador.png)

### Tabla de resultados

Los resultados se generan dinámicamente mediante JavaScript.

Cada vulnerabilidad muestra su identificador EUVD, los CVE
asociados cuando están disponibles, su severidad, su puntuación
CVSS y un enlace a la información oficial.

La tabla incorpora paginación para facilitar la consulta de
grandes cantidades de resultados.

![Tabla de resultados](img/screenshots/resultados.png)

### Tema claro

La aplicación permite cambiar dinámicamente entre el tema
oscuro y el tema claro sin recargar la página.

![Tema claro](img/screenshots/tema-claro.png)

### Diseño responsive

La interfaz se adapta a dispositivos móviles y de escritorio
mediante CSS Grid, Flexbox y media queries, siguiendo un enfoque
Mobile-First.

![Versión móvil](img/screenshots/mobile.png)

## Integración con la API

Vulnera obtiene los datos de vulnerabilidades mediante peticiones
asíncronas utilizando Fetch API y async/await.

Se utiliza una configuración de rewrites en Vercel para redirigir
las peticiones realizadas desde `/api/` hacia el servicio externo
de EUVD y evitar problemas de CORS en el navegador.

La gestión de errores se realiza mediante try/catch/finally,
mostrando mensajes informativos al usuario cuando se producen
problemas durante las consultas.

## Seguridad y buenas prácticas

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

## Declaración transparente de IA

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

## Autor

**Ionut Sebastian Cristea**

Estudiante de Administración de Sistemas Informáticos en Red
(ASIR) - La Salle FP Online.

Proyecto académico · 2026

[Perfil de GitHub](https://github.com/seseby)
