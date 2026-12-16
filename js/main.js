var themeToggle = document.getElementById('theme-toggle');
var menuToggle = document.getElementById('menu-toggle');
var filterToggle = document.getElementById('filters-toggle');
var searchForm = document.getElementById('search-form');
var searchButton = document.getElementById('search-button');
var cveInput = document.getElementById('cve-id');
var keywordInput = document.getElementById('keyword');
var severitySelect = document.getElementById('severity');
var nav = document.querySelector('nav');
var resultsBody = document.getElementById('results=body');
var darkTheme = true;
var menuOpen = false;
var filtersOpen = true;

themeToggle.onclick = function() {
    if (darkTheme === true) {
        themeToggle.innerHTML = '☀️';
        document.body.classList.add('light-theme');
    } 
    else {
        themeToggle.innerHTML = '🌙';
        document.body.classList.remove('light-theme');
    }
    darkTheme = !darkTheme;
};

menuToggle.onclick = function() {
    if (menuOpen === false) {
        nav.classList.add('open');
        menuToggle.innerHTML = '✕';
    }
    else {
        nav.classList.remove('open');
        menuToggle.innerHTML = '☰';
    } 
    menuOpen = !menuOpen;
    menuToggle.setAttribute('aria-expanded', menuOpen);
};

filterToggle.onclick = function() {
    if (filtersOpen === true) {
        searchForm.hidden = true;
        filterToggle.innerHTML = 'Mostrar filtros';
    }
    else {
        searchForm.hidden = false;
        filterToggle.innerHTML = 'Ocultar filtros';
    }
    filtersOpen = !filtersOpen
    filterToggle.setAttribute('aria-expanded', filtersOpen);
}

searchForm.onsubmit = function(event) {
    event.preventDefault();

    var cve = cveInput.value;
    var keyword = keywordInput.value;
    var severity = severitySelect.value;

    console.log(cve);
    console.log(keyword);
    console.log(severity);

};

async function obtenerVulnerabilidades() {
    var respuesta = await fetch('/api/lastvulnerabilities');
    var datos = await respuesta.json();
    resultsBody.innerHTML = '';

    for (var i = 0; i < datos.length; i++) {
        var severidad = obtenerSeveridad(datos[i].baseScore);
        console.log(datos[i].id);
        console.log(datos[i].aliases);
        console.log(datos[i].baseScore);
        console.log(severidad);

        var fila = document.createElement('tr');
        var celdaId = document.createElement('td');
        celdaId.textContent = datos[i].id;
        fila.appendChild(celdaId);
        var celdaSeveridad = document.createElement('td');
        celdaSeveridad.textContent = severidad;
        fila.appendChild(celdaSeveridad);
        var celdaCVSS = document.createElement('td');
        celdaCVSS.textContent = datos[i].baseScore;
        fila.appendChild(celdaCVSS);
        var celdaDetalles = document.createElement('td');
        celdaDetalles.textContent = "Ver detalles";
        fila.appendChild(celdaDetalles);
        resultsBody.appendChild(fila);
    }
}

obtenerVulnerabilidades();

function obtenerSeveridad(score) {
    if (score === null || score === undefined || score < 0 || score > 10) {
        return 'Sin clasificar';
    }
    else if (score >= 9) {
        return 'Crítica';
    }
    else if (score >= 7) {
        return 'Alta';
    }
    else if (score >= 4) {
        return 'Media';
    }
    else if (score > 0) {
        return 'Baja';
    }
    else if (score === 0) {
        return 'Ninguna';
    }
    return 'Sin clasificar';
}

