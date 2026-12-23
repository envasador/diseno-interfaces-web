// Abre en una pestaña nueva los enlaces que salen de la documentación
// y lo avisa a quien usa un lector de pantalla (WCAG, técnica G201).
function marcarEnlacesExternos() {
  document.querySelectorAll(".md-content a[href]").forEach(function (enlace) {
    if (enlace.dataset.externo) return;
    var url;
    try { url = new URL(enlace.getAttribute("href"), location.href); } catch (e) { return; }
    if (!/^https?:$/.test(url.protocol) || url.host === location.host) return;
    enlace.target = "_blank";
    enlace.rel = "noopener noreferrer";
    enlace.dataset.externo = "true";
    var aviso = document.createElement("span");
    aviso.className = "enlace-externo__aviso";
    aviso.textContent = " (se abre en una pestaña nueva)";
    enlace.appendChild(aviso);
  });
}

if (typeof document$ !== "undefined") {
  document$.subscribe(marcarEnlacesExternos);
} else {
  document.addEventListener("DOMContentLoaded", marcarEnlacesExternos);
}
