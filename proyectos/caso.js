const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], NS = 'http://www.w3.org/2000/svg';
let idioma = 'es', pinta = () => { };
const L = (es, en) => idioma === 'en' ? en : es;
$$('[data-en]').forEach(e => e.dataset.es = e.innerHTML); $$('[data-alt-en]').forEach(e => { e.dataset.altEs = e.alt; e.dataset.srcEs = e.getAttribute('src'); }); $$('[data-href-en]').forEach(e => e.dataset.hrefEs = e.href);
function pon(l) {
  idioma = l; const k = l === 'en' ? 'En' : 'Es', b = $('#idioma'); document.documentElement.lang = l;
  $$('[data-en]').forEach(e => e.innerHTML = e.dataset[k.toLowerCase()]); $$('[data-alt-en]').forEach(e => { e.alt = e.dataset['alt' + k]; const s = l === 'en' && e.dataset.srcEn || e.dataset.srcEs; if (e.getAttribute('src') !== s) e.src = s; }); $$('[data-href-en]').forEach(e => e.href = e.dataset['href' + k]);
  $$('a[href*=".html"]').forEach(a => { const [u, h] = a.getAttribute('href').split('#'); a.setAttribute('href', u.split('?')[0] + '?l=' + l + (h ? '#' + h : '')); });
  b.textContent = L('English', 'Español'); b.lang = l === 'en' ? 'es' : 'en'; b.setAttribute('aria-label', L('Switch to English', 'Cambiar a español')); pinta();
}
$('#idioma').onclick = () => { pon(idioma === 'es' ? 'en' : 'es'); try { localStorage.idioma = idioma; } catch (e) { } };
let antes = new URLSearchParams(location.search).get('l'); try { antes = antes || localStorage.idioma; } catch (e) { }

