/* Panal de habilidades. Cada celda: nombre, familia, proyectos donde se usó, qué hice con ella [español, inglés] */
const Panal = (() => {
  const F = { len: ['Lenguajes', 'Languages'], app: ['Para armar apps y webs', 'For building apps and sites'], dat: ['Datos y nube', 'Data and cloud'], pro: ['Programas', 'Programs'] };
  const H = [
    ['Kotlin', 'len', 'yago xdrop', 'Es con lo que hago mis apps Android. YaGo tiene 322 archivos en Kotlin.', 'What I use for my Android apps. YaGo has 322 Kotlin files.'],
    ['JavaScript', 'len', 'dulce melotopia descargatito convertigato', 'La tienda, las demos y las ventanas de mis programas, sin frameworks.', 'The shop, the demos and my programs’ windows, with no frameworks.'],
    ['Jetpack Compose', 'app', 'yago xdrop', 'Las pantallas de mis dos apps Android.', 'The screens of both my Android apps.'],
    ['Supabase', 'dat', 'yago xdrop', 'Cuentas, base de datos, archivos y permisos por persona.', 'Accounts, database, files and per-person permissions.'],
    ['Android Studio', 'pro', 'yago xdrop', 'Donde programo, pruebo y compilo las apps.', 'Where I code, test and build the apps.'],
    ['Flutter', 'app', 'glam katze', 'Glam Nails Studio y Katze Kasse, dos apps que hice en la carrera.', 'Glam Nails Studio and Katze Kasse, two apps from my degree.'],
    ['Python', 'len', 'melotopia descargatito convertigato', 'El arreglo musical de Melotopia, la cola de Descargatito y el motor que arma los Word de Convertigato.', 'Melotopia’s music arranger, Descargatito’s queue and the engine that builds Convertigato’s Word files.'],
    ['HTML y CSS', 'len', 'dulce melotopia descargatito convertigato', 'Interfaces que se acomodan al celular y a la compu, como esta página.', 'Interfaces that adapt to phones and computers, like this page.', 'HTML and CSS'],
    ['React', 'app', 'yago', 'El panel web con el que se administra YaGo.', 'The web panel used to manage YaGo.'],
    ['PostgreSQL', 'dat', 'yago xdrop', 'YaGo usa 56 tablas, búsqueda por cercanía y reglas de seguridad por fila.', 'YaGo uses 56 tables, nearby search and row-level security rules.'],
    ['Git y GitHub', 'pro', 'yago melotopia descargatito convertigato', 'Ramas, pull requests, versiones y páginas publicadas.', 'Branches, pull requests, releases and published pages.', 'Git and GitHub'],
    ['Next.js', 'app', 'votatec', 'VotaTec y un marketplace, con páginas que se arman en el servidor.', 'VotaTec and a marketplace, with server-rendered pages.'],
    ['Laravel', 'app', '', 'Dos webs en equipo: la tienda D’Campo y la plataforma APRENDE365.', 'Two team websites: the D’Campo shop and the APRENDE365 platform.'],
    ['TypeScript', 'len', 'yago votatec', 'El panel de YaGo, sus funciones en la nube y VotaTec.', 'YaGo’s panel, its cloud functions and VotaTec.'],
    ['Java', 'len', 'prosync', 'Con Spring Boot: ProSync y microservicios para citas de hospital y una mesa de ayuda.', 'With Spring Boot: ProSync and microservices for hospital appointments and a help desk.'],
    ['PHP', 'len', '', 'La parte del servidor de D’Campo y APRENDE365.', 'The server side of D’Campo and APRENDE365.'],
    ['Node.js', 'app', 'votatec katze dulce', 'Las API de VotaTec y Katze Kasse, y las pruebas de la tienda.', 'The VotaTec and Katze Kasse APIs, and the shop’s tests.'],
    ['MySQL', 'dat', 'votatec', 'Los votos y el padrón de VotaTec, sin permitir votos dobles.', 'VotaTec’s votes and voter roll, with no double voting.'],
    ['MongoDB', 'dat', '', 'Lo básico: una API con Express y un inicio de sesión que hice en clases.', 'The basics: an Express API and a login I built in class.'],
    ['Cloudflare', 'dat', 'dulce', 'El servidor que guarda cada regalo y comprueba los pagos.', 'The server that stores each gift and checks payments.'],
    ['Room', 'app', 'xdrop', 'La base dentro del celular, para que XDrop funcione sin internet.', 'The on-phone database that lets XDrop work offline.'],
    ['VS Code', 'pro', 'dulce melotopia', 'Para las páginas web y los programas en Python.', 'For websites and Python programs.'],
    ['Swift', 'len', '', 'Una app de compras para iPhone, con SwiftUI.', 'A purchasing app for iPhone, with SwiftUI.'],
    ['Xcode', 'pro', '', 'Para armar y probar mis apps de iPhone.', 'To build and test my iPhone apps.'],
    ['Vercel', 'dat', 'yago votatec', 'Donde están publicados el panel de YaGo y VotaTec.', 'Where YaGo’s panel and VotaTec are published.'],
    ['Docker', 'pro', '', 'Para levantar servicios iguales en cualquier computadora.', 'To run services the same way on any computer.'],
    ['Bizagi', 'pro', 'yago', 'El proceso de YaGo en BPMN, antes de programarlo.', 'YaGo’s process in BPMN, before coding it.'],
  ];
  const P = { dulce: ['小糖', 'pastel'], yago: ['YaGo', 'yago'], melotopia: ['Melotopia', 'melotopia'], descargatito: ['Descargatito', 'descargatito'], convertigato: ['Convertigato', 'convertigato'], xdrop: ['XDrop', 'xdrop'], votatec: ['VotaTec'], glam: ['Glam Nails'], katze: ['Katze Kasse'], prosync: ['ProSync'] };
  const c = document.getElementById('celdas'), d = document.getElementById('detalle'), f = document.getElementById('familias'); let l = 'es', toca = 0, fam = null;
  const nom = h => l === 'en' && h[5] || h[0], T = (es, en) => l === 'en' ? en : es;
  function marca() {
    [...c.querySelectorAll('button')].forEach((b, i) => { b.setAttribute('aria-pressed', i === toca); b.classList.toggle('lejos', !!fam && H[i][1] !== fam); }); [...f.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.f === fam));
    const h = H[toca], pr = h[2].split(' ').filter(Boolean); d.className = h[1]; d.innerHTML = `<p class="fam">${F[h[1]][l === 'en' ? 1 : 0]}</p><h3>${nom(h)}</h3><p>${T(h[3], h[4])}</p>` + (pr.length ? `<div class="usos">${pr.map(k => `<a href="${P[k][1] ? `proyectos/${k}.html?l=${l}` : '#carrera'}"><img src="img/${P[k][1] ? 'st-' + P[k][1] : 'c-' + k}.webp" alt=""><span>${P[k][0]}</span></a>`).join('')}</div>` : '');
  }
  function pinta(idioma) {
    l = idioma || l; const n = innerWidth < 820 ? 3 : 5, filas = []; let i = 0, k = 0; while (i < H.length) { const m = k++ % 2 ? n - 1 : n; filas.push(H.slice(i, i + m).map((h, j) => [h, i + j])); i += m; }
    c.innerHTML = filas.map((r, q0) => `<div>${r.map(([h, q]) => `<button type="button" class="${h[1]}" data-i="${q}" aria-label="${nom(h)}"><svg viewBox="0 0 100 114" aria-hidden="true"><path d="M50 8l42 24.3v49.4L50 106L8 81.7V32.3z"/></svg><span>${nom(h)}</span></button>`).join('')}${'<i class="hueco"></i>'.repeat((q0 % 2 ? n - 1 : n) - r.length)}</div>`).join('');
    f.innerHTML = Object.entries(F).map(([k, v]) => `<button type="button" data-f="${k}" class="${k}">${v[l === 'en' ? 1 : 0]}</button>`).join(''); marca();
  }
  c.onclick = e => { const b = e.target.closest('button'); if (b) { toca = +b.dataset.i; if (fam && H[toca][1] !== fam) fam = null; marca(); } };
  f.onclick = e => { const b = e.target.closest('button'); if (b) { fam = fam === b.dataset.f ? null : b.dataset.f; if (fam && H[toca][1] !== fam) toca = H.findIndex(h => h[1] === fam); marca(); } };
  let ancho = innerWidth < 820; addEventListener('resize', () => { if (ancho !== innerWidth < 820) { ancho = !ancho; pinta(); } });
  return { pinta };
})();
