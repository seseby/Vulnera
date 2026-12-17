var themeToggle = document.getElementById("theme-toggle");
var menuToggle = document.getElementById("menu-toggle");
var filterToggle = document.getElementById("filters-toggle");
var searchForm = document.getElementById("search-form");
var searchButton = document.getElementById("search-button");
var cveInput = document.getElementById("cve-id");
var keywordInput = document.getElementById("keyword");
var severitySelect = document.getElementById("severity");
var nav = document.querySelector("nav");
var resultsBody = document.getElementById("results-body");
var criticalCount = document.getElementById("critical-count");
var highCount = document.getElementById("high-count");
var mediumCount = document.getElementById("medium-count");
var lowCount = document.getElementById("low-count");
var resultsCount = document.getElementById("results-count");
var statusMessage = document.getElementById("status-message");
var prevPage = document.getElementById("prev-page");
var nextPage = document.getElementById("next-page");
var infoPage = document.getElementById("page-info");
var darkTheme = true;
var menuOpen = false;
var filtersOpen = true;
var paginaActual = 0;
var totalPaginas = 0;
var resultadosPaginas = 20;
var textoActual = "";
var severidadActual = "";

themeToggle.onclick = function () {
  if (darkTheme === true) {
    themeToggle.innerHTML = "☀️";
    document.body.classList.add("light-theme");
  } else {
    themeToggle.innerHTML = "🌙";
    document.body.classList.remove("light-theme");
  }
  darkTheme = !darkTheme;
};

menuToggle.onclick = function () {
  var navLinks = document.querySelectorAll("nav a");

  for (var i = 0; i < navLinks.length; i++) {
    navLinks[i].onclick = function () {
      nav.classList.remove("open");
      menuToggle.innerHTML = "☰";
      menuOpen = false;
      menuToggle.setAttribute("aria-expanded", "false");
    };
  }
  if (menuOpen === false) {
    nav.classList.add("open");
    menuToggle.innerHTML = "✕";
  } else {
    nav.classList.remove("open");
    menuToggle.innerHTML = "☰";
  }
  menuOpen = !menuOpen;
  menuToggle.setAttribute("aria-expanded", menuOpen);
};

filterToggle.onclick = function () {
  if (filtersOpen === true) {
    searchForm.hidden = true;
    filterToggle.innerHTML = "Mostrar filtros";
  } else {
    searchForm.hidden = false;
    filterToggle.innerHTML = "Ocultar filtros";
  }
  filtersOpen = !filtersOpen;
  filterToggle.setAttribute("aria-expanded", filtersOpen);
};

searchForm.onsubmit = function (event) {
  event.preventDefault();

  var cve = cveInput.value;
  var keyword = keywordInput.value;
  var severity = severitySelect.value;

  if (cve !== "") {
    obtenerVulnerabilidades(cve, severity);
  } else {
    obtenerVulnerabilidades(keyword, severity);
  }
};

severitySelect.onchange = function () {
  searchForm.requestSubmit();
};

prevPage.onclick = async function () {
  if (paginaActual > 0) {
    await obtenerVulnerabilidades(
      textoActual,
      severidadActual,
      paginaActual - 1,
    );

    document.getElementById("vulnerabilidades").scrollIntoView({
      behavior: "smooth",
    });
  }
};

nextPage.onclick = async function () {
  if (paginaActual + 1 < totalPaginas) {
    await obtenerVulnerabilidades(
      textoActual,
      severidadActual,
      paginaActual + 1,
    );

    document.getElementById("vulnerabilidades").scrollIntoView({
      behavior: "instant",
    });
  }
};