/* YaGo: el mismo algoritmo de ItineraryPlanner.kt, con lugares de ejemplo. x, y en metros */
if ($('#demo-yago')) {
  const LUGARES = [[['Parque', 'Park'], 900, 700, 45, 0, 6, 22], [['Museo', 'Museum'], 1700, 2300, 90, 15, 9, 17], [['Mirador', 'Viewpoint'], 4600, 500, 40, 0, 6, 23], [['Feria', 'Fair'], 3000, 1500, 60, 10, 12, 21], [['Huaca', 'Ruins'], 5200, 2400, 75, 20, 9, 16], [['Café', 'Café'], 2400, 700, 45, 18, 8, 22], [['Malecón', 'Boardwalk'], 6300, 1300, 60, 0, 0, 24], [['Galería', 'Gallery'], 3900, 2600, 50, 0, 14, 20]].map(([n, x, y, dura, cuesta, abre, cierra]) => ({ n, x, y, dura, cuesta, abre, cierra }));
  const MODO = { pie: [80, 0, 40], bus: [220, 8, 50], auto: [350, 5, 45] }, est = { min: 240, sol: 30, modo: 'pie' }, INI = { x: 2300, y: 1500 };
  const tramo = (a, b, [v, extra]) => { const m = Math.hypot(a.x - b.x, a.y - b.y) * 1.3; return Math.max(1, Math.min(Math.ceil(m / 80), Math.ceil(m / v) + extra)); };
  function plan() {
    const M = MODO[est.modo], r = []; let aqui = INI, reloj = 600, usado = 0, gasto = 0, quedan = [...LUGARES];
    while (r.length < 5) {
      const caben = quedan.map(p => [p, tramo(aqui, p, M)]).filter(([p, t]) => { const llega = Math.ceil((reloj + t) / 5) * 5; return t <= M[2] && usado + t + p.dura <= est.min && gasto + p.cuesta <= est.sol && llega >= p.abre * 60 && llega + p.dura <= p.cierra * 60; }).sort((a, b) => a[1] - b[1]);
      if (!caben.length) break; const [p, t] = caben[0], llega = reloj + t; r.push({ p, t, hora: Math.ceil(llega / 5) * 5 }); usado += t + p.dura; gasto += p.cuesta; reloj = llega + p.dura; aqui = p; quedan = quedan.filter(q => q !== p);
    }
    return { r, usado, gasto };
  }
  const hora = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`, dur = m => m < 60 ? m + ' min' : `${Math.floor(m / 60)} h${m % 60 ? ' ' + m % 60 + ' min' : ''}`, d = $('#demo-yago');
  pinta = () => {
    const { r, usado, gasto } = plan(), X = p => 40 + p.x / 10, Y = p => 40 + p.y / 10;
    if (!d.firstChild) { d.innerHTML = '<div class="controles"><label><span></span> <output></output><input type="range" id="y-min" min="60" max="480" step="30"></label><label><span></span> <output></output><input type="range" id="y-sol" min="0" max="80" step="5"></label><div class="opciones"></div></div><div class="mapa"></div><div aria-live="polite"><ol class="paradas"></ol><p class="resultado"></p></div>'; $('#y-min').value = est.min; $('#y-sol').value = est.sol; $('#y-min').oninput = e => { est.min = +e.target.value; pinta(); }; $('#y-sol').oninput = e => { est.sol = +e.target.value; pinta(); }; }
    const [a, b] = d.querySelectorAll('label'); a.children[0].textContent = L('Tengo', 'I have'); a.children[1].textContent = dur(est.min); b.children[0].textContent = L('Puedo gastar', 'I can spend'); b.children[1].textContent = 'S/ ' + est.sol;
    const o = d.querySelector('.opciones'), foco = document.activeElement.dataset?.m; o.innerHTML = [['pie', L('A pie', 'On foot')], ['bus', 'Bus'], ['auto', L('Auto', 'Car')]].map(([k, t]) => `<button type="button" data-m="${k}" aria-pressed="${est.modo === k}">${t}</button>`).join(''); o.querySelectorAll('button').forEach(q => q.onclick = () => { est.modo = q.dataset.m; pinta(); }); if (foco) o.querySelector(`[data-m=${foco}]`).focus();
    const pts = [INI, ...r.map(s => s.p)];
    d.querySelector('.mapa').innerHTML = `<svg viewBox="0 0 720 350" role="img" aria-label="${L('Mapa de ejemplo con la ruta', 'Sample map with the route')}"><rect width="720" height="350" fill="#e9eebc"/><g stroke="#fff" stroke-width="9" fill="none">${[70, 170, 265].map(y => `<path d="M0 ${y}L720 ${y - 20}"/>`).join('')}${[110, 235, 370, 500, 625].map(x => `<path d="M${x} 0L${x + 25} 350"/>`).join('')}</g><path d="M${pts.map(p => X(p) + ' ' + Y(p)).join('L')}" fill="none" stroke="#7a3ff2" stroke-width="5" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="1 11"/>
      ${LUGARES.map(p => { const i = r.findIndex(s => s.p === p); return `<circle cx="${X(p)}" cy="${Y(p)}" r="${i < 0 ? 8 : 15}" fill="${i < 0 ? '#a9ae7c' : '#7a3ff2'}" stroke="#fff" stroke-width="3"/>${i < 0 ? '' : `<text x="${X(p)}" y="${Y(p) + 5}" text-anchor="middle" style="fill:#fff">${i + 1}</text>`}<text x="${X(p)}" y="${Y(p) + (i < 0 ? 25 : 32)}" text-anchor="middle">${L(...p.n)}</text>`; }).join('')}<circle cx="${X(INI)}" cy="${Y(INI)}" r="9" fill="#432b5e" stroke="#fff" stroke-width="4"/><text x="${X(INI) - 17}" y="${Y(INI) + 5}" text-anchor="end">${L('Tú', 'You')}</text></svg>`;
    d.querySelector('.paradas').innerHTML = r.map(s => `<li><b>${hora(s.hora)}</b><span>${L(...s.p.n)}, ${dur(s.p.dura)}</span><span>${s.p.cuesta ? 'S/ ' + s.p.cuesta : L('gratis', 'free')}</span></li>`).join('');
    d.querySelector('.resultado').innerHTML = r.length ? L(`Usa <strong>${dur(usado)}</strong> y <strong>S/ ${gasto}</strong>, contando los traslados.`, `Uses <strong>${dur(usado)}</strong> and <strong>S/ ${gasto}</strong>, travel included.`) : L('Con tan poco tiempo no entra ningún lugar abierto. Prueba con un poco más.', 'No open place fits in that little time. Try a bit more.');
  };
}

/* Melotopia: la búsqueda de tono de arranger.py, solo con la melodía y un instrumento de 8 teclas */
if ($('#demo-melotopia')) {
  const N = 'G4 1.5 A4 .5 G4 1 E4 3 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 B4 3 C5 2 C5 1 G4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 A4 2 A4 1 C5 1.5 B4 .5 A4 1 G4 1.5 A4 .5 G4 1 E4 3 D5 2 D5 1 F5 1.5 D5 .5 B4 1 C5 3 E5 3 C5 1.5 G4 .5 E4 1 G4 1.5 F4 .5 D4 1 C4 3'.split(' '), G = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  const notas = []; let t = 0; for (let i = 0; i < N.length; i += 2) { const l = +N[i + 1]; notas.push({ n: G[N[i][0]] + 12 * (+N[i][1] + 1) - 2, t, l }); t += l; }   // -2: está en si bemol, como en muchas partituras
  const TECLAS = [60, 62, 64, 65, 67, 69, 71, 72], total = t, clase = n => ((n % 12) + 12) % 12, tipo = n => TECLAS.includes(n) ? 2 : TECLAS.some(k => clase(k) === clase(n)) ? 1 : 0;
  const puntos = s => notas.reduce((a, q) => a + (Math.min(q.l * .4, 1) + .1) * tipo(q.n + s) / 2, 0) - .0005 * Math.abs(s) * notas.length;
  const mejor = () => { let b = -48; for (let s = -48; s <= 48; s++) if (puntos(s) > puntos(b) + 1e-9) b = s; return b; };
  const pone = n => { const m = TECLAS.filter(k => clase(k) === clase(n)), c = m.length ? m : TECLAS; return c.reduce((a, k) => Math.abs(k - n) < Math.abs(a - n) ? k : a); };
  let tono = 0, ctx, suena = []; const d = $('#demo-melotopia');
  const calla = () => { suena.forEach(o => { try { o.stop(); } catch (e) { } }); suena = []; };
  function toca() { calla(); ctx = ctx || new (window.AudioContext || webkitAudioContext)(); ctx.resume(); const y = ctx.currentTime + .08; notas.forEach(q => { const o = ctx.createOscillator(), g = ctx.createGain(), a = y + q.t * .4, l = q.l * .4; o.type = 'triangle'; o.frequency.value = 440 * 2 ** ((pone(q.n + tono) - 69) / 12); g.gain.setValueAtTime(0, a); g.gain.linearRampToValueAtTime(.16, a + .02); g.gain.exponentialRampToValueAtTime(.001, a + l); o.connect(g).connect(ctx.destination); o.start(a); o.stop(a + l); suena.push(o); }); }
  pinta = () => {
    if (!d.firstChild) { d.innerHTML = '<div class="rollo"></div><div class="controles"><label><span></span> <output></output><input type="range" id="m-tono" min="-12" max="12" step="1" value="0"></label><div class="opciones"><button type="button" class="fuerte" id="m-elige"></button><button type="button" id="m-toca"></button><button type="button" id="m-para"></button></div></div><p class="resultado" aria-live="polite"></p>'; $('#m-tono').oninput = e => { calla(); tono = +e.target.value; pinta(); }; $('#m-elige').onclick = () => { calla(); tono = mejor(); $('#m-tono').value = tono; pinta(); }; $('#m-toca').onclick = toca; $('#m-para').onclick = calla; }
    d.querySelector('label span').textContent = L('Tono', 'Pitch'); d.querySelector('output').textContent = (tono > 0 ? '+' : '') + tono; $('#m-elige').textContent = L('Que elija el programa', 'Let the program choose'); $('#m-toca').textContent = L('Escuchar', 'Listen'); $('#m-para').textContent = L('Parar', 'Stop');
    const Y = n => 300 - (n - 46) * 7.4, X = v => 14 + v / total * 692, C = ['#c94f68', '#e3a93c', '#7a4fa6'];
    d.querySelector('.rollo').innerHTML = `<svg viewBox="0 0 720 320" role="img" aria-label="${L('Notas de la canción sobre las 8 teclas', 'The song’s notes over the 8 keys')}"><rect width="720" height="320" fill="#f3ebfa"/>${TECLAS.map(k => `<rect x="0" y="${Y(k) - 3.7}" width="720" height="7.4" fill="#d9c8ec"/>`).join('')}${notas.map(q => { const v = q.n + tono; return `<rect x="${X(q.t)}" y="${Math.max(3, Math.min(311, Y(v) - 4))}" width="${q.l / total * 692 - 2.5}" height="8" rx="4" fill="${C[tipo(v)]}"/>`; }).join('')}</svg>`;
    const c = [0, 0, 0]; notas.forEach(q => c[tipo(q.n + tono)]++);
    d.querySelector('.resultado').innerHTML = L(`De ${notas.length} notas, <strong>${c[2]}</strong> caen justo en una tecla, <b style="color:#8a5c00">${c[1]}</b> se conservan en otra octava y <b style="color:#b0304c">${c[0]}</b> se pierden.`, `Out of ${notas.length} notes, <strong>${c[2]}</strong> land exactly on a key, <b style="color:#8a5c00">${c[1]}</b> survive in another octave and <b style="color:#b0304c">${c[0]}</b> are lost.`);
  };
}

/* XDrop: el reparto de Costing.kt y el semáforo de Pricing.kt, con números inventados */
if ($('#demo-xdrop')) {
  const LINEAS = [{ n: ['Figura suelta', 'Loose figure'], u: 12, y: 8, g: 180 }, { n: ['Set grande', 'Large set'], u: 1, y: 60, g: 480 }], FLETE = 180, CAMBIO = .53, BOLSA = .3, MIN = 1.3, d = $('#demo-xdrop'); let modo = 'unidad', precio = 70;
  pinta = () => {
    if (!d.firstChild) { d.innerHTML = '<div class="opciones"></div><table></table><div class="controles"><label><span></span> <output></output><input type="range" id="x-precio" min="30" max="160" step="5" value="70"></label></div><p class="semaforo" aria-live="polite"></p>'; $('#x-precio').oninput = e => { precio = +e.target.value; pinta(); }; }
    const g = LINEAS.reduce((a, l) => a + l.g, 0), u = LINEAS.reduce((a, l) => a + l.u, 0), costo = LINEAS.map(l => { const f = FLETE * (modo === 'peso' ? l.g / g : l.u / u) / l.u; return { base: l.y * CAMBIO, f: f * CAMBIO, t: (l.y + f) * CAMBIO }; }), S = x => 'S/ ' + x.toFixed(2);
    const o = d.querySelector('.opciones'), foco = document.activeElement.dataset?.m; o.innerHTML = [['unidad', L('Partes iguales', 'Equal parts')], ['peso', L('Según el peso', 'By weight')]].map(([k, t]) => `<button type="button" data-m="${k}" aria-pressed="${modo === k}">${t}</button>`).join(''); o.querySelectorAll('button').forEach(b => b.onclick = () => { modo = b.dataset.m; pinta(); }); if (foco) o.querySelector(`[data-m=${foco}]`).focus();
    d.querySelector('table').innerHTML = `<tr><th scope="col">${L('Cada una', 'Each')}</th><th scope="col">${L('Precio', 'Price')}</th><th scope="col">${L('Flete', 'Freight')}</th><th scope="col">${L('Costo real', 'Real cost')}</th></tr>` + LINEAS.map((l, i) => `<tr><td>${L(...l.n)}</td><td>${S(costo[i].base)}</td><td>${S(costo[i].f)}</td><td><b>${S(costo[i].t)}</b></td></tr>`).join('');
    d.querySelector('label span').textContent = L('Vendo el set a', 'I sell the set for'); d.querySelector('output').textContent = 'S/ ' + precio;
    const piso = costo[1].t + BOLSA, gana = precio - piso, k = gana < 0 ? 'mal' : precio < piso * MIN ? 'poco' : 'bien', s = d.querySelector('.semaforo'); s.className = 'semaforo ' + k;
    s.textContent = { bien: L('Ganan bien', 'Good profit'), poco: L('Ganan poco', 'Low profit'), mal: L('Pierden plata', 'Losing money') }[k] + ': ' + (gana < 0 ? '−' : '+') + S(Math.abs(gana)) + L(' en esta venta', ' on this sale');
  };
}
pon(antes === 'en' || antes === 'es' ? antes : /^es/i.test(navigator.language) ? 'es' : 'en');
