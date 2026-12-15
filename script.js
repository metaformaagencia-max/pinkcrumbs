// Menú en el celular
const header = document.querySelector('.header');
const menu = header.querySelector('nav');
const toggle = document.createElement('button');
toggle.className = 'menu-toggle button';
toggle.textContent = 'Menu';
toggle.setAttribute('aria-expanded', 'false');
header.insertBefore(toggle, menu);
header.classList.add('has-js');
toggle.addEventListener('click', () => {
  toggle.setAttribute('aria-expanded', header.classList.toggle('open'));
});

// Carrusel de testimonios
const track = document.querySelector('.reviews');
if (track) {
  track.classList.add('carousel');
  const controls = document.createElement('div');
  controls.className = 'controls';
  [['Previous', -1], ['Next', 1]].forEach(([label, dir]) => {
    const b = document.createElement('button');
    b.className = 'button';
    b.textContent = label;
    b.addEventListener('click', () => {
      const end = track.scrollWidth - track.clientWidth;
      let x = track.scrollLeft + dir * track.clientWidth;
      if (dir > 0 && track.scrollLeft >= end - 5) x = 0;
      if (dir < 0 && track.scrollLeft <= 5) x = end;
      track.scrollTo({ left: x, behavior: 'smooth' });
    });
    controls.append(b);
  });
  track.after(controls);
}
