{
const $ = i => document.getElementById(i);
const st = { get(k, d) { try { return localStorage.getItem('and_' + k) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('and_' + k, v); } catch {} } };
let L = st.get('lang', (navigator.language || 'es').startsWith('en') ? 'en' : 'es');
const X = (es, en) => L === 'es' ? es : en, T = a => X(a[0], a[1]);
const hoy = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Bogota' }).format(new Date());
const fecha = s => new Date(s + 'T12:00:00Z').toLocaleDateString(X('es-CO', 'en-US'), { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' });
let n = 4, img = null;
const hoja = $('lienzo').getContext('2d');

function textos() {
  document.documentElement.lang = L;
  $('es').className = L === 'es' ? 'on' : ''; $('en').className = L === 'en' ? 'on' : '';
  const t = {
    nombre: ANDERSON.nombre, barco: X('Lancha ', 'Boat: ') + ANDERSON.lancha, lema: T(ANDERSON.lema), intro: T(ANDERSON.intro),
    muestra: ANDERSON.muestra ? X('Versión de muestra. El nombre y algunas fotos son provisionales: faltan el logo, los precios y los videos de Anderson.', 'Sample version. The name and some photos are placeholders until Anderson sends his logo, prices and videos.') : '',
    tr: X('Así es el recorrido', 'How the trip goes'), sr: X('Cinco momentos en un solo paseo.', 'Five moments in a single trip.'),
    tb: X('Arma tu salida', 'Plan your trip'), sb: X('Toca los puestos o usa los botones. En la lancha caben 25.', 'Tap the seats or use the buttons. The boat fits 25.'),
    l1: X('Tu nombre', 'Your name'), l2: X('¿Qué día quieres ir?', 'Which day?'), l3: X('Queremos la lancha solo para nosotros', 'We want the boat to ourselves'),
    rot: X('Así le llega el mensaje a Anderson', 'This is the message Anderson gets'), enviar: X('Pedir cupo por WhatsApp', 'Ask for seats on WhatsApp'),
    nota: X('Te atiende ' + ANDERSON.lanchero + ' y te confirma por WhatsApp el precio, la hora y el punto de salida.', ANDERSON.lanchero + ' confirms the price, time and departure point on WhatsApp.'),
    tp: X('Tu postal del paseo', 'Your trip postcard'), sp: X('Pon tu foto en el mar y llévate la postal para compartirla.', 'Add your photo in the sea and take the postcard home.'),
    l4: X('¿Quiénes fueron?', 'Who went?'), l5: X('Escoger mi foto', 'Choose my photo'), guardar: X('Guardar o compartir la postal', 'Save or share the postcard'),
    np: X('Tu foto no se sube a ninguna parte: la postal se hace en tu celular.', 'Your photo is never uploaded: the postcard is made on your phone.'),
    ta: X('Antes de zarpar', 'Before we set off'), pie: ANDERSON.lanchero + '. ' + X('Playa Blanca, isla Barú, Cartagena de Indias. WhatsApp +57 350 845 6963.', 'Playa Blanca, Barú island, Cartagena de Indias. WhatsApp +57 350 845 6963.'), cr: X('Créditos de las fotos', 'Photo credits'),
    fijo: X('Reservar mi puesto', 'Book my seat'),
  };
  for (const k in t) $(k).textContent = t[k];
  $('quien').placeholder = X('Ej. Marta', 'E.g. Martha'); $('dedica').placeholder = X('Familia Pérez', 'The Smith family');
  $('menos').ariaLabel = X('Quitar un puesto', 'Remove a seat'); $('mas').ariaLabel = X('Agregar un puesto', 'Add a seat');
  $('paradas').innerHTML = PARADAS.map((p, i) => `<article class="parada${p.arriba ? ' arriba' : p.baja ? ' baja' : ''}" style="--i:${i}"><img src="fotos/${p.f}.jpg" alt="${T(p.t)}" style="object-position:${p.pos}"><div><h3>${T(p.t)}</h3><p>${T(p.d)}</p></div></article>`).join('');
  $('consejos').innerHTML = CONSEJOS.map(c => `<div><dt>${T(c[0])}</dt><dd>${T(c[1])}</dd></div>`).join('');
  $('creditos').innerHTML = CREDITOS.map(c => `<li><a href="https://commons.wikimedia.org/wiki/${c[3]}" target="_blank" rel="noopener">${c[0]}</a>, ${c[1]}, ${c[2]}, Wikimedia Commons (${X('recortada', 'cropped')})</li>`).join('');
  pinta(); postal(); letrero();
}
function pinta() {
  [...$('puestos').children].forEach((b, i) => { b.className = i < n ? 'on' : ''; b.ariaLabel = X(`${i + 1} puestos`, `${i + 1} seats`); });
  $('cuantos').textContent = X(`${n} ${n > 1 ? 'personas' : 'persona'}`, `${n} ${n > 1 ? 'people' : 'person'}`);
  const q = $('quien').value.trim(), d = $('dia').value, toda = $('toda').checked;
  const m = [X(`Hola, Anderson${q ? '. Soy ' + q : ''}.`, `Hi Anderson${q ? ", I'm " + q : ''}.`),
    X('Quiero hacer el recorrido por Playa Blanca.', 'I would like to take the Playa Blanca boat trip.'),
    X('Personas: ', 'People: ') + n, X('Día: ', 'Day: ') + (d ? fecha(d) : X('por definir', 'to be decided')),
    toda ? X('Queremos la lancha solo para nosotros.', 'We want the boat to ourselves.') : '',
    X('¿Me confirmas precio, hora y punto de salida?', 'Could you confirm the price, time and departure point?')].filter(Boolean).join('\n');
  $('globo').textContent = m; $('enviar').href = `https://wa.me/${ANDERSON.whatsapp}?text=${encodeURIComponent(m)}`;
}
function cubre(im, x, y, w, h) { const r = Math.max(w / im.width, h / im.height), a = w / r, b = h / r; hoja.drawImage(im, (im.width - a) / 2, (im.height - b) / 2, a, b, x, y, w, h); }
function postal() {
  const c = hoja; c.fillStyle = '#fff'; c.fillRect(0, 0, 1080, 1350); if (img) cubre(img, 0, 0, 1080, 1090);
  const borde = y => { c.moveTo(0, 985 + y); c.quadraticCurveTo(500, 1105 + y, 1080, 960 + y); };
  c.beginPath(); borde(0); c.lineTo(1080, 1350); c.lineTo(0, 1350); c.fillStyle = '#fff'; c.fill();
  c.beginPath(); borde(34); c.lineWidth = 24; c.strokeStyle = '#0e55a8'; c.stroke();
  c.textAlign = 'center'; c.fillStyle = '#0e55a8';
  const quien = $('dedica').value.trim() || X('Estuvimos aquí', 'We were here'); let s = 100;
  do c.font = `${s -= 4}px Shrikhand,serif`; while (c.measureText(quien).width > 960 && s > 30);
  c.fillText(quien, 540, 1196);
  c.fillStyle = '#06303f'; c.font = '600 40px Figtree,sans-serif'; c.fillText('Playa Blanca, Barú', 540, 1262);
  c.font = '500 32px Figtree,sans-serif'; c.fillText(X('Con ', 'With ') + ANDERSON.nombre, 540, 1310);
}
const carga = (src, fin) => { const i = new Image(); i.onload = () => { img = i; postal(); fin?.(); }; i.onerror = () => { $('np').textContent = X('Esa foto no se pudo abrir. Prueba con otra.', 'That photo could not be opened. Try another.'); }; i.src = src; };

$('puestos').innerHTML = '<button type="button"></button>'.repeat(ANDERSON.cupo);
[...$('puestos').children].forEach((b, i) => b.onclick = () => { n = i + 1; pinta(); });
$('menos').onclick = () => { n = Math.max(1, n - 1); pinta(); };
$('mas').onclick = () => { n = Math.min(ANDERSON.cupo, n + 1); pinta(); };
$('dia').min = hoy(); $('forma').oninput = pinta; $('forma').onsubmit = e => e.preventDefault(); $('dedica').oninput = postal;
$('foto').onchange = e => { const f = e.target.files[0]; if (!f) return; const u = URL.createObjectURL(f); carga(u, () => URL.revokeObjectURL(u)); };
$('guardar').onclick = () => $('lienzo').toBlob(async b => {
  const f = new File([b], 'postal-playa-blanca.jpg', { type: 'image/jpeg' });
  try { if (navigator.canShare?.({ files: [f] })) return await navigator.share({ files: [f] }); } catch (e) { if (e.name === 'AbortError') return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = f.name; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  $('np').textContent = X('Si no se descargó, toma una captura de pantalla de la postal.', 'If it did not download, take a screenshot of the postcard.');
}, 'image/jpeg', .9);
// Música: arranca con el primer toque (los celulares no dejan antes) y se quita con el botón
let ac, sonando = false, quiere = st.get('musica', 'si') === 'si', cargando = null;
const letrero = () => { $('musica').textContent = sonando ? X('Quitar música', 'Music off') : X('Poner música', 'Music on'); $('musica').ariaPressed = sonando; };
async function suena() {
  quiere = true; const M = ANDERSON.musica;
  try {
    ac ??= new (window.AudioContext || window.webkitAudioContext)(); ac.resume();
    cargando ??= fetch(M.archivo).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(b => new Promise((ok, no) => ac.decodeAudioData(b, ok, no))).then(b => {
      const s = ac.createBufferSource(), v = ac.createGain(); s.buffer = b; s.loop = true; s.loopStart = M.inicio; s.loopEnd = M.inicio + M.dura;
      v.gain.setValueAtTime(0, ac.currentTime); v.gain.linearRampToValueAtTime(M.volumen, ac.currentTime + 1.2); s.connect(v).connect(ac.destination); s.start(0, M.inicio); });
    await cargando; if (!quiere) return ac.suspend(); await ac.resume(); sonando = true;
  } catch { cargando = null; sonando = false; }
  letrero();
}
const calla = () => { quiere = false; sonando = false; ac?.suspend(); letrero(); };
$('musica').onclick = e => { e.stopPropagation(); sonando ? calla() : suena(); st.set('musica', quiere ? 'si' : 'no'); };
if (quiere) document.addEventListener('click', e => { if (quiere && !sonando && !e.target.closest('#enviar')) suena(); }, { once: true });
document.addEventListener('visibilitychange', () => { if (sonando) document.hidden ? ac.suspend() : ac.resume(); });
for (const l of ['es', 'en']) $(l).onclick = () => { L = l; st.set('lang', l); textos(); };
const vigia = new IntersectionObserver(e => $('fijo').classList.toggle('fuera', e[0].isIntersecting)); vigia.observe($('reservar'));
textos(); carga('fotos/baru.jpg');
document.fonts?.load('90px Shrikhand').then(postal, () => {});
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
}
