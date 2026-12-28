const lista = document.querySelector('#productos');
const filtros = document.querySelector('#filtros');
const estado = document.querySelector('#estado');

const crear = (etiqueta, clase, texto) => {
  const el = document.createElement(etiqueta);
  if (clase) el.className = clase;
  if (texto) el.textContent = texto;
  return el;
};

function tarjeta(p, categoria) {
  const card = crear('article', 'product');
  let visual;
  if (p.imagen) {
    visual = crear('img', 'product-media');
    visual.src = p.imagen;
    visual.alt = p.alt || p.nombre;
    visual.loading = 'lazy';
  } else {
    visual = crear('div', 'product-media', 'Imagen pendiente');
  }
  const cuerpo = crear('div', 'product-body');
  cuerpo.append(crear('span', 'tag', categoria), crear('h2', '', p.nombre), crear('p', '', p.descripcion));
  // Campos opcionales: se muestran únicamente si usted los completa.
  if (p.precio != null && p.precio !== '') cuerpo.append(crear('p', '', `Precio: ${p.precio}`));
  if (p.variantes?.length) cuerpo.append(crear('p', '', `Opciones: ${p.variantes.join(', ')}`));

  const cta = crear('a', 'btn btn--primary', 'Cotizar por WhatsApp');
  cta.href = enlaceWhatsApp(`Hola Sublimake, quisiera cotizar: ${p.nombre}.`);
  cta.target = '_blank';
  cta.rel = 'noopener';
  cta.setAttribute('aria-label', `Cotizar por WhatsApp: ${p.nombre}`);
  cuerpo.append(cta);
  card.append(visual, cuerpo);
  return card;
}

async function iniciar() {
  try {
    const res = await fetch('data/products.json');
    if (!res.ok) throw new Error(res.status);
    const { categorias, productos } = await res.json();
    const opciones = [{ id: 'todos', nombre: 'Todos' }, ...categorias];

    const mostrar = (id) => {
      const visibles = productos.filter((p) => id === 'todos' || p.categoria === id);
      lista.replaceChildren(...visibles.map((p) =>
        tarjeta(p, categorias.find((c) => c.id === p.categoria)?.nombre ?? p.categoria)));
      estado.textContent = visibles.length
        ? `${visibles.length} ${visibles.length === 1 ? 'producto' : 'productos'}`
        : 'Aún no hay productos en esta categoría. Consúltenos por WhatsApp.';
      filtros.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
    };

    filtros.replaceChildren(...opciones.map((c) => {
      const b = crear('button', 'filter', c.nombre);
      b.type = 'button';
      b.dataset.id = c.id;
      b.addEventListener('click', () => {
        const url = new URL(location.href);
        if (c.id === 'todos') url.searchParams.delete('categoria');
        else url.searchParams.set('categoria', c.id);
        history.replaceState(null, '', url);
        mostrar(c.id);
      });
      return b;
    }));

    const pedida = new URLSearchParams(location.search).get('categoria');
    mostrar(opciones.some((c) => c.id === pedida) ? pedida : 'todos');
  } catch (error) {
    console.error(error);
    estado.textContent = 'No fue posible cargar el catálogo. Recargue la página o consúltenos por WhatsApp.';
  }
}
iniciar();
