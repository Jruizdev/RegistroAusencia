const contenedor =      document.querySelector ('.scroll-indicadores');
const elementoActivo =  contenedor.querySelector ('.actual');
const ultimoElemento =  contenedor.lastElementChild;

if (elementoActivo != ultimoElemento) elementoActivo.scrollIntoView ({inline: 'center'});
else {
    contenedor.scrollTo({
        top: 0,
        left: document.body.scrollWidth,
    });
}

const maxScrollX = contenedor.scrollLeft >= (contenedor.scrollWidth - contenedor.clientWidth);

if (maxScrollX) {
    // Remover efecto de fade al detectar scroll máximo a la derecha en la paginación
    contenedor.classList.add ('max-x');
}