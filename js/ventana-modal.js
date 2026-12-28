(function () {
    "use strict";

    function crearModal(titulo, mensaje) {
        const capa = document.createElement("div");
        capa.className = "modal-capa";

        const caja = document.createElement("div");
        caja.className = "modal-caja";

        const cabecera = document.createElement("h2");
        cabecera.textContent = titulo;

        const cuerpo = document.createElement("p");
        cuerpo.textContent = mensaje;

        const cerrar = document.createElement("button");
        cerrar.type = "button";
        cerrar.textContent = "Cerrar";
        cerrar.addEventListener("click", function () {
            capa.remove();
        });

        caja.appendChild(cabecera);
        caja.appendChild(cuerpo);
        caja.appendChild(cerrar);
        capa.appendChild(caja);

        document.body.appendChild(capa);
    }

    window.mostrarAviso = crearModal;
})();
