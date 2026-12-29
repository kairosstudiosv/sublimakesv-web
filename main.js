// DATOS DEL NEGOCIO: edite solo este bloque para todo el sitio.
const SUBLIMAKE = {
  whatsapp: '50374915399', // código de país + número, solo dígitos
  telefono: '',
  direccion: 'Colonia Kury, calle principal, local #15. 3 cuadras arriba de la gasolinera uno roosevelt. San Miguel',
  horario: 'Lun–Vie 8:00 a.m. – 4:00 p.m., Sáb 8:00 a.m. – 12:00 p.m., Dom Cerrado',
  instagram: 'https://www.instagram.com/sublimake.sv?knvt=MWlseGhpZDR3emwwbA==%27',
  facebook: 'https://www.facebook.com/share/1CtxiLhD3F/',
  mapa: 'https://maps.app.goo.gl/5X2zt8eVy8DyYzKp7'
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
