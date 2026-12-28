const EN = { saltar: 'Skip to projects', cuarto: 'A lilac 3D room with my projects turned into objects', nav1: 'Projects', nav2: 'About me', ver: 'See my projects', escribeme: 'Write to me', demo: 'Try the demo', fondo: 'See it in depth',
  intro: 'I make websites and Android apps. This is my room: scroll and I’ll show you my projects, or tap whichever makes you curious.',
  dulce1: '3D gifts you open on your phone.', dulce2: 'This is my small business. You pick a cake, a snow globe, a museum or a box with 14 days of letters, add your photos and messages, and the site builds the gift by itself. It sells online, in Spanish and English.', dulce3: 'Visit the shop',
  yago1: 'An app for getting to know Lima.', yago2: 'It finds places, fairs and events near you, and Titi, the mascot, chats with you to plan your day. It’s my thesis project, built in a team of 2: an Android app, a web admin panel and a 56-table cloud database.',
  melo1: 'Your songs, even if the piano only has 8 keys.', melo2: 'Heartopia is a game where you can play instruments, but almost no song fits in so few keys. Melotopia adapts it without losing the melody, splits the parts between friends and plays it in the game.',
  desc1: 'Save and convert your videos, with a cat by your side.', desc2: 'Queue up several links and the ball of yarn rolls as they download. It converts to 8 formats, trims just the bit you want and remembers what was left. It’s for your own videos or free-to-use ones.',
  conv1: 'Hand Calico a file and she gives it back the way you need it.', conv2: 'Calico, the cat in the box, lives in a corner of the desktop and can do 17 things with your documents and photos: turn a PDF into Word, scan a page, remove a background, sign… All on your computer, with no internet.', conv3: 'Its page',
  xdrop1: 'What did each figure really cost?', xdrop2: 'It’s the app for a small shop of buildable figures. It adds shipping and exchange rates, tells you at the fair if a price leaves a profit, and follows every box on its way. It works offline and syncs between two phones.',
  yo1: 'Hi, I’m Xio', yo2: 'I make complete websites and Android apps: the idea, the interface, the database, the tests and the release. I’m in the final term of Software Design and Development at TECSUP, where every semester ended with a project, and I run my own online shop.', yo3: 'I like an app to work well and also be a joy to open.' };
const ES = {}, $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
$$('[data-t]').forEach(e => ES[e.dataset.t] = e.textContent); $$('[data-en]').forEach(e => e.dataset.es = e.innerHTML); ES.cuarto = $('#cuarto').getAttribute('aria-label');
let idioma = 'es';
function pon(l) {
  idioma = l; const T = l === 'en' ? EN : ES, b = $('#idioma'); document.documentElement.lang = l; $$('[data-t]').forEach(e => e.textContent = T[e.dataset.t]); $('#cuarto').setAttribute('aria-label', T.cuarto);
  $$('[data-h]').forEach(e => e.href = `https://bee-17.github.io/${e.dataset.h}/${l === 'en' ? 'en/' : ''}`); document.title = l === 'en' ? 'Xiomara Garcia Silva · Websites and Android apps' : 'Xiomara Garcia Silva · Páginas web y apps Android';
  $$('[data-en]').forEach(e => e.innerHTML = l === 'en' ? e.dataset.en : e.dataset.es); Panal.pinta(l);
  $$('a[href^="proyectos/"]').forEach(a => a.setAttribute('href', a.getAttribute('href').split('?')[0] + '?l=' + l));
  b.textContent = l === 'en' ? 'Español' : 'English'; b.lang = l === 'en' ? 'es' : 'en'; b.setAttribute('aria-label', l === 'en' ? 'Cambiar a español' : 'Switch to English');
}
$('#idioma').onclick = () => { const l = idioma === 'es' ? 'en' : 'es'; pon(l); try { localStorage.idioma = l; } catch (e) { } };
let antes = new URLSearchParams(location.search).get('l'); try { antes = antes || localStorage.idioma; } catch (e) { } pon(antes === 'en' || antes === 'es' ? antes : (/^es/i.test(navigator.language) ? 'es' : 'en'));

