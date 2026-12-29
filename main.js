// DATOS DEL NEGOCIO: edite solo este bloque para todo el sitio.
const SUBLIMAKE = {
  whatsapp: '503XXXXXXXX', // código de país + número, solo dígitos
  telefono: '[TELÉFONO]',
  direccion: '[DIRECCIÓN O PUNTO DE REFERENCIA EN SAN MIGUEL]',
  horario: '[HORARIO DE ATENCIÓN]',
  instagram: 'https://www.instagram.com/SU_USUARIO',
  facebook: 'https://www.facebook.com/SU_PAGINA',
  mapa: '' // pegue aquí el enlace de Google Maps
};

const enlaceWhatsApp = (mensaje) =>
  `https://wa.me/${SUBLIMAKE.whatsapp}?text=${encodeURIComponent(mensaje)}`;

document.querySelectorAll('[data-wa]').forEach((a) => { a.href = enlaceWhatsApp(a.dataset.wa); });
document.querySelectorAll('[data-campo]').forEach((el) => { el.textContent = SUBLIMAKE[el.dataset.campo]; });
document.querySelectorAll('[data-enlace]').forEach((a) => {
  const url = SUBLIMAKE[a.dataset.enlace];
  if (url) { a.href = url; a.hidden = false; }
});
if (SUBLIMAKE.mapa) document.querySelector('[data-sin-mapa]')?.remove();

const digitos = SUBLIMAKE.telefono.replace(/\D/g, '');
if (digitos.length >= 8) {
  document.querySelectorAll('[data-tel]').forEach((a) => { a.href = `tel:+${digitos.length === 8 ? '503' : ''}${digitos}`; });
}

// Menú móvil. Sin JavaScript, los enlaces permanecen visibles.
const header = document.querySelector('.site-header');
const boton = document.querySelector('.nav-toggle');
const menu = document.querySelector('#menu');
if (header && boton && menu) {
  header.classList.add('js-menu');
  const abrir = (abierto) => {
    menu.classList.toggle('is-open', abierto);
    boton.setAttribute('aria-expanded', String(abierto));
  };
  boton.addEventListener('click', () => abrir(!menu.classList.contains('is-open')));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menu.classList.contains('is-open')) { abrir(false); boton.focus(); }
  });
}