async function obtenerVulnerabilidades(texto = "", severity = "", pagina = 0) {
  if (searchButton.disabled === true) {
    return;
  }
  statusMessage.textContent = "Cargando vulnerabilidades...";
  searchButton.disabled = true;
  severitySelect.disabled = true;
  prevPage.disabled = true;
  nextPage.disabled = true;

  try {
    var url =
      "/api/search?page=" +
      pagina +
      "&size=" +
      resultadosPaginas +
      "&text=" +
      encodeURIComponent(texto);

    if (severity === "critical") {
      url = url + "&fromScore=9&toScore=10";
    } else if (severity === "high") {
      url = url + "&fromScore=7&toScore=8.9";
    } else if (severity === "medium") {
      url = url + "&fromScore=4&toScore=6.9";
    } else if (severity === "low") {
      url = url + "&fromScore=0.1&toScore=3.9";
    }

    var respuesta = await fetch(url);
    if (!respuesta.ok) {
      throw new Error("Error al buscar EUVD");
    }
    var resultado = await respuesta.json();
    var datos = resultado.items;
    resultsBody.innerHTML = "";

    if (datos.length === 0) {
      statusMessage.textContent = "No se han encontrado vulnerabilidades.";
    } else {
      statusMessage.textContent = "";
    }

    for (var i = 0; i < datos.length; i++) {
      var severidad = obtenerSeveridad(datos[i].baseScore);
      var fila = document.createElement("tr");
      var celdaId = document.createElement("td");
      var aliases = datos[i].aliases || "";
      var cves = aliases.match(/CVE-\d{4}-\d{4,}/g);

      if (cves !== null) {
        celdaId.textContent = cves.join(", ");

        var identificadorEUVD = document.createElement("span");
        identificadorEUVD.textContent = datos[i].id;
        identificadorEUVD.classList.add("identifier-euvd");

        celdaId.appendChild(identificadorEUVD);
      } else {
        celdaId.textContent = datos[i].id;
      }

      fila.appendChild(celdaId);
      var celdaSeveridad = document.createElement("td");
      celdaSeveridad.textContent = severidad;
      if (severidad === "Crítica") {
        celdaSeveridad.classList.add("critical");
      } else if (severidad === "Alta") {
        celdaSeveridad.classList.add("high");
      } else if (severidad === "Media") {
        celdaSeveridad.classList.add("medium");
      } else if (severidad === "Baja") {
        celdaSeveridad.classList.add("low");
      }
      fila.appendChild(celdaSeveridad);
      var celdaCVSS = document.createElement("td");
      celdaCVSS.textContent = datos[i].baseScore;
      fila.appendChild(celdaCVSS);
      var celdaDetalles = document.createElement("td");
      var enlace = document.createElement("a");
      enlace.textContent = "Ver detalles";
      enlace.href = "https://euvd.enisa.europa.eu/vulnerability/" + datos[i].id;
      enlace.target = "_blank";
      enlace.rel = "noopener noreferrer";
      celdaDetalles.appendChild(enlace);
      fila.appendChild(celdaDetalles);
      resultsBody.appendChild(fila);
    }

    if (pagina === 0) {
      await actualizarContadores(texto, severity, resultado.total);
    }
    paginaActual = pagina;
    textoActual = texto;
    severidadActual = severity;

    totalPaginas = Math.ceil(resultado.total / resultadosPaginas);

    if (datos.length === 0) {
      resultsCount.textContent = "0 resultados";
      infoPage.textContent = "Sin páginas";
    } else {
      var primerResultado = paginaActual * resultadosPaginas + 1;
      var ultimoResultado = primerResultado + datos.length - 1;

      resultsCount.textContent =
        "Mostrando " +
        primerResultado +
        "-" +
        ultimoResultado +
        " de " +
        resultado.total +
        " resultados";

      infoPage.textContent =
        "Página " + (paginaActual + 1) + " de " + totalPaginas;
    }
  } catch (error) {
    statusMessage.textContent =
      "No se han podido cargar las vulnerabilidades. Inténtalo de nuevo.";
    console.error(error);
  } finally {
    searchButton.disabled = false;
    severitySelect.disabled = false;
    prevPage.disabled = paginaActual === 0;
    nextPage.disabled = paginaActual + 1 >= totalPaginas;
  }
}

obtenerVulnerabilidades();

function obtenerSeveridad(score) {
  if (score === null || score === undefined || score < 0 || score > 10) {
    return "Sin clasificar";
  } else if (score >= 9) {
    return "Crítica";
  } else if (score >= 7) {
    return "Alta";
  } else if (score >= 4) {
    return "Media";
  } else if (score > 0) {
    return "Baja";
  } else if (score === 0) {
    return "Ninguna";
  }
  return "Sin clasificar";
}

async function obtenerTotal(texto, desde, hasta) {
  var url = "/api/search?page=0&size=1&text=" + encodeURIComponent(texto);

  url = url + "&fromScore=" + desde + "&toScore=" + hasta;

  var respuesta = await fetch(url);

  if (!respuesta.ok) {
    throw new Error("Error al obtener el total");
  }

  var resultado = await respuesta.json();

  return resultado.total;
}

async function actualizarContadores(texto, severity, total) {
  criticalCount.textContent = 0;
  highCount.textContent = 0;
  mediumCount.textContent = 0;
  lowCount.textContent = 0;

  if (severity === "critical") {
    criticalCount.textContent = total;
  } else if (severity === "high") {
    highCount.textContent = total;
  } else if (severity === "medium") {
    mediumCount.textContent = total;
  } else if (severity === "low") {
    lowCount.textContent = total;
  } else {
    try {
      var totales = await Promise.all([
        obtenerTotal(texto, 9, 10),
        obtenerTotal(texto, 7, 8.9),
        obtenerTotal(texto, 4, 6.9),
        obtenerTotal(texto, 0.1, 3.9),
      ]);

      criticalCount.textContent = totales[0];
      highCount.textContent = totales[1];
      mediumCount.textContent = totales[2];
      lowCount.textContent = totales[3];
    } catch (error) {
      criticalCount.textContent = "N/D";
      highCount.textContent = "N/D";
      mediumCount.textContent = "N/D";
      lowCount.textContent = "N/D";

      console.error(error);
    }
  }
}

function actualizarNavegacion() {
  var enlaces = nav.querySelectorAll("a");
  var seccionActual = "#inicio";

  for (var i = 0; i < enlaces.length; i++) {
    var seccion = document.querySelector(enlaces[i].getAttribute("href"));

    if (seccion.getBoundingClientRect().top <= 120) {
      seccionActual = enlaces[i].getAttribute("href");
    }
  }

  if (
    window.scrollY > 0 &&
    window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 2
  ) {
    seccionActual = "#informacion";
  }

  for (var i = 0; i < enlaces.length; i++) {
    if (enlaces[i].getAttribute("href") === seccionActual) {
      enlaces[i].setAttribute("aria-current", "location");
    } else {
      enlaces[i].removeAttribute("aria-current");
    }
  }
}

window.addEventListener("scroll", actualizarNavegacion);
window.addEventListener("load", actualizarNavegacion);