/* la cámara sigue al scroll: cada sección es una parada y descansa un rato en ella */
const mas = $('#mas'), guia = $('#guia');
const partes = $$('.parada'), textos = $$('.texto');
guia.innerHTML = partes.map(p => `<li><a href="#${p.id}" tabindex="-1"><svg viewBox="0 0 30 34"><path d="M15 3l12 7v14l-12 7l-12-7v-14z"/></svg></a></li>`).join('');
function sigue() {
  const y = scrollY, h = innerHeight; let i = partes.length - 1; while (i > 0 && partes[i].offsetTop > y + 1) i--;
  const s = partes[i], viaje = s.offsetHeight - h * .35, t = i === partes.length - 1 ? 0 : Math.max(0, Math.min(1, (y - s.offsetTop - viaje * .3) / (s.offsetHeight - viaje * .3)));
  Cuarto.ir(i + t); Cuarto.tapa(mas.getBoundingClientRect().top < -40); guia.classList.toggle('va', mas.getBoundingClientRect().top > h * .6); [...guia.children].forEach((q, k) => q.classList.toggle('es', k === Math.round(i + t)));
  textos.forEach(e => { const r = e.getBoundingClientRect(); if (r.bottom > -h && r.top < h) e.style.opacity = Math.max(0, Math.min(1, 1 + r.top / (h * .22))); });   // el que se va, se desvanece
}
addEventListener('scroll', sigue, { passive: true }); addEventListener('resize', sigue); sigue();

const NOMBRES = { dulce: '小糖', yago: 'YaGo', melotopia: 'Melotopia', descargatito: 'Descargatito', convertigato: 'Convertigato', xdrop: 'XDrop', yo: 'Xio' }, cartel = $('#nombre-objeto');
const libre = e => !e.target.closest('a,button,p,h1,h2,.hoja,#mas,#carga,header');
addEventListener('pointermove', e => {
  if (e.pointerType === 'touch') return; Cuarto.mirar(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); const o = libre(e) && e.clientX > innerWidth * .4 ? Cuarto.sobre(e.clientX, e.clientY) : (Cuarto.soltar(), null);
  document.body.style.cursor = o ? 'pointer' : ''; cartel.classList.toggle('va', !!o); if (o) { cartel.textContent = NOMBRES[o.clave]; cartel.style.transform = `translate(${o.x}px,${Math.max(70, o.y)}px) translate(-50%,-100%)`; }
});
addEventListener('click', e => { if (!libre(e)) return; const o = Cuarto.sobre(e.clientX, e.clientY); if (o) { cartel.classList.remove('va'); document.getElementById(o.clave).scrollIntoView(); } if (e.pointerType === 'touch') Cuarto.soltar(); });

/* lo que entra a la pantalla aparece con un saltito */
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  const ojo = new IntersectionObserver(L => L.forEach(e => { if (e.isIntersecting) { e.target.classList.remove('espera'); ojo.unobserve(e.target); } }), { rootMargin: '0px 0px -8%' });
  $$('.grande-votatec,.movil,.ruta li,.papel,.oferta,.pasos li,.carta').forEach(e => { if (e.getBoundingClientRect().top > innerHeight) { e.classList.add('espera'); ojo.observe(e); } });
}

/* carga: cada celda del panal es algo que ya está listo */
const carga = $('#carga');
if (carga) {
  const celdas = $$('#carga path'), llena = n => celdas.forEach((c, i) => c.classList.toggle('llena', i < n)), espera = t => new Promise(r => setTimeout(r, t));
  const cosas = [document.fonts ? document.fonts.ready : 0, ...$$('#carga img,.st').slice(0, 1).map(i => i.decode ? i.decode().catch(() => { }) : 0), ...Object.values(IMAGENES).map(s => { const i = new Image(); i.src = s; return i.decode().catch(() => { }); }), new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)))];
  (async () => { for (let i = 0; i < 7; i++) { await Promise.race([cosas[i] || 0, espera(4000)]); await espera(170); llena(i + 1); } await espera(280); carga.classList.add('abre'); await espera(750); carga.remove(); })();
}
