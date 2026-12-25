// Yürüyüş, rüzgâr, saç ve etek, boyalı görüntü, arayüz.
{
const $ = i => document.getElementById(i), D = Dunya, U = D.U, V3 = THREE.Vector3, cl = (x, a, b) => Math.max(a, Math.min(b, x)), sm = (a, b, x) => { x = cl((x - a) / (b - a), 0, 1); return x * x * (3 - 2 * x); };
const sakla = { al(k, v) { try { return localStorage.getItem(k) ?? v; } catch (e) { return v; } }, koy(k, v) { try { localStorage.setItem(k, v); } catch (e) {} } };
let vakit = 0; // 0 gündüz, 1 gün batımı, 2 gece
const VK = ['gunduz', 'batim', 'gece'], vakitYaz = () => VK.forEach((k, i) => { $(k).setAttribute('aria-pressed', i == vakit); $(k).setAttribute('aria-label', L()[k]); $(k).title = L()[k]; }), vakitAc = v => { vakit = v % 3; vakitYaz(); };
const dilSec = () => { const k = window.HIKAYE_DIL || sakla.al('bahce-dil', ''); if (DILLER[k]) return k; for (const n of navigator.languages || [navigator.language || 'tr']) { const a = n.toLowerCase().split('-')[0]; if (DILLER[a]) return a; } return 'en'; };
const istenen = dilSec(); let dil = ARAYUZ[istenen] ? istenen : 'en';
const L = () => ARAYUZ[dil], dokun = matchMedia('(pointer:coarse)').matches, sakin = matchMedia('(prefers-reduced-motion:reduce)').matches;
const gorulen = new Set(sakla.al('bahce-gorulen', '').split(',').filter(i => TURLER.some(t => t.id == i)));
const tv = $('tuval'); let R;
try { R = new THREE.WebGLRenderer({ canvas: tv, antialias: false, powerPreference: 'high-performance' }); } catch (e) { $('alt').hidden = true; $('hata').hidden = false; }
document.documentElement.classList.toggle('dokun', dokun); addEventListener('pointerdown', e => { if (e.pointerType == 'touch') document.documentElement.classList.add('dokun'); }, true); // dokunmatik ekranlı dizüstünde de yürüme halkası çıkar

// --- dil ve arayüz yazıları
let secili = null, bolge = '';
function yaz() {
  const H = document.documentElement; H.lang = dil; H.dir = dil == 'ar' || dil == 'fa' ? 'rtl' : 'ltr'; H.classList.toggle('yabanci', !!YAZI[dil]); H.classList.toggle('uzunbas', !AD.a && bahceAdi().length > 22); { const [a, b] = yaziAdi(dil); H.style.setProperty('--bas', `"${a}",Marcellus,"Palatino Linotype",Georgia,serif`); H.style.setProperty('--govde', `"${b}","Alegreya Sans","Segoe UI",sans-serif`); } const t = L(); $('fnot').textContent = FOTO[dil][2]; document.querySelectorAll('[data-y]').forEach(e => e.textContent = t[e.dataset.y]); $('kural').textContent = dokun ? t.dokunK : t.fareK; if (typeof ipucuYaz == 'function') ipucuYaz(); adYaz(); $('ara').placeholder = t.ara; $('ara').setAttribute('aria-label', t.ara); $('dil').setAttribute('aria-label', t.dil);
  document.querySelectorAll('.kapat').forEach(b => b.setAttribute('aria-label', t.kapat)); sesYaz(); vakitYaz(); defterYaz(); if (secili) kartYaz(secili); levhaYaz();
}
function sesYaz() { const a = Ses.acik; $('ses').setAttribute('aria-pressed', a); $('ses').setAttribute('aria-label', a ? L().sesKapa : L().sesAc); $('dalga').style.display = a ? '' : 'none'; $('sus').style.display = a ? 'none' : ''; }
$('dil').innerHTML = Object.entries(DILLER).map(([k, a]) => `<option value="${k}">${a}</option>`).join(''); $('dil').value = dil; $('dil').onchange = e => dilAc(e.target.value, true);
function levhaYaz() { if (!R || !D.tarhlar.length) return; const ad = bahceAdi(), it = AD.a && AD.i, kn = yaziDili(ad, dil), ki = it ? yaziDili(it, dil) : 'en', a = yaziAdi(kn)[0], b = yaziAdi(ki)[0], ciz = () => D.levhaYaz(ad, a, it, b); ciz();
  const y = [[kn, a, ad], [ki, b, it]].filter(q => YAZI[q[0]] && q[2]); if (y.length) Promise.all(y.map(q => document.fonts.load(`400 40px "${q[1]}"`, q[2]))).then(() => { if (bahceAdi() == ad && (AD.a && AD.i) == it) ciz(); }).catch(() => {}); }
// --- bahçenin adı
const AD = (() => { try { const o = JSON.parse(sakla.al('bahce-ad', '{}')); return { a: String(o.a || '').slice(0, 40), i: String(o.i || '').slice(0, 60) }; } catch (e) { return { a: '', i: '' }; } })();
const bahceAdi = () => AD.a || SITE_ADI || L().baslik;
function adYaz() {
  const t = ADLIK[dil], ad = bahceAdi(), k = yaziDili(ad, dil), h = $('ad'); yaziYukle(k).then(levhaYaz); if (AD.i) yaziYukle(yaziDili(AD.i, dil)).then(levhaYaz);
  h.textContent = ad; h.dir = $('ithaf').dir = 'auto'; document.title = bahceAdi(); h.style.fontFamily = `"${yaziAdi(k)[0]}",Marcellus,"Palatino Linotype",Georgia,serif`; const en = [...ad].reduce((s, c) => s + (/[\u3040-\u9fff\uac00-\ud7af]/.test(c) ? 1.9 : 1), 0); h.style.setProperty('--kc', AD.a ? cl(Math.sqrt(16 / en), .55, 1) : 1); h.classList.toggle('ozel', !!AD.a);
  $('ithaf').textContent = AD.i; $('ithaf').hidden = !(AD.a && AD.i); $('ithaf').style.fontFamily = `"${yaziAdi(yaziDili(AD.i, dil))[0]}",Marcellus,Georgia,serif`;
  document.querySelectorAll('.adAc').forEach(b => b.textContent = t[AD.a ? 1 : 0]); $('adB').textContent = t[2]; $('adG').placeholder = t[3]; $('adG').setAttribute('aria-label', t[2]); $('ithE').textContent = t[4]; $('ithS').textContent = t[10]; [5, 6].forEach((n, i) => { const e = $('ith' + i); e.textContent = t[n].replace('%', '…'); }); $('adN').textContent = t[7]; $('adK').textContent = t[8]; $('adS').textContent = t[9];
}
document.querySelectorAll('.adAc').forEach(b => b.onclick = () => { $('adG').value = AD.a; $('ithG').value = AD.i; $('adS').hidden = !AD.a; $('adP').showModal(); $('adG').focus(); });
const adKoy = (a, i) => { AD.a = a.replace(/\s+/g, ' ').trim(); AD.i = AD.a ? i.replace(/\s+/g, ' ').trim() : ''; sakla.koy('bahce-ad', JSON.stringify(AD)); $('adP').close(); adYaz(); levhaYaz(); };
$('adF').onsubmit = e => { e.preventDefault(); adKoy($('adG').value, $('ithG').value); }; $('adS').onclick = () => adKoy('', ''); $('adX').onclick = () => $('adP').close(); $('adP').onkeydown = $('adP').onkeyup = e => e.stopPropagation(); $('adP').onclick = e => { if (e.target == $('adP')) $('adP').close(); };
[0, 1].forEach(n => $('ith' + n).onclick = () => { // kalıbı yazar, adı yazılacak yere imleci koyar; yazılmış ad korunur
  const g = $('ithG'), K = ADLIK[dil].slice(5, 7).map(k => k.split('%')); let v = g.value.trim(); for (const [a, b] of K) if ((a || b) && v.startsWith(a.trim()) && v.endsWith(b.trim())) { v = v.slice(a.trim().length, v.length - b.trim().length || undefined).trim(); break; } const [a, b] = K[n]; g.value = (a + v + b).slice(0, 60); g.focus(); g.setSelectionRange(a.length + v.length, a.length + v.length); });
const dilYuk = {};
function yaziYukle(k) { if (!YAZI[k]) return Promise.resolve(); let l = $('yt-' + k); if (!l) { l = document.createElement('link'); l.id = 'yt-' + k; l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?' + YAZI[k].map(a => 'family=' + a.replace(/ /g, '+')).join('&') + '&display=swap'; l.tamam = new Promise(r => { l.onload = l.onerror = r; }); document.head.append(l); } return l.tamam; }
function dilAc(k, sec) { // yalnızca seçilen dilin dosyası ve yazı tipi iner
  yaziYukle(k);
  const y = dilYuk[k] || (dilYuk[k] = ARAYUZ[k] ? Promise.resolve() : new Promise((ta, ha) => { const s = document.createElement('script'); s.src = 'js/dil/' + k + '.js'; s.onload = ta; s.onerror = ha; document.head.append(s); }));
  dilAc.son = k; return y.then(() => { if (dilAc.son != k) return; dil = k; $('dil').value = k; if (sec) sakla.koy('bahce-dil', k); yaz(); }, () => { delete dilYuk[k]; $('dil').value = dil; });
}
$('ses').onclick = () => { Ses.ac(!Ses.acik); sesIlk = true; sesYaz(); };
let sesIlk = false;
if (istenen != dil) dilAc(istenen); else if (YAZI[dil]) dilAc(dil);
function kartYaz(id) {
  const t = TURLER.find(t => t.id == id), x = t[dil]; $('k-ad').textContent = x.ad; $('k-la').textContent = t.la; $('k-bilgi').textContent = x.bilgi; $('k-bolge').textContent = L().bolge[t.bolge]; const [kim, li, url] = FOTOLAR[id], g = $('k-resim'), F = $('k-foto'), src = 'foto/' + id + '.webp'; if (g.getAttribute('src') != src) { F.classList.remove('geldi'); F.hidden = false; g.onload = () => F.classList.add('geldi'); g.onerror = () => { F.hidden = true; }; g.src = src; } g.alt = x.ad + ', ' + FOTO[dil][1]; $('k-gercek').textContent = FOTO[dil][1]; { const A = $('k-kim'), B = $('k-lis'); A.textContent = FOTO[dil][0] + ': ' + kim; A.href = url; B.textContent = LISANS[li][0]; B.href = LISANS[li][1]; }
  $('k-liste').replaceChildren(...['yer', 'ort', 'zaman', 'boy'].flatMap(k => { const a = document.createElement('dt'), b = document.createElement('dd'); a.textContent = L()[k]; b.textContent = x[k]; return [a, b]; }));
}
function defterYaz() {
  const q = $('ara').value.toLocaleLowerCase(dil).trim(); $('sayac').textContent = L().sayac.replace('%a', gorulen.size).replace('%b', TURLER.length); $('olcek').style.width = gorulen.size / TURLER.length * 100 + '%'; const bosD = !gorulen.size; $('ara').hidden = $('bolgeler').hidden = $('sasirt').hidden = bosD;
  $('bolgeler').replaceChildren(...['', ...Object.keys(BOLGELER)].map(b => { const e = document.createElement('button'); e.textContent = b ? L().bolge[b] : L().hepsi; e.setAttribute('aria-pressed', b == bolge); e.onclick = () => { bolge = b; defterYaz(); }; return e; }));
  const l = TURLER.filter(t => gorulen.has(t.id) && (!bolge || t.bolge == bolge) && (!q || [t.tr.ad, t.en.ad, t.la, t[dil].yer, t[dil].zaman, t[dil].fam, L().bolge[t.bolge]].join(' ').toLocaleLowerCase(dil).includes(q))).sort((a, b) => a[dil].ad.localeCompare(b[dil].ad, dil));
  $('liste').replaceChildren(...l.map(t => { const e = document.createElement('button'), a = document.createElement('b'), i = document.createElement('i'), n = document.createElement('span'); n.className = 'renk' + (gorulen.has(t.id) ? ' var' : ''); n.style.setProperty('--r', renk(t.id)); a.textContent = t[dil].ad; i.textContent = t.la; e.append(n, a, i); e.onclick = () => git(t.id); return e; })); $('bos').textContent = bosD ? L().bosDefter : L().bos; $('bos').hidden = l.length > 0;
}
function renk(id) { if (Bicim.AGAC[id]) return Bicim.AGAC[id]; const s = Bicim.B[id]; if (s.pal) return s.pal[0]; const y = s.f && s.f.find(o => !o.yes && o.t != 'E'); return { kupe: '#d8203c', firca: '#e8283a', banksiya: '#e8202c', cennetkusu: '#f59a24', ortanca: '#7fa4f0', yasemin: '#fff', plumerya: '#f9c8b0', zakkum: '#f07aa0', agacmine: '#f98a3a' }[id] || y?.c2 || y?.c || '#fff'; }
VK.forEach((k, i) => $(k).onclick = () => vakitAc(i));
$('ara').oninput = defterYaz;
const panel = (id, a) => { if (id == 'kart') document.body.classList.toggle('kartli', a); $(id).classList.toggle('acik', a); $(id).inert = !a; };
$('defterD').onclick = () => { kapatKart(); panel('defter', !$('defter').classList.contains('acik')); };
$('sasirt').onclick = () => { const l = [...gorulen]; if (l.length) git(l[Math.floor(Math.random() * l.length)]); };
document.querySelectorAll('.kapat').forEach(b => b.onclick = () => { panel('defter', false); kapatKart(); });
yaz();
// yükleme: bahçe hazırlandıkça uzayan ve çiçek açan sarmaşık
const ilerleme = (() => { // yedi çiçek soldan sağa ışıkla dolar
  const P = [[5, 'M0 0C-7-5-7-14 0-17 7-14 7-5 0 0z'], [8, 'M0 0C-4-6-3.500-14 0-17 3.500-14 4-6 0 0z'], [6, 'M0 0C-6-6-5-12 0-18 5-12 6-6 0 0z'], [4, 'M0 0C-10-4-11-15 0-15 11-15 10-4 0 0z'], [12, 'M0-5C-2.500-9-2-15 0-17 2-15 2.500-9 0-5z'], [5, 'M0 0C-9-6-8-16-2-15L0-12 2-15C8-16 9-6 0 0z'], [3, 'M0 0C-11-5-9-13 0-18 9-13 11-5 0 0z']];
  const g = P.map(([n, d], i) => `<g transform="translate(${30 + i * 60} 22)">${Array.from({ length: n }, (_, k) => `<path d="${d}" transform="rotate(${360 / n * k})"/>`).join('')}<circle r="2.600" fill="#7d6a3c"/></g>`).join('');
  $('sarmasik').innerHTML = `<defs><clipPath id="kir"><rect id="kirp" y="-4" height="52" width="0"/></clipPath></defs><g class="bos" fill="none" stroke="#fff8e0" stroke-width="1.200">${g}</g><g clip-path="url(#kir)" fill="#fff3cf" stroke="#d9b765" stroke-width=".7">${g}</g>`;
  return k => { $('yuk').setAttribute('aria-valuenow', Math.round(k * 100)); $('kirp').style.width = 420 * k + 'px'; };
})(); ilerleme(.04);

if (R) {
R.outputColorSpace = THREE.LinearSRGBColorSpace; R.autoClear = false;
const S = new THREE.Scene(), kam = new THREE.PerspectiveCamera(62, 1, .06, 2600); kam.rotation.order = 'YXZ';
const gpu = (() => { try { const g = R.getContext(), e = g.getExtension('WEBGL_debug_renderer_info'); return String(g.getParameter(e ? e.UNMASKED_RENDERER_WEBGL : g.RENDERER)); } catch (e) { return ''; } })();
// Her cihazda akıcı olsun. Kademe (0 çok hafif … 3 tam) neyin yükleneceğini, basamak (q) o an ne kadarının çizileceğini belirler.
// Bilinmeyen cihaz önce küçük bir ekran kartı denemesinden geçer; emin olunamıyorsa hafif başlar.
function kartOlc() { // saniyede milyar işlem, yaklaşık
  try { const g = R.getContext(), px = new Uint8Array(4), h = new THREE.WebGLRenderTarget(512, 512, { depthBuffer: false }), sc = new THREE.Scene(), m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: { k: { value: 0 } }, vertexShader: 'varying vec2 u;void main(){u=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: 'varying vec2 u;uniform float k;void main(){vec4 v=vec4(u,u.yx*.7+k);for(int i=0;i<64;i++){v=fract(v*vec4(1.03,.97,1.01,.99)+v.yzwx*.37+.1);}gl_FragColor=v;}', depthTest: false, depthWrite: false })); m.frustumCulled = false; sc.add(m);
    const c = new THREE.Camera(), ciz1 = n => { const t = performance.now(); R.setRenderTarget(h); for (let i = 0; i < n; i++) { m.material.uniforms.k.value = i * .01; R.render(sc, c); } g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); return performance.now() - t; };
    ciz1(1); let G = 0, top = 0; for (let n = 1; n <= 64; n *= 2) { const t = ciz1(n); top += t; G = Math.max(G, n * .27 / Math.max(.05, t) * 1000); if (t > 14 || top > 160) break; } R.setRenderTarget(null); h.dispose(); m.material.dispose(); m.geometry.dispose(); return G; } catch (e) { return 0; } }
let kartG = -1; const seviye = (() => { const k = +sakla.al('bahce-hiz3', -1); if (k >= 0 && k < 4) return k; if (/swiftshader|llvmpipe|basic render|software/i.test(gpu)) return 0;
  kartG = kartOlc(); const by = navigator.deviceMemory || (dokun ? 4 : 8), cp = navigator.hardwareConcurrency || 4; let s = kartG >= 900 ? 3 : kartG >= 350 ? 2 : kartG >= 70 ? 1 : 0; if (dokun) s = Math.min(s, kartG >= 700 && by >= 4 && cp >= 6 ? 2 : 1); if (by <= 2 || cp <= 2) s = Math.min(s, by <= 1 ? 0 : 1); else if (by <= 4 && !dokun) s = Math.min(s, 2); return s; })();
const kalite = [.2, .38, .62, 1][seviye], YR0 = [[0, 1.3, 3.2], [0, 2.5, 5.2], [1.4, 3.6, 7], [2.2, 4.6, 8.6]][seviye], BT0 = [[0, 4.5e4, 7e4], [0, 1.6e5, 1.6e5], [1.2e5, 3e5, 2.6e5], [4.2e5, 6e5, 4.5e5]][seviye]; if (dokun) { YR0[0] = 0; BT0[0] = 0; } D.KIR.yr = YR0.slice(); D.KIR.bt = BT0.slice(); D.KIR.adim = seviye < 2 ? .3 : .2; D.golgeAra = [4, 3, 2, 2][seviye];
// --- oyuncu
const oy = { x: D.girX(D.BAS), z: D.BAS, yaw: D.KA, pitch: .10, vx: 0, vz: 0, y: 0, adim: 0, hedef: null }, BOY = 1.46; oy.y = D.yuk(oy.x, oy.z);
let odak = null, odakK = 0, kay = 0, kayH = 0; const tus = {}, cubuk = { x: 0, y: 0 };
const basla = () => { if (!document.body.classList.contains('yuruyor')) { girisAn = performance.now(); oy.pitch = .04; kenar.x = kenar.y = 0; kenar.hx = kenar.hy = false; } document.body.classList.add('yuruyor'); if (!$('defter').classList.contains('acik')) kilitle(); ipucu(); if (!sesIlk) { sesIlk = true; Ses.ac(true); sesYaz(); } };
addEventListener('keydown', e => { if (window.HIKAYE) return; if (/INPUT|SELECT/.test(e.target.tagName)) { if (e.key == 'Escape') e.target.blur(); return; } if (e.code == 'KeyN') vakitAc(vakit + 1); if (e.code == 'KeyJ') { const a = !$('defter').classList.contains('acik'); if (a) { birakKilit(); kapatKart(); panel('defter', true); } else { panel('defter', false); kilitle(); } return; } if (e.key == 'Escape') { panel('defter', false); kapatKart(); return; } if (/^Shift/.test(e.code)) tus[e.code] = 1; if (/^(Key[WASD]|Arrow)/.test(e.code)) { tus[e.code] = 1; if (e.code.startsWith('Arrow')) e.preventDefault(); basla(); if (odak) kapatKart(); oy.hedef = null; } });
addEventListener('keyup', e => tus[e.code] = 0); addEventListener('blur', () => { for (const k in tus) tus[k] = 0; });
const isin = new THREE.Raycaster(), fare = new THREE.Vector2(9, 9); const nokta = (e) => { fare.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); isin.setFromCamera(fare, kam); return isin.ray; };
let sur = null, uzer = null, uzerT = 0;
// bilgisayarda fare kilitlenir ve bakış doğrudan döner; kilit verilmeyen sayfada imleç hareketi ve ekran kenarı döndürür
let kilitDene = 0, kilitAn = 0, girisAn = 0; const adimSinir = v => cl(v, -90, 90); // tarayıcı kilit anında imlecin eski yerini tek büyük hareket gibi bildirebilir
let kilitli = false, kilitYok = dokun || !tv.requestPointerLock, kilitOldu = false, kenar = { x: 0, y: 0 }; const bakis = (dx, dy, k) => { if (odak) return; oy.yaw -= dx * k; oy.pitch = cl(oy.pitch - dy * k, -1.40, 1.25); };
const kilitle = () => { if (kilitYok || kilitli) return; try { const p = tv.requestPointerLock(); if (p && p.catch) p.catch(kilitHata); } catch (e) { kilitHata(); } }, kilitHata = () => { if (!kilitOldu && ++kilitDene > 1) { kilitYok = true; kenar.hx = kenar.hy = false; kenar.x = kenar.y = 0; document.body.classList.add('serbest'); ipucu(); } }, birakKilit = () => { if (kilitli) document.exitPointerLock(); };
const ipucu = () => { $('ipucu').textContent = kilitli ? L().ipKilit : kilitYok ? '' : L().ipDevam; $('ipucu').hidden = dokun || kilitYok || !document.body.classList.contains('yuruyor'); };
document.addEventListener('pointerlockerror', kilitHata); document.addEventListener('pointerlockchange', () => { kilitli = document.pointerLockElement == tv; if (kilitli) { kilitAn = performance.now(); kilitYok = false; document.body.classList.remove('serbest'); kilitOldu = true; panel('defter', false); sur = null; } else { $('et').hidden = true; for (const k in tus) tus[k] = 0; } document.body.classList.toggle('kilitli', kilitli); ipucu(); });
document.addEventListener('mousemove', e => { if (kilitli && performance.now() - kilitAn > 220 && Math.hypot(e.movementX, e.movementY) < 260) bakis(adimSinir(e.movementX), adimSinir(e.movementY), .0021); });
document.addEventListener('mouseleave', () => { kenar.x = kenar.y = 0; });
const kenarBak = dt => { if (!kilitYok || dokun || !document.body.classList.contains('yuruyor')) return; oy.yaw -= kenar.x * dt * 1.9; oy.pitch = cl(oy.pitch - kenar.y * dt * 1.1, -1.40, 1.25); };
tv.addEventListener('pointerdown', e => { if (kilitli) { tikla(null); return; } if (e.pointerType == 'mouse' && kilitYok && !dokun && tv.requestPointerLock && ++kilitDene < 9) { try { const p = tv.requestPointerLock(); if (p && p.catch) p.catch(() => {}); } catch (x) {} } if (e.pointerType == 'mouse' && !kilitYok) { basla(); if (odak) kapatKart(); return; }
  tv.setPointerCapture(e.pointerId); if (!sur) sur = { id: e.pointerId, x: e.clientX, y: e.clientY, d: 0, t: performance.now() }; });
tv.addEventListener('pointermove', e => { if (kilitli) return; if (e.pointerType == 'mouse' && kilitYok) { const x = e.clientX / innerWidth * 2 - 1, y = e.clientY / innerHeight * 2 - 1, q = v => Math.sign(v) * sm(.80, 1, Math.abs(v)); if (Math.abs(x) < .7) kenar.hx = true; if (Math.abs(y) < .7) kenar.hy = true; // kenar, imleç girişten sonra bir kez ortaya gelince çalışır
 if (document.body.classList.contains('yuruyor') && performance.now() - girisAn > 250) { if (Math.hypot(e.movementX, e.movementY) < 260) bakis(adimSinir(e.movementX), adimSinir(e.movementY), .0026); kenar.x = kenar.hx ? q(x) : 0; kenar.y = kenar.hy ? q(y) * .6 : 0; } fare.set(x, -y); uzerT = 1; uzerXY(e.clientX, e.clientY); if (sur) sur.d += .2 * (Math.abs(e.movementX) + Math.abs(e.movementY)); return; } if (sur && sur.id == e.pointerId) { const dx = e.clientX - sur.x, dy = e.clientY - sur.y; sur.x = e.clientX; sur.y = e.clientY; sur.d += Math.abs(dx) + Math.abs(dy); if (sur.d > 6 && !odak) { const k = (dokun ? .0052 : .0036); oy.yaw += dx * k; oy.pitch = cl(oy.pitch + dy * k, -1.35, 1.1); } } else if (e.pointerType == 'mouse') { fare.set(e.clientX / innerWidth * 2 - 1, 1 - e.clientY / innerHeight * 2); uzerT = 1; uzerXY(e.clientX, e.clientY); } });
const birak = e => { if (!sur || sur.id != e.pointerId) return; const s = sur; sur = null; if (s.d < 9 && e.type == 'pointerup') tikla(e); }; tv.addEventListener('pointerup', birak); tv.addEventListener('pointercancel', birak);
tv.addEventListener('pointerleave', () => { if (kilitli) return; kenar.x = kenar.y = 0; uzer = null; $('et').hidden = true; });
function uzerXY(x, y) { $('et').style.transform = `translate(${cl(x, 80, innerWidth - 80)}px,${y}px)`; }
function tikla(e) {
  basla(); panel('defter', false); if (!e) { fare.set(0, 0); isin.setFromCamera(fare, kam); } const r = e ? nokta(e) : isin.ray; if (odak && !e) { kapatKart(); return; } const b = D.bul(r, 15);
  if (b) { yanas(b); return; } if (odak) { kapatKart(); return; }
  if (dokun && r.direction.y < -.03) { let t = 0; for (; t < 30; t += .15) { const p = r.at(t, new V3()); if (p.y < D.yuk(p.x, p.z)) { oy.hedef = { x: p.x, z: p.z, t: 0 }; break; } } }
}
function ac(b) {
  secili = b.id; odak = b; oy.hedef = null; $('et').hidden = true; kartYaz(b.id); document.body.classList.add('yuruyor'); b.kartli = false; b.t = 0; b.m = b.p.clone();
  const dx = kam.position.x - b.m.x, dz = kam.position.z - b.m.z, d = Math.hypot(dx, dz) || 1; b.yn = new V3(dx / d, 0, dz / d); D.dalKaldir();
  if (Bicim.DALT[b.id]) { // ağaç, ormangülü: gerçek bir dal ziyaretçiye uzanır
    const p = b.m.clone().addScaledVector(b.yn, b.agac ? b.r * 1.02 : .30); p.y -= b.agac ? b.r * .30 + .1 : .20; const e = b.agac ? 1.7 : 1.15; b.o = p.clone(); b.tt = D.dalKoy(b.id, p, Math.atan2(b.yn.x, b.yn.z), e); b.al = 0;
  } else if (b.al) { // sapların içinden bakılana en yakını
    let en = 1e9; b.al().forEach((q, i) => { if (!q) return; const c = isin.ray.distanceToPoint(q[0]) + .35 * q[0].distanceTo(kam.position); if (c < en) { en = c; b.sap = i; } });
  } else b.tt = [b.m.clone(), new V3(b.m.x, b.m.y - b.h * .20, b.m.z)];
  U.uHot.value.copy(b.o); duzen(b);
}
function duzen(b) { // kamera, çiçek ve tutuş noktası
  if (b.al) b.tt = b.al()[b.sap ?? 0] || [b.m.clone(), new V3(b.m.x, b.m.y - Math.min(.08, b.h * .35), b.m.z)];
  const [c, t] = b.tt, yer = D.yuk(t.x, t.z), y = b.yn.clone(); if (b.al) { y.x += (c.x - b.o.x) * (b.cali ? 3 : 2.2); y.z += (c.z - b.o.z) * (b.cali ? 3 : 2.2); y.normalize(); }
  b.el = t.clone(); b.sy = c.clone().sub(t).normalize(); b.p = c.clone().lerp(t, .24); { const g = c.distanceTo(t); if (g < .05 && !b.sark) b.el.addScaledVector(b.sy, g - .05); }
  const al = !b.agac && !b.sark ? 1 - sm(.12, .75, c.y - yer) : 0, u = Math.max(c.distanceTo(t) * 1.9 + .16, Bicim.DALT[b.id] ? .52 : b.cali ? .58 : b.sark ? .62 : cl(b.r * 2.2 + .24, .36, .80)); b.kx = b.p.x + y.x * u; b.kz = b.p.z + y.z * u; b.ky = Math.max(b.p.y + u * (b.agac || b.sark ? .10 : .26 + .5 * al), yer + .22);
}
// gece ateşböcekleri: ziyaretçinin yakınındaki, henüz bulunmamış birkaç türün üstünde durur; bulununca kalkıp başka bir çiçeğe süzülür
const ATES = { grup: 5, her: 7, gez: 16, hdf: [], sn: 0 };
function atesKur() {
  const n = ATES.n = ATES.grup * (ATES.her + 1) + ATES.gez, g = new THREE.BufferGeometry(), k = new Float32Array(n * 2); ATES.p = new Float32Array(n * 3); ATES.v = new Float32Array(n * 3);
  ATES.b = Array.from({ length: n }, (_, i) => { const s = Math.floor(i / (ATES.her + 1)), gr = s < ATES.grup ? s : -1, isik = gr >= 0 && i % (ATES.her + 1) == ATES.her; k[i * 2] = Math.random(); k[i * 2 + 1] = isik ? 1 : 0; return { gr, isik, ust: Math.random(), a: Math.random() * 6.28, h: .5 + Math.random() * .7, r: Math.random(), y: Math.random(), hx: 0, hy: 0, hz: 0, t: 0 }; });
  g.setAttribute('position', new THREE.BufferAttribute(ATES.p, 3)); g.setAttribute('k', new THREE.BufferAttribute(k, 2));
  const px = ATES.px = { value: 400 }, m = new THREE.ShaderMaterial({ uniforms: { uT: U.uT, uN: U.uN, px }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute vec2 k;uniform float uT,uN,px;varying float vA,vI,vS;void main(){vec4 v=viewMatrix*vec4(position,1.);float d=max(-v.z,.3);float n=.5+.5*sin(uT*(.9+k.x*.7)+k.x*40.);n=n*n*(3.-2.*n);vI=k.y;vA=uN*uN*(k.y>.5?(.40+.10*sin(uT*.8+k.x*30.)):.35+1.0*n)*smoothstep(26.,17.,d)*smoothstep(.35,1.1,d);float s=px*(k.y>.5?1.5:.30)/d;vS=clamp(s/9.,0.,1.);gl_PointSize=min(max(s,9.),k.y>.5?300.:120.);gl_Position=projectionMatrix*v;vec4 q=projectionMatrix*vec4(v.xy,min(v.z+min(d*.45,2.2),-.3),1.);gl_Position.z=q.z/q.w*gl_Position.w;}`,
    fragmentShader: `varying float vA,vI,vS;void main(){float r=length(gl_PointCoord-.5)*2.;if(r>1.||vA<.004)discard;float h=pow(1.-r,2.2);vec3 c=vI>.5?vec3(.62,.82,.22)*h:vec3(.72,1.,.16)*h*.85+vec3(1.,1.,.55)*smoothstep(mix(.55,.24,vS),mix(.2,.08,vS),r)*1.4;gl_FragColor=vec4(c*vA,1.);}` });
  ATES.m = new THREE.Points(g, m); ATES.m.frustumCulled = false; ATES.m.renderOrder = 6; S.add(ATES.m);
  ATES.aday = [...D.BIT.map(b => ({ id: b.id, x: b.x, z: b.z, y: D.yuk(b.x, b.z) + b.h })), ...D.bitkiler.filter(b => b.y + b.h - D.yuk(b.x, b.z) < 3.6).map(b => ({ id: b.id, x: b.x, z: b.z, y: b.y + b.h * (b.sark ? .5 : .8) }))];
}
function atesSec(i) { // her grup ayrı bir türe; birbirinden uzak ve daha çok bakılan yönde
  const bx = -Math.sin(oy.yaw), bz = -Math.cos(oy.yaw); let en = 1e9, s = null; const o = ATES.hdf.filter((h, j) => h && j != i);
  for (const c of ATES.aday) { const dx = c.x - oy.x, dz = c.z - oy.z, d = dx * dx + dz * dz; if (d < 5 || d > 169 || gorulen.has(c.id)) continue; if (o.some(h => h.id == c.id || (h.x - c.x) ** 2 + (h.z - c.z) ** 2 < 7)) continue; const q = Math.sqrt(d), p = Math.abs(q - 5.5) * .6 - 2.4 * (dx * bx + dz * bz) / q + Math.random() * 3 - Math.min(.9, c.y - D.yuk(c.x, c.z)); if (p < en) { en = p; s = c; } }
  if (s && s.ac == null) { let u = s.y; for (const c of ATES.aday) if ((c.x - s.x) ** 2 + (c.z - s.z) ** 2 < .8 && c.y > u) u = c.y; s.ac = cl(u - s.y, 0, .7) + .15; } // komşuların üstüne de çıkarlar ki görünsünler
  ATES.hdf[i] = s;
}
function atesAdim(dt) {
  const g = U.uN.value; if (g < .02) { if (ATES.m) ATES.m.visible = false; return; } if (!ATES.m) atesKur(); const yeni = !ATES.m.visible || !ATES.acik; ATES.m.visible = ATES.acik = true;
  if (yeni) ATES.hdf = []; if (yeni) for (let i = 0; i < ATES.grup; i++) atesSec(i);
  ATES.sn -= dt; if (ATES.sn <= 0) { ATES.sn = .35; let bir = 0; for (let i = 0; i < ATES.grup && !bir; i++) { const h = ATES.hdf[i]; if (!h || gorulen.has(h.id) || Math.hypot(h.x - oy.x, h.z - oy.z) > 16) { atesSec(i); if (h || ATES.hdf[i]) bir = 1; } } }
  ATES.px.value = R.getDrawingBufferSize(ATES.b2 || (ATES.b2 = new THREE.Vector2())).y * kam.projectionMatrix.elements[5] * .5; const P = ATES.p, W = ATES.v;
  for (let i = 0; i < ATES.n; i++) { const b = ATES.b[i], j = i * 3, h = b.gr >= 0 ? ATES.hdf[b.gr] : null; let x, y, z, hz = 1.5;
    if (h) { const a = b.a + T * b.h * (b.r > .5 ? .55 : -.55), r = b.isik ? 0 : .10 + .24 * b.r; x = h.x + Math.cos(a) * r; z = h.z + Math.sin(a) * r; y = h.y + (b.isik ? .06 : (.06 + b.y * (.30 + h.ac)) + .06 * Math.sin(T * b.h * 1.3 + b.a * 3)); const u = Math.hypot(x - P[j], z - P[j + 2]); if (u > .8) y += Math.min(1.1, u * .3); }
    else { if ((b.t -= dt) < 0 || Math.hypot(b.hx - oy.x, b.hz - oy.z) > 13) { b.t = 4 + Math.random() * 6; const a = oy.yaw + Math.PI + (Math.random() - .5) * 4.4, r = 2.5 + Math.random() * 9; b.hx = oy.x + Math.sin(a) * r; b.hz = oy.z + Math.cos(a) * r; b.hy = D.yuk(b.hx, b.hz) + .7 + Math.random() * 1.3; } x = b.hx + Math.sin(T * b.h + b.a) * .6; y = b.hy + Math.sin(T * b.h * .8 + b.a * 2) * .2; z = b.hz + Math.cos(T * b.h * .9 + b.a) * .6; hz = .55; }
    if (yeni || Math.hypot(P[j] - oy.x, P[j + 2] - oy.z) > 24) { P[j] = x; P[j + 1] = y; P[j + 2] = z; W[j] = W[j + 1] = W[j + 2] = 0; continue; }
    let dx = x - P[j], dy = y - P[j + 1], dz = z - P[j + 2]; const d = Math.hypot(dx, dy, dz) || 1, v = Math.min(hz * (.7 + .5 * b.r), d * 1.6) / d, k = 1 - Math.exp(-dt * 2.2); W[j] += (dx * v - W[j]) * k; W[j + 1] += (dy * v - W[j + 1]) * k; W[j + 2] += (dz * v - W[j + 2]) * k; P[j] += W[j] * dt; P[j + 1] += W[j + 1] * dt; P[j + 2] += W[j + 2] * dt; }
  ATES.m.geometry.attributes.position.needsUpdate = true;
}
function bulundu(id) { // elin dokunduğu çiçek deftere geçer
  const y = !gorulen.has(id); $('k-yeni').hidden = !y; if (!y) return; gorulen.add(id); sakla.koy('bahce-gorulen', [...gorulen].join(',')); $('k-yeni').textContent = L().yeniBulundu.replace('%a', gorulen.size).replace('%b', TURLER.length); defterYaz();
}
function kapatKart() { if (odak) { const o = odak; oy.pitch = cl(kam.rotation.x, -1, .8); oy.yaw = kam.rotation.y; } odak = null; secili = null; U.uHot.value.set(1e4, 0, 0); panel('kart', false); }
window.kapatKart = kapatKart;
let perde = null;
window.git = id => { // defterden bir çiçeğin yanına
  document.body.classList.add('yuruyor'); if (dokun || innerWidth < 900) panel('defter', false); ipucu(); kapatKart(); if (innerWidth < 900) panel('defter', false); const T = D.tarhlar.filter(t => t.id == id && (t.m || t.agac || t.bitki)), t = T[0]; if (!t) return; $('perde').classList.add('acik');
  clearTimeout(perde); perde = setTimeout(() => {
    let en = null; const R0 = t.agac ? 6 : t.ust ? 3.4 : t.r + 1.15; for (let i = 0; i < 48; i++) { const a = i / 48 * 6.2832, x = t.x + Math.sin(a) * R0, z = t.z + Math.cos(a) * R0, c = Math.min(3, D.patika(x, z)) * 6 + (D.tarhlar.some(o => o != t && Math.hypot(o.x - x, o.z - z) < o.r + .3) ? 4 : 0) + (Math.sin(a) * U.uSun.value.x + Math.cos(a) * U.uSun.value.z) * -1.1; if (!en || c < en.c) en = { x, z, c }; }
    oy.x = en.x; oy.z = en.z; oy.vx = oy.vz = 0; oy.hedef = null; oy.y = zemin(oy.x, oy.z); oy.yaw = Math.atan2(oy.x - t.x, oy.z - t.z); oy.pitch = t.agac ? .28 : t.ust ? .02 : -Math.atan2(BOY - (t.bitki ? t.bitki[0].h * .8 : 1), t.r + 1.15); $('perde').classList.remove('acik');
  }, 420);
};
// dokunmatik yürüme halkası
{ const h = $('halka'), k = $('topuz'); let id = null; const m = e => { const b = h.getBoundingClientRect(); let x = (e.clientX - b.left - b.width / 2) / (b.width / 2), y = (e.clientY - b.top - b.height / 2) / (b.height / 2); const d = Math.hypot(x, y); if (d > 1) { x /= d; y /= d; } cubuk.x = x; cubuk.y = y; k.style.transform = `translate(${x * 34}px,${y * 34}px)`; }; h.addEventListener('pointerdown', e => { id = e.pointerId; h.setPointerCapture(id); basla(); if (odak) kapatKart(); oy.hedef = null; m(e); }); h.addEventListener('pointermove', e => { if (e.pointerId == id) m(e); }); for (const q of ['pointerup', 'pointercancel']) h.addEventListener(q, () => { id = null; cubuk.x = cubuk.y = 0; k.style.transform = ''; }); }
const zemin = D.yuk;

// --- rüzgâr: çoğu zaman durgun, arada bir geçen esinti
const ruz = { kuv: 0, sk: 45, g: .3, sac: 0, son: 4, bas: -99, sure: 5, guc: 1 };
function ruzgar(t) {
  if (t > ruz.son) { ruz.bas = t; ruz.kuv = t > ruz.sk ? 1 : 0; if (ruz.kuv) ruz.sk = t + 100 + Math.random() * 80; ruz.sure = 6 + Math.random() * 4; ruz.guc = .7 + Math.random() * .35; ruz.son = t + ruz.sure + 22 + Math.random() * 26; } // esinti arada bir gelir, aralarda çiçekler neredeyse durur
  const k = (t - ruz.bas) / ruz.sure, e = k > 0 && k < 1 ? sm(0, .4, k) * (1 - sm(.5, 1, k)) * ruz.guc : 0; ruz.g = .05 + .025 * Math.sin(t * .31) + e * (ruz.kuv ? .75 : .34); ruz.e = e; U.uG.value = ruz.g; const a = .52 + .35 * Math.sin(t * .045); U.uWd.value.set(Math.cos(a), Math.sin(a));
}
// --- kıyafet: etek, kol ve ayakkabı bir takımdır; her girişte bir öncekinden farklı bir takım gelir
const KIYAFET = [ // ana renk, fırfır, ayakkabı, fiyonk, desen (0 düz, 1 minik çiçek, 2 puan)
  { ad: 'mavi', c: ['#8fc4e8', '#fffaf0', '#f6ead2', '#5d92cc'], d: 0 }, { ad: 'adacayi', c: ['#9fc09a', '#fbf4e0', '#a06a48', '#e2bd4e'], d: 1 }, { ad: 'pembe', c: ['#f5b4c0', '#fff4f0', '#fbeef0', '#dd6c88'], d: 2 },
  { ad: 'beyaz', c: ['#f7f4ec', '#dcebf8', '#7ea5d2', '#4a7ab8'], d: 1 }, { ad: 'leylak', c: ['#c6b4e6', '#fcf8ff', '#efe6fa', '#8a6cc4'], d: 2 }, { ad: 'papatya', c: ['#f7df98', '#fffdf4', '#c98a56', '#ffffff'], d: 1 }];
const onceki = +sakla.al('bahce-kiyafet', -1); let kyf = Math.floor(Math.random() * KIYAFET.length); if (kyf == onceki) kyf = (kyf + 1 + Math.floor(Math.random() * (KIYAFET.length - 1))) % KIYAFET.length; sakla.koy('bahce-kiyafet', kyf);
const uKy = { uK1: { value: new THREE.Color() }, uK2: { value: new THREE.Color() }, uK3: { value: new THREE.Color() }, uK4: { value: new THREE.Color() }, uKd: { value: 0 } }, giy = k => { const o = KIYAFET[k]; o.c.forEach((c, i) => uKy['uK' + (i + 1)].value.set(c)); uKy.uKd.value = o.d; }; giy(kyf);
const govde = new THREE.Group(); S.add(govde); const uEs = { value: 0 }, uYon = { value: new THREE.Vector2(0, -1) }, uDiz = { value: new THREE.Vector2() }, uEg = { value: 0 };
{ const na = dokun ? 150 : 280, nv = dokun ? 28 : 46, p = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= na; i++) { p.push(i / na, j / nv, 0); if (j < nv && i < na) { const a = j * (na + 1) + i; ix.push(a, a + 1, a + na + 1, a + 1, a + na + 2, a + na + 1); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix);
  const m = new THREE.Mesh(g, D.mat(`uniform float uEs,uEg;uniform vec2 uYon,uDiz;varying vec3 vN,vW;varying vec2 vU;varying float vF;
    float kat(float a){float s=a*9.+1.3*sin(a*2.+.7)+.5*sin(a*5.);return pow(.5+.5*sin(s),1.7)*.72+.28*(.5+.5*sin(a*23.+2.*sin(a*4.)));}
    vec3 nok(vec2 q){float a=q.x*6.28318,v=q.y;vec2 d=vec2(sin(a),cos(a));float r=v<.05?.105*sqrt(v/.05):.105+.30*pow((v-.05)/.95,.72);float f=kat(a+.10*sin(v*3.+a*2.));float al=dot(d,uYon);float o=uEs*v*v;
      float kiv=(f-.45)*(.012+.085*v)*(1.-.35*uEs);float fr=smoothstep(.875,.90,v);kiv+=fr*(.012+sin(a*58.+3.*sin(a*7.))*.011*(.4+(v-.875)*8.));
      vec3 p=vec3(d.x*(r*1.12+kiv),-.44-.735*v,d.y*(r*.94+kiv)-.05-uEg*.24);p.xz+=uYon*o*(.44+.34*max(al,0.));p.y+=o*(.14+.50*smoothstep(-.2,1.,al));
      float w=sin(a*3.-uT*4.6+v*5.)*.05+sin(a*7.+uT*6.3-v*7.)*.022+sin(a*13.-uT*8.+v*9.)*.010*fr;p.y+=w*v*(.10+1.25*uEs);p.xz+=d*w*v*(.35+.9*uEs);float dz=mix(uDiz.x,uDiz.y,smoothstep(-.45,.45,d.x));p.z+=dz*v*(.35+.65*smoothstep(-.3,.7,d.y));p.y+=max(dz,0.)*.22*v;return p;}
    void main(){vec2 q=position.xy;vec3 p=nok(q),a=nok(q+vec2(.0025,0.)),b=nok(q+vec2(0.,.012));vN=mat3(modelMatrix)*normalize(cross(b-p,a-p)+vec3(0.,1e-6,0.));vU=q;vF=kat(q.x*6.28318+.10*sin(q.y*3.+q.x*12.566));vec4 w=modelMatrix*vec4(p,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
   `uniform vec3 uK1,uK2,uK3,uK4;uniform float uKd;varying vec3 vN,vW;varying vec2 vU;varying float vF;void main(){vec3 n=normalize(vN);bool ic=!gl_FrontFacing;if(dot(n,uCam-vW)<0.)n=-n;float v=vU.y,A=vU.x;float fr=step(.885,v);
     float ucu=.968+.020*sqrt(abs(sin(A*3.14159*74.)));if(v>ucu)discard;
     vec2 k=vec2(A*190.,v*62.);float kd=1.-smoothstep(.25,.7,max(fwidth(k.x),fwidth(k.y))*2.2);float ip=(.5+.5*sin(k.x*12.566))*(.5+.5*sin(k.y*12.566));vec3 c=mix(uK1,uK2,fr);
     if(uKd>.5&&fr<.5){vec2 g=vec2(A*30.+.5*step(1.,mod(v*14.,2.)),v*14.);vec2 f=fract(g)-.5;f.x*=.95;float a=atan(f.y,f.x),L=length(f);if(uKd<1.5){float cc=smoothstep(.02,-.02,L-.15-.05*cos(a*5.));c=mix(c,mix(vec3(1.),uK4,.72),cc*.9);c=mix(c,vec3(.98,.82,.36),smoothstep(.065,.045,L));vec2 y=f-vec2(.15,-.17);c=mix(c,vec3(.42,.60,.40),smoothstep(.02,.0,abs(y.x-y.y*.6)-.035)*step(length(y),.11)*.8);}else c=mix(c,vec3(1.,.985,.96),smoothstep(.13,.10,L)*.9);}
     c*=1.-.10*kd*ip;c*=.93+.14*texture2D(uBo,vec2(A*3.,v*.7)).g;
     float bz=vn(vec2(A*260.,3.))*smoothstep(.13,.0,v)+vn(vec2(A*420.,7.))*smoothstep(.10,.0,v-.885)*fr;c*=1.-.17*smoothstep(.45,.8,bz);if(v<.075)c=v>.05?uK4*.97:uK1*(.94+.05*sin(A*160.));
     float cz=fwidth(v)*1.2+.0012;c=mix(c,c*.55,smoothstep(cz,0.,abs(v-.885))*.8);c=mix(c,c*.72,smoothstep(cz,0.,abs(v-.868))*step(.5,fract(A*230.))*.7);c=mix(c,uK4,smoothstep(.003+cz,.002,abs(v-.955))*.55);
     float d=dot(n,uSun),go=golge(vec3(uCam.x,uCam.y-.6,uCam.z)+uSun*1.1)*.8;float lit=(.55*smoothstep(-.30,.45,d)+.45*smoothstep(.25,.55,d))*(1.-go);float cuk=mix(.52,1.,smoothstep(.05,.55,vF));vec3 gl=c*mix(vec3(.62,.70,.94),vec3(1.),cuk);
     c=light(gl,.22+.78*lit*mix(.75,1.,cuk),cloudSh(uCam.xz)*.6);if(ic)c*=vec3(.80,.82,.92);float ar=max(0.,-d);c+=gl*vec3(.42,.34,.20)*(ar+(ic?.35*max(0.,d):0.))*(1.-go)*(1.-uN);c+=vec3(1.,.96,.86)*.10*pow(1.-abs(dot(n,normalize(uCam-vW))),3.)*(1.-go)*(1.-uN);gl_FragColor=vec4(c,1.);}`, { u: { uEs, uYon, uDiz, uEg, ...uKy } })); m.frustumCulled = false; govde.add(m);
  // bağcıklı bebe ayakkabısı: kalıp, taban, bant, fiyonk, dantelli çorap
  const { Geo, V, Yon, yaprakKat } = Bicim, ayak = s => { const G = new Geo(0), pr = (z) => { const t = (z + .105) / .235, w = .030 + .012 * Math.sin(t * 3.0 + .25) + .006 * t - .030 * Math.pow(Math.max(0, t - .80) / .2, 3), h = .062 - .034 * Math.pow(Math.min(1, Math.max(0, (t - .25) / .7)), .8); return [Math.max(.002, w * Math.sqrt(Math.max(0, 1 - Math.pow(Math.max(0, .10 - t) / .10, 2) * .55))), Math.max(.004, h * Math.sqrt(Math.max(.05, 1 - Math.pow(Math.max(0, t - .88) / .125, 2)))), t]; };
    const yz = (y0, f, r) => G.grid(26, 26, (u, v) => { const z = -.105 + .235 * v, [w, h] = pr(z), a = (u * 2 - 1) * 1.5708, q = Math.max(0, Math.cos(a)); return [V(Math.sin(a) * w + s * .007 * Math.sin(v * 3), y0 + f * h * Math.pow(q, .62), z), r, 0]; });
    yz(-.030, 1, [1, 0, 0]); G.grid(40, 2, (u, v) => { const a = u * 6.2832, z = .0125 + .1215 * Math.cos(a), [w] = pr(Math.min(.127, Math.max(-.103, z))); return [V(Math.sign(Math.sin(a)) * (w + .003) * Math.min(1, Math.abs(Math.sin(a)) * 2.4) + s * .007 * Math.sin((z + .105) / .235 * 3), -.044 + .016 * v, z), [0, 0, 1], 0]; });
    G.grid(28, 8, (u, v) => { const a = u * 6.2832, y = .006 + v * .098, r = .033 - .003 * Math.sin(v * 3.14) + (v > .72 ? .008 + .003 * Math.sin(a * 13) : 0); return [V(Math.sin(a) * r, y, Math.cos(a) * r * 1.08 - .052), [0, 1, 0], 0]; });
    G.grid(18, 2, (u, v) => { const z = -.004 + v * .015, [w, h] = pr(z), a = (u * 2 - 1) * 1.62; return [V(Math.sin(a) * (w + .003), -.028 + (h + .013) * Math.pow(Math.max(0, Math.cos(a)), .55), z - .012 * Math.cos(a)), [1, 0, 0], 0]; });
    const fm = V(0, .044, .012); for (const q of [-1, 1]) { yaprakKat(G, Yon(fm, V(q * .5, .8, .25), 1, 0), { az: [q * 90], l: .036, w: .013, e: 18, k: -22, r: .002, s: 'yuvarlak', c: '#ff00ff', yes: 1, cup: .7 }); yaprakKat(G, Yon(fm, V(q * .3, .7, .6), 1, 0), { az: [q * 32], l: .034, w: .007, e: 0, k: -46, r: .002, s: 'serit', c: '#ff00ff', yes: 1 }); } Bicim.gobek(G, new THREE.Matrix4().makeTranslation(0, .040, .013), { r: .0075, h: .008, c: '#ff00ff', kure: 1 }); return G.bitir(); };
  const bacak = () => { const G = new Geo(0); G.grid(24, 22, (u, v) => { const a = u * 6.2832, r = .0270 + .0185 * Math.pow(Math.sin(Math.PI * Math.pow(v, .78) * .97 + .03), 1.4) + .010 * v * v, k = .012 * Math.sin(Math.PI * Math.pow(v, .8)); return [V(Math.sin(a) * r * .96, v, Math.cos(a) * r - k), [0, .5, .5], 0]; }); G.grid(24, 3, (u, v) => { const a = u * 6.2832, r = .038 + .003 * Math.sin(a * 13); return [V(Math.sin(a) * r, -.03 + v * .05, Math.cos(a) * r), [0, 1, 0], 0]; }); return G.bitir(); };
  const ay = [-1, 1].map(s => { const q = new THREE.Mesh(ayak(s), D.mat(`attribute vec3 color;varying vec3 vN,vP,vC,vW;void main(){vP=position;vC=color;vN=mat3(modelMatrix)*normal;vec4 w=modelMatrix*vec4(position,1.);vW=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`, `uniform vec3 uK1,uK2,uK3,uK4;varying vec3 vN,vP,vC,vW;void main(){if(vW.y>uCam.y-1.09)discard;vec3 n=normalize(vN),v=normalize(uCam-vW);if(dot(n,v)<0.)n=-n;bool fy=vC.r>.5&&vC.b>.5;bool ay=vC.r>.5&&!fy;vec3 c=fy?uK4:ay?uK3:vC.b>.9?uK3*vec3(.52,.40,.32):vC.b>.3?vec3(.98,.82,.75):mix(vec3(1.),uK2,.4);
     if(ay){float e=length((vP.xz-vec2(0.,-.045))/vec2(.030,.052));if(vP.y>.006&&e<1.&&vP.z<.0)c=vec3(.99,.97,.93);c*=1.-.25*smoothstep(.10,.0,abs(e-1.05))*step(.004,vP.y);}if(vC.g>.9)c*=.92+.08*sin(vP.y*900.);
     float d=dot(n,uSun);c=light(c*(.80+.12*texture2D(uBo,vP.xz*6.).g),.40+.60*smoothstep(-.05,.18,d),0.);if(ay||fy)c+=vec3(1.,.97,.9)*pow(max(dot(n,normalize(uSun+v)),0.),fy?14.:46.)*(fy?.18:.42)*(1.-uN);gl_FragColor=vec4(c,1.);}`, { u: uKy })); q.userData.s = s; q.frustumCulled = false; S.add(q); const l = q.userData.b = new THREE.Mesh(bacak(), q.material); l.frustumCulled = false; S.add(l); return q; }); govde.userData.ay = ay; }
// --- el
const el = El.kur(S, uKy), elD = { k: 0, h: new V3() };
// --- saç: şakaklardan ve alından inen sekiz tutam. Her tutamın omurgası gerçek bir zincir gibi salınır (uçlar geriden gelir),
// üzerinde yüzden çok ince tel vardır. Rüzgâr yokken görüşün dışında aşağı sarkar.
const Sc = new THREE.Scene(), kS = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), uSc = { value: new THREE.Vector4(0, 1, 1.6, 0) };
const SG = 8, SN = 12, SAC = Array.from({ length: SG }, (_, i) => { const yan = i < 4 ? -1 : 1, al = false; return { yan, al, q: i % 4 * .75, boy: [1.75, 1.45, 1.6, 1.25][i % 4], f: i * 2.4, p: [], e: [] }; }), uGu = { value: Array.from({ length: SG * SN }, () => new THREE.Vector2(9, 9)) };
let sacVar = false, sacT = 0;
const sacKok = (g, A) => g.al ? [g.yan * A * .62, 1.12] : [g.yan * (A + .16 + .04 * g.q), 1.22 - .27 * g.q];
function sacAdim(dt, e, sag, ile) { // e: esinti gücü, sag: rüzgârın ekrandaki yönü, ile: arkadan esme payı
  const A = uSc.value.z; sacT += dt; sacVar = false; const n = Math.max(1, Math.round(dt * 90)), h = Math.min(1 / 45, dt / n);
  SAC.forEach((g, gi) => {
    const [kx, ky] = sacKok(g, A), L = g.boy / (SN - 1); if (!g.p.length || g.A != A) { g.A = A; for (let i = 0; i < SN; i++) { g.p[i] = [kx, ky + (g.al ? .5 - i * L * .2 : -i * L)]; g.e[i] = g.p[i].slice(); } }
    for (let s = 0; s < n; s++) { const t = sacT + s * h;
      for (let i = 1; i < SN; i++) { const p = g.p[i], o = g.e[i], k = i / (SN - 1), vx = (p[0] - o[0]) / h, vy = (p[1] - o[1]) / h, dl = Math.sin(t * 2.3 + g.f - k * 3.6) * .5 + Math.sin(t * 4.1 + g.f * 1.7 - k * 6) * .28, ic = -g.yan * Math.max(0, ile) * .55;
        const wx = e * ((sag * 1.75 + ic) * (.72 + .30 * Math.sin(t * 1.1 + g.f)) + dl * .42), wy = e * (.42 + dl * .85), c = 3.1 * (.55 + .45 * k), ax = c * (wx - vx), ay = c * (wy - vy) - (g.al && e < .05 ? -2.2 : 3.4);
        const nx = p[0] + vx * h + ax * h * h, ny = p[1] + vy * h + ay * h * h; o[0] = p[0]; o[1] = p[1]; p[0] = nx; p[1] = ny; }
      for (let q = 0; q < 5; q++) { g.p[0][0] = kx; g.p[0][1] = ky; for (let i = 1; i < SN; i++) { const a = g.p[i - 1], b = g.p[i], dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1e-5, f = (d - L) / d, w = i == 1 ? 0 : .5; a[0] += dx * f * w; a[1] += dy * f * w; b[0] -= dx * f * (1 - w); b[1] -= dy * f * (1 - w); if (i > 1) { const z = g.p[i - 2], mx = (z[0] + b[0]) / 2 - a[0], my = (z[1] + b[1]) / 2 - a[1]; a[0] += mx * .06; a[1] += my * .06; } } } }
    for (let i = 0; i < SN; i++) { const p = g.p[i]; uGu.value[gi * SN + i].set(p[0], p[1]); if (Math.abs(p[0]) < A + .10 && Math.abs(p[1]) < 1.06) sacVar = true; }
  });
}
{ const tel = dokun ? 46 : 120, bant = dokun ? 5 : 9, n = SG * (tel + bant), K = dokun ? 26 : 40, p = [], ix = []; for (let j = 0; j <= K; j++) { p.push(-1, j / K, 0, 1, j / K, 0); if (j < K) { const a = j * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } }
  const g = new THREE.InstancedBufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); const o = [], r2 = [], r = Math.random; for (let k = 0; k < bant + tel; k++) for (let i = 0; i < SG; i++) { const b = k < bant; o.push(i, b ? (k + .5) / bant * 1.7 - .85 : (r() + r() + r()) / 1.5 - 1, r(), r()); r2.push(b ? 1 : 0, r()); }
  g.setAttribute('of', new THREE.InstancedBufferAttribute(new Float32Array(o), 4)); g.setAttribute('og', new THREE.InstancedBufferAttribute(new Float32Array(r2), 2)); g.instanceCount = n;
  const m = new THREE.Mesh(g, D.mat(`attribute vec4 of;attribute vec2 og;uniform vec4 uSc;uniform vec2 uGu[${SG * SN}];varying float vS,vT,vH,vA,vB,vK;
   vec2 nk(int i){return uGu[int(of.x)*${SN}+clamp(i,0,${SN - 1})];}
   vec2 om(float t){float f=clamp(t,0.,.9999)*${SN - 1}.;int i=int(f);f-=float(i);vec2 a=nk(i-1),b=nk(i),c=nk(i+1),d=nk(i+2);return .5*(2.*b+(c-a)*f+(2.*a-5.*b+4.*c-d)*f*f+(3.*b-a-3.*c+d)*f*f*f);}
   vec2 tel(float t){float L=mix(.50,1.,pow(of.z,.55));float s=t*L;vec2 p=om(s),d=om(min(1.,s+.03))-om(max(0.,s-.03));d/=max(length(d),1e-4);vec2 y=vec2(-d.y,d.x);float al=step(5.5,of.x);
     float en=(.15+.05*sin(of.x*3.))*(.45+.55*sin(min(1.,s*1.25+.10)*3.1416*.62))*(1.-.45*smoothstep(.60,1.,s));float ph=of.x*2.1;
     float dal=sin(s*10.5+ph+of.y*.9)*.050*smoothstep(.05,.6,s)+sin(s*19.+ph*2.+of.y*2.4)*.020*s;
     float kac=(of.w-.5)*.17*pow(s,1.8)+(og.y-.5)*.030*sin(s*(9.+7.*of.w)+of.z*6.28);float uc=smoothstep(.72,1.,s);kac+=uc*sin(of.z*40.)*.045;
     return p+y*(of.y*en+dal+kac)+d*uc*cos(of.z*50.)*.03;}
   void main(){float t=position.y;vec2 p=tel(t),q=tel(min(1.,t+.015)),q0=tel(max(0.,t-.015));vec2 d=normalize(q-q0+1e-5);float bn=og.x;float w=bn>.5?.026*(1.-.85*smoothstep(.35,.95,t)):(.0022+.0020*of.w)*(1.-.75*smoothstep(.45,1.,t));p+=vec2(-d.y,d.x)*position.x*w;
     vS=position.x;vT=t;vH=of.z;vB=bn;vK=of.y;vA=d.x*.8+d.y*.5+t*1.4+of.x;gl_Position=vec4(p.x/uSc.z,p.y,0.,1.);}`,
   `varying float vS,vT,vH,vA,vB,vK;void main(){float a=1.-smoothstep(.25,1.,abs(vS));float ip=vB>.5?.55+.45*vn(vec2(vS*5.+vH*60.,vT*2.2)):1.;a*=vB>.5?.34*ip:.74;a*=1.-smoothstep(vB>.5?.30:.70,1.,vT);
     if(a<.01)discard;float hac=sqrt(max(0.,1.-vK*vK*.9));float isik=pow(.5+.5*sin(vA*4.4+vK*.7),2.2);vec3 k=vec3(.60,.47,.33),o=vec3(.90,.80,.60),l=vec3(1.,.97,.86);
     vec3 c=vB>.5?mix(k,o,.35+.45*ip):mix(k,o,clamp(.25+.62*hac+.45*(vH-.5),0.,1.));c=mix(c,l,isik*(vB>.5?.30:.72)*(.45+.55*hac));c+=vec3(.16,.13,.08)*(1.-hac)*(1.-uN);
     c=mix(c,c*vec3(1.08,.80,.72),uA*.8);c*=mix(vec3(1.),vec3(.34,.46,.72),uN);gl_FragColor=vec4(c,a);}`, { u: { uSc, uGu }, dt: false, dw: false, tr: true })); m.frustumCulled = false; Sc.add(m); }

// --- boyalı görüntü: fırça süzgeci, parıltı, renk
const HP = { minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }; let rA = new THREE.WebGLRenderTarget(4, 4, { ...HP, samples: [0, 0, 2, 4][seviye], depthTexture: new THREE.DepthTexture(4, 4, THREE.UnsignedIntType) }), rC = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { ...HP, depthBuffer: false })), rB = [0, 1].map(() => new THREE.WebGLRenderTarget(4, 4, { ...HP, depthBuffer: false }));
const kare = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); kare.frustumCulled = false; const kS2 = new THREE.Scene(); kS2.add(kare); const gec = (fs, u) => new THREE.ShaderMaterial({ uniforms: u, vertexShader: 'varying vec2 vU;void main(){vU=uv;gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: fs, depthTest: false, depthWrite: false });
const mP = gec(`varying vec2 vU;uniform sampler2D a;uniform vec2 d;uniform float ilk,nn;void main(){vec3 s=vec3(0.);float w=0.;for(int i=-5;i<=5;i++){float g=exp(-float(i*i)/11.);vec3 c=texture2D(a,vU+d*float(i)).rgb;if(ilk>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.80-.28*nn,1.02-.2*nn,l);}s+=c*g;w+=g;}gl_FragColor=vec4(s/w,1.);}`, { a: { value: null }, d: { value: new THREE.Vector2() }, ilk: { value: 1 }, nn: U.uN });
const mS = gec(`varying vec2 vU;uniform sampler2D a,b,de,bu;uniform vec2 od;uniform vec2 px;uniform float uT,fr,as,nn,aa;uniform vec3 gs;
 float h(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
 void main(){vec2 u=vU;vec3 c;if(fr>.5){vec3 m[4];vec3 q[4];for(int k=0;k<4;k++){m[k]=vec3(0.);q[k]=vec3(0.);}
   for(int j=-2;j<=2;j++)for(int i=-2;i<=2;i++){vec3 t=texture2D(a,u+vec2(i,j)*px*1.05).rgb;vec3 t2=t*t;if(i<=0&&j<=0){m[0]+=t;q[0]+=t2;}if(i>=0&&j<=0){m[1]+=t;q[1]+=t2;}if(i<=0&&j>=0){m[2]+=t;q[2]+=t2;}if(i>=0&&j>=0){m[3]+=t;q[3]+=t2;}}
   c=vec3(0.);float W=0.;for(int k=0;k<4;k++){m[k]/=9.;vec3 s=abs(q[k]/9.-m[k]*m[k]);float w=1./(1.+pow(1400.*(s.r+s.g+s.b),2.4));w+=1e-6;c+=m[k]*w;W+=w;}c/=W;c=mix(c,texture2D(a,u).rgb,.38);}else c=texture2D(a,u).rgb;
  if(od.y>.01){float z=texture2D(de,u).r*2.-1.;float L=2.*.06*2600./(2600.06-z*2599.94);float k=smoothstep(od.x*1.5+.12,od.x*4.5+1.2,L)*od.y;c=mix(c,texture2D(bu,u).rgb,k);}
  c+=texture2D(b,u).rgb*(.20+.40*nn+.10*aa);vec2 g=(u-gs.xy)*vec2(as,1.);c+=mix(mix(vec3(1.,.88,.62),vec3(1.,.50,.26),aa),vec3(.4,.6,.9),nn*.8)*(1.-.55*nn)*gs.z*(.17*exp(-dot(g,g)*2.2)+.12*exp(-dot(g,g)*18.));
  c=pow(max(c,0.),vec3(.965));float l=dot(c,vec3(.3,.59,.11));c=mix(vec3(l),c,1.09);c+=mix(vec3(.012,.018,.045),vec3(.028,.016,-.014),smoothstep(.15,.85,l));
  float kg=vn(u/px*.23)*.5+vn(u/px*.61+9.)*.5;c*=.982+.036*kg;vec2 e=vU-.5;c*=1.-dot(e,e)*.20;gl_FragColor=vec4(c,1.);}`, { a: { value: null }, b: { value: null }, de: { value: null }, bu: { value: null }, od: { value: new THREE.Vector2() }, px: { value: new THREE.Vector2() }, uT: U.uT, nn: U.uN, aa: U.uA, fr: { value: 1 }, as: { value: 1 }, gs: { value: new V3() } });
let basamak = 0, ol = 1, gW = 0, gH = 0;
const OLC = [1, 1, .92, .9, .82, .75, .68, .6, .52], olHesap = () => Math.max(.5, Math.min(devicePixelRatio || 1, dokun ? 1.6 : 1.5, Math.sqrt([.55e6, .95e6, 1.7e6, 3.4e6][seviye] / (innerWidth * innerHeight))) * OLC[basamak]);
function boyut() { const w = innerWidth, h = innerHeight; ol = olHesap(); R.setPixelRatio(ol); R.setSize(w, h, false); const W = Math.max(2, w * ol | 0), H = Math.max(2, h * ol | 0); rA.setSize(W, H); [...rB, ...rC].forEach(r => r.setSize(Math.max(2, W >> 2), Math.max(2, H >> 2))); mS.uniforms.px.value.set(1 / W, 1 / H).multiplyScalar(Math.max(1, H / 900)); mS.uniforms.as.value = w / h; kam.aspect = w / h; kam.fov = w < h ? 72 : 60; kam.updateProjectionMatrix(); D.KIR.aci = Math.cos(Math.min(1.75, Math.atan(Math.tan(kam.fov * Math.PI / 360) * kam.aspect) + .36)); uSc.value.z = w / h; gW = w; gH = h; }
addEventListener('resize', boyut);
const gc = (m, h) => { kare.material = m; R.setRenderTarget(h); R.render(kS2, kS); };
function ciz() {
  D.gecis(R, S, kam); R.setRenderTarget(rA); R.clear(); R.render(S, kam); if (sacVar) { R.clearDepth(); R.render(Sc, kS); }
  mP.uniforms.a.value = rA.texture; mP.uniforms.ilk.value = 1; mP.uniforms.d.value.set(1.4 / rB[0].width, 0); gc(mP, rB[0]); mP.uniforms.a.value = rB[0].texture; mP.uniforms.ilk.value = 0; mP.uniforms.d.value.set(0, 1.4 / rB[0].height); gc(mP, rB[1]);
  mS.uniforms.od.value.set(odak ? kam.position.distanceTo(odak.p) : mS.uniforms.od.value.x, kay > .05 ? kay * .92 : 0); mS.uniforms.de.value = rA.depthTexture; mS.uniforms.bu.value = rC[1].texture;
  if (kay > .05) { mP.uniforms.a.value = rA.texture; mP.uniforms.ilk.value = 0; mP.uniforms.d.value.set(1.1 / rC[0].width, 0); gc(mP, rC[0]); mP.uniforms.a.value = rC[0].texture; mP.uniforms.d.value.set(0, 1.1 / rC[0].height); gc(mP, rC[1]); }
  const p = kam.position.clone().addScaledVector(U.uSun.value, 100).project(kam), on = new V3(0, 0, -1).applyQuaternion(kam.quaternion).dot(U.uSun.value); mS.uniforms.gs.value.set(p.x * .5 + .5, p.y * .5 + .5, on > 0 ? sm(.2, .85, on) : 0); mS.uniforms.a.value = rA.texture; mS.uniforms.b.value = rB[1].texture; gc(mS, null);
}
// --- her karede
const GUN = [U.uSun.value.clone(), new V3(-.46, .165, -.86).normalize(), new V3(.42, .44, -.79).normalize()];
let T = 0; const hd = new THREE.Quaternion(), he = new THREE.Euler(0, 0, 0, 'YXZ'), kp = new V3(), of = new V3(); let ilkK = true;
// Adımlar: basan ayak dünyada sabit durur, gövde üzerinden geçer; öteki ayak hıza göre bir adım öne uzanır
const YR = { yuk: 0, yan: 0, son: 0, dv: 0 }, AY = [0, 1].map(i => ({ s: i ? 1 : -1, x: 0, z: 0, y: 0, yaw: 0, sw: 1, rx: 0, t: 9 }));
function yuru(dt, hiz) {
  const fx = -Math.sin(oy.yaw), fz = -Math.cos(oy.yaw), rx = -fz, rz = fx, vx = hiz > .01 ? oy.vx / hiz : 0, vz = hiz > .01 ? oy.vz / hiz : 0, ile = Math.abs(vx * fx + vz * fz), L = (.30 + .24 * hiz) * (.62 + .38 * ile), yur = hiz > .22, Ts = yur ? cl(L / hiz, .24, .62) : .34;
  const ev = a => [oy.x + rx * a.s * .078 + fx * .17, oy.z + rz * a.s * .078 + fz * .17];
  for (const a of AY) { const [ex, ez] = ev(a); if (Math.hypot(a.x - ex, a.z - ez) > 1.9) { a.x = ex; a.z = ez; a.yaw = oy.yaw; a.sw = 1; a.t = 9; a.y = zemin(ex, ez); a.rx = 0; } }
  let sal = AY.find(a => a.sw < 1);
  if (!sal) { const say = a => { const [ex, ez] = ev(a); return Math.hypot(a.x - ex, a.z - ez) + .22 * Math.abs(Math.atan2(Math.sin(oy.yaw - a.yaw), Math.cos(oy.yaw - a.yaw))); }; let a = AY[1 - YR.son]; if (!yur) { a = say(AY[0]) > say(AY[1]) ? AY[0] : AY[1]; if (say(a) < .075) a = null; } if (a) { a.sw = 0; a.x0 = a.x; a.z0 = a.z; a.y0 = a.y; a.yaw0 = a.yaw; a.r0 = a.rx; a.t = 0; YR.son = AY.indexOf(a); sal = a; } }
  let yk = 0, yn = 0;
  for (const a of AY) if (a.sw < 1) {
    a.sw = Math.min(1, a.sw + dt / Ts); const p = a.sw, kal = (1 - p) * Ts, [ex, ez] = ev(a), u = yur ? Math.min(L * .5, .36) : 0, hx = ex + oy.vx * kal + vx * u, hz = ez + oy.vz * kal + vz * u, e = p * p * (3 - 2 * p), kos = sm(2.4, 4, hiz);
    a.x = a.x0 + (hx - a.x0) * e; a.z = a.z0 + (hz - a.z0) * e; a.yaw = a.yaw0 + Math.atan2(Math.sin(oy.yaw - a.yaw0), Math.cos(oy.yaw - a.yaw0)) * e; const ger = (vx * fx + vz * fz) >= -.3 ? 1 : -.5;
    a.y = a.y0 + (zemin(a.x, a.z) - a.y0) * e + Math.sin(Math.PI * Math.pow(p, .85)) * (yur ? .055 + .085 * kos + .012 * hiz : .035); a.rx = yur ? a.r0 * (1 - sm(0, .55, p)) + ger * (.30 * Math.sin(Math.PI * Math.min(1, p * 1.7)) - (.26 + .05 * kos) * ile * sm(.55, 1, p)) : a.r0 * (1 - p);
    yk = Math.sin(Math.PI * p) * (yur ? .013 + .008 * hiz : .004); yn = -a.s * Math.sin(Math.PI * p) * (yur ? .011 : .006); if (p >= 1) { a.t = 0; if (yur) Ses.basma?.(hiz, a.s); }
  } else { a.t += dt; a.y = zemin(a.x, a.z); const geri = (oy.x + fx * .17 - a.x) * vx + (oy.z + fz * .17 - a.z) * vz, h = yur ? cl((geri - L * .12) * 1.5, 0, .75) * ile : 0; a.rx += ((a.t < .10 ? 0 : h) - a.rx) * (1 - Math.exp(-dt * 20)); }
  const q = 1 - Math.exp(-dt * 13); YR.yuk += (yk - .012 * cl(hiz, 0, 1) - YR.yuk) * q; YR.yan += (yn - YR.yan) * q;
}
const _k = new V3(), _h = new V3(), _n = new V3(), _m4 = new THREE.Matrix4();
function bacakCiz(gor) { // kalça ile bilek arasında iki kemik; diz hep öne bükülür
  const fx = -Math.sin(oy.yaw), fz = -Math.cos(oy.yaw), rx = -fz, rz = fx, g = uEg.value * .24 + .03, dz = [0, 0];
  govde.userData.ay.forEach((m, i) => { const a = AY[i], b = m.userData.b; m.visible = b.visible = gor; if (!gor) return; const kalk = Math.max(0, a.rx) * .085 + Math.max(0, -a.rx) * .075;
    m.rotation.set(a.rx, a.yaw + Math.PI - a.s * .09, 0, 'YXZ'); m.position.set(a.x, a.y + .046 + kalk, a.z); m.updateMatrixWorld();
    _n.set(0, .085, -.050).applyMatrix4(m.matrixWorld); _h.set(kam.position.x + rx * a.s * .078 - fx * g, kam.position.y - .60, kam.position.z + rz * a.s * .078 - fz * g);
    const A = .40, B = .395, dx = _h.x - _n.x, dy = _h.y - _n.y, dw = _h.z - _n.z, d = Math.min(A + B - .002, Math.hypot(dx, dy, dw)), n = Math.hypot(dx, dy, dw) || 1, t = (B * B - A * A + d * d) / (2 * d), y = Math.sqrt(Math.max(0, B * B - t * t)); let ox = fx, oY = 0, oz = fz; { const c = (ox * dx + oz * dw) / n; ox -= dx / n * c; oY -= dy / n * c; oz -= dw / n * c; const l = Math.hypot(ox, oY, oz) || 1; ox /= l; oY /= l; oz /= l; }
    _k.set(_n.x + dx / n * t + ox * y, _n.y + dy / n * t + oY * y, _n.z + dw / n * t + oz * y); const yy = _k.clone().sub(_n), l = yy.length(); yy.divideScalar(l); const zz = new V3(fx, 0, fz); zz.addScaledVector(yy, -zz.dot(yy)).normalize(); const xx = yy.clone().cross(zz); b.matrixAutoUpdate = false; b.matrix.makeBasis(xx, yy, zz).scale(new V3(1, l, 1)).setPosition(_n); b.matrixWorldNeedsUpdate = true;
    { const e = cl((kam.position.y - 1.14 - _n.y) / Math.max(.05, _k.y - _n.y), 0, 1), z = (_n.x + (_k.x - _n.x) * e - kam.position.x) * fx + (_n.z + (_k.z - _n.z) * e - kam.position.z) * fz; dz[i] = cl(z + .085 - (.33 - uEg.value * .24), -.04, .42); } });
  { const q = (a, b) => a + (b - a) * (b > a ? .85 : .25); uDiz.value.set(q(uDiz.value.x, dz[1]), q(uDiz.value.y, dz[0])); }
}
function yanas(b) { // uzaktaki çiçeğe ışınlanmadan, yürüyerek gider
  const dx = oy.x - b.p.x, dz = oy.z - b.p.z, d = Math.hypot(dx, dz), u = (b.agac ? b.r : 0) + 1.15; if (d < u + .9 || sakin) { ac(b); return; }
  document.body.classList.add('yuruyor'); oy.hedef = { x: b.p.x + dx / d * u, z: b.p.z + dz / d * u, t: 0, b }; }
function adimla(dt) {
  T += dt; U.uT.value = T; { const e = 1 - Math.exp(-dt * .9); for (const [u, h] of [[U.uN, vakit == 2 ? 1 : 0], [U.uA, vakit == 1 ? 1 : 0]]) u.value = Math.abs(h - u.value) < .002 ? h : u.value + (h - u.value) * e; U.uSun.value.lerp(GUN[vakit], e).normalize(); } ruzgar(T); U.uWt.value += dt * (.22 + ruz.g * 1.8);
  let f = (tus.KeyW || tus.ArrowUp ? 1 : 0) - (tus.KeyS || tus.ArrowDown ? 1 : 0) - cubuk.y, s = (tus.KeyD || tus.ArrowRight ? 1 : 0) - (tus.KeyA || tus.ArrowLeft ? 1 : 0) + cubuk.x; kenarBak(dt);
  let wx, wz; const HZ = tus.ShiftLeft || tus.ShiftRight ? 4.3 : 1.95; if (oy.hedef) { const dx = oy.hedef.x - oy.x, dz = oy.hedef.z - oy.z, d = Math.hypot(dx, dz); oy.hedef.t += dt; const hb = oy.hedef.b, HV = hb ? cl(d * 1.1, .9, 3.4) : cl(d * 1.6, .8, HZ); if (hb) { const g = hb.p, ya = Math.atan2(oy.x - g.x, oy.z - g.z), pa = Math.atan2(g.y - oy.y - BOY, Math.max(.6, Math.hypot(oy.x - g.x, oy.z - g.z))), k = 1 - Math.exp(-dt * 2.4); oy.yaw += Math.atan2(Math.sin(ya - oy.yaw), Math.cos(ya - oy.yaw)) * k; oy.pitch += (cl(pa, -1, .9) - oy.pitch) * k; oy.hedef.d = Math.hypot(oy.vx, oy.vz) > .35 || oy.hedef.t < .7 ? 0 : (oy.hedef.d || 0) + dt; } if (d < (hb ? .22 : .5) || oy.hedef.t > (hb ? 9 : 16) || oy.hedef.d > .5) { oy.hedef = null; wx = wz = 0; if (hb) ac(hb); } else { wx = dx / d * HV; wz = dz / d * HV; } } else { const n = Math.max(1, Math.hypot(f, s)); wx = (-Math.sin(oy.yaw) * f + Math.cos(oy.yaw) * s) / n * HZ; wz = (-Math.cos(oy.yaw) * f - Math.sin(oy.yaw) * s) / n * HZ; }
  const y = 1 - Math.exp(-dt * (Math.hypot(wx, wz) > .1 ? 3.4 : 5.2)); const x0 = oy.x, z0 = oy.z; oy.vx += (wx - oy.vx) * y; oy.vz += (wz - oy.vz) * y; if (odak) oy.vx = oy.vz = 0; let nx = oy.x + oy.vx * dt, nz = oy.z + oy.vz * dt; const [ic0, yn0] = D.yerel(nx, nz), on = -(ic0 + D.TB.d); if (on > -.6 && Math.abs(yn0) < 4.72) { // kapının önü
    const w = nz < D.KAPI + 2 ? 1.25 : 1.75 + 3.2 * Math.exp(-Math.pow((nz - D.SIRT + 3) / 5.5, 2)), g = D.girX(nz); if (-(D.yerel(oy.x, oy.z)[0] + D.TB.d) <= -.59 && Math.abs(yn0) > 1.2) { nx -= Math.sin(D.KA) * (on + .6); nz -= Math.cos(D.KA) * (on + .6); } else nx = cl(nx, g - w, g + w); nz = Math.min(nz, D.BAS + 1.5);
  } else { const r = Math.hypot(nx - D.TX, nz - D.TZ), w = D.citR(D.citAci(nx, nz)) - .55; if (r > w && Math.abs(D.citAci(nx, nz)) > .10) { nx = D.TX + (nx - D.TX) * w / r; nz = D.TZ + (nz - D.TZ) * w / r; } } for (const a of D.agaclar) { const d = Math.hypot(nx - a.x, nz - a.z); if (d < .65) { nx = a.x + (nx - a.x) / d * .65; nz = a.z + (nz - a.z) / d * .65; } } oy.x = nx; oy.z = nz;
  if (dt > 0) { const vx = (oy.x - x0) / dt, vz = (oy.z - z0) / dt; if (Math.hypot(vx - oy.vx, vz - oy.vz) > .4) { oy.vx += (vx - oy.vx) * .5; oy.vz += (vz - oy.vz) * .5; } } // engelde yerinde saymaz
  const hiz = Math.hypot(oy.vx, oy.vz); oy.y += (zemin(oy.x, oy.z) - oy.y) * (1 - Math.exp(-dt * 7)); yuru(dt, hiz); const sl = sakin ? 0 : 1;
  kp.set(oy.x + Math.cos(oy.yaw) * YR.yan * sl, oy.y + BOY + YR.yuk * sl + Math.sin(T * .9) * .004, oy.z - Math.sin(oy.yaw) * YR.yan * sl);
  he.set(oy.pitch, oy.yaw, sakin ? 0 : -YR.yan * .22 + ruz.e * .004 * Math.sin(T * 1.7)); hd.setFromEuler(he);
  if (odak) { of.set(odak.kx, odak.ky ?? kp.y, odak.kz); const m = new THREE.Matrix4().lookAt(of, odak.p, new V3(0, 1, 0)); const q = new THREE.Quaternion().setFromRotationMatrix(m), k = ilkK ? 1 : 1 - Math.exp(-dt * 2.6); kam.position.lerp(of, k); kam.quaternion.slerp(q, k); kayH = 1; } else { const k = ilkK ? 1 : 1 - Math.exp(-dt * (kay > .02 ? 5 : 26)); kam.position.lerp(kp, k); kam.quaternion.slerp(hd, k); kayH = 0; } ilkK = false;
  kay += (kayH - kay) * (1 - Math.exp(-dt * 3)); if (kay > .004) { const g = gW > 760 || gW > gH * 1.3; kam.setViewOffset(gW, gH, g ? -gW * .12 * kay : 0, g ? 0 : gH * .2 * kay, gW, gH); } else if (kam.view && kam.view.enabled) kam.clearViewOffset();
  // el uzanır; kart, parmaklar çiçeğe değince açılır
  if (odak) { odak.t += dt; if (odak.al && elD.k < .5) duzen(odak); elD.h.copy(odak.el); elD.y = odak.sy; const v = odak.t > .55 ? 1 : 0; elD.k += v ? Math.min(1 - elD.k, dt / 1.0) : 0; if (!odak.tutt && (elD.k > .78 || odak.t > 2.2)) { odak.tutt = true; Ses.tut(); } if (!odak.kartli && (elD.k > .93 || odak.t > 2.4)) { odak.kartli = true; const y = !gorulen.has(odak.id); bulundu(odak.id); panel('kart', true); if (y) Ses.bul(); } } else elD.k = Math.max(0, elD.k - dt / .45);
  U.uTu.value = sm(.4, 1, elD.k); kam.updateMatrixWorld(); U.uEl.value.w = kay; if (odak) { U.uEl.value.x = odak.p.x; U.uEl.value.y = odak.p.y; U.uEl.value.z = odak.p.z; } El.yerles(el, kam, elD.h, elD.y, elD.k, T);
  // gövde
  govde.visible = !odak && kay < .3; govde.position.set(kam.position.x, kam.position.y, kam.position.z); govde.rotation.y = oy.yaw + Math.PI; const wl = U.uWd.value, cx = Math.cos(oy.yaw), sx = Math.sin(oy.yaw), sag = wl.x * cx - wl.y * sx, ile = -wl.x * sx - wl.y * cx; uYon.value.set(-sag * .75, Math.abs(ile) * .6 + .62).normalize(); uEs.value = .03 + ruz.e * (ruz.kuv ? sakin ? .3 : .95 : .06) + cl(hiz / 4, 0, 1) * .035; uEg.value = sm(.45, 1.1, -oy.pitch);
  bacakCiz(govde.visible);
  { const hs = odak || sakin || !ruz.kuv ? 0 : sm(.40, .85, ruz.e); uSc.value.x += (hs - uSc.value.x) * (1 - Math.exp(-dt * (hs > uSc.value.x ? 2.2 : 1.3))); if (uSc.value.x < .03) uSc.value.y = sag >= 0 ? 1 : -1; if (uSc.value.x > .004 || sacVar || !SAC[0].p.length) sacAdim(dt, uSc.value.x, uSc.value.y * Math.max(.62, Math.abs(sag)), -ile); }
  atesAdim(dt); kam.updateMatrixWorld(); D.guncelle(kam, dt); Ses.adim(ruz.g, dt, vakit, oy.yaw);
  if (kilitli && !odak && ++uzS % 5 == 0) { fare.set(0, 0); uzerT = 1; uzerXY(innerWidth / 2, innerHeight / 2 + 78); } if (uzerT > 0 && !sur && !odak) { uzerT = 0; isin.setFromCamera(fare, kam); const b = D.bul(isin.ray, 13); uzer = b; U.uHot.value.copy(b ? b.o : of.set(1e4, 0, 0)); $('et').hidden = !b; if (b) $('et').textContent = gorulen.has(b.id) ? TURLER.find(t => t.id == b.id)[dil].ad : L().yeni; tv.style.cursor = b ? 'pointer' : kilitYok ? 'crosshair' : 'grab'; }
}
// Basamaklar: 0 kademenin tam hâli, 8 en hafifi. Önce gözün az fark ettiği şeyler azalır; her basamak geri de alınabilir.
const CIM = [1, .75, .75, .55, .5, .4, .35, .25, .2], YAK = [1, 1, .9, .8, .7, .55, .45, .35, .25];
function basamakKoy(q) { q = cl(q, 0, 8); const o = ol; basamak = q; D.cimMesh.forEach(m => { m.geometry.instanceCount = m.userData.n * CIM[q] | 0; }); D.KIR.bt = BT0.map(v => v * YAK[q]); D.KIR.yr = YR0.map(v => v * (.45 + .55 * YAK[q])); D.KIR.uz = .5 + .5 * YAK[q]; D.KIR.x = 1e9; D.golgeAra = [4, 3, 2, 2][seviye] + (q > 2 ? 2 : 0); D.golgeAc(q < 6); mS.uniforms.fr.value = q < [2, 4, 4, 5][seviye] ? 1 : 0; if (Math.abs(olHesap() - o) > .01) boyut(); }
// sahnenin bu cihazda gerçekte kaç milisaniye tuttuğu
function sahneOlc() { const g = R.getContext(), px = new Uint8Array(4); let en = 1e9; g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); for (let i = 0; i < 3; i++) { D.KIR.x = 1e9; const t = performance.now(); adimla(0); ciz(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); if (i) en = Math.min(en, performance.now() - t); else if (performance.now() - t > 120) return performance.now() - t; } return en; }
const HIZ = { taban: 16.7, iyi: 0, bekle: 2, yasak: [], son: 0, iz: [], ilk: 0 };
const yazilim = /swiftshader|llvmpipe|basic render|software/i.test(gpu);
function ayarla() { if (yazilim) { basamakKoy(8); return; } let q = seviye > 1 ? 2 : 3, m = 0; const bas = performance.now(), gor = {}; while (performance.now() - bas < 1400) { basamakKoy(q); m = gor[q] = sahneOlc(); const y = m > 40 ? q + 3 : m > 22 ? q + 2 : m > 13 ? q + 1 : m < 8 ? q - 1 : q, z = cl(y, 0, 8); if (z == q) break; if (gor[z] != null) { q = Math.max(q, z); break; } q = z; } basamakKoy(q); HIZ.ilk = m; }
// yürürken: yavaşsa hafifle, uzun süre rahatsa bir basamak zenginleş; tutmayan basamak bir süre denenmez
function hizBak(o, an) {
  if (HIZ.bekle > 0) { HIZ.bekle--; return; } const sn = HIZ.taban * 1.28;
  if (o > sn) { HIZ.iyi = 0; HIZ.iz.push(o); if (HIZ.iz.length > 2 && o > HIZ.iz[HIZ.iz.length - 3] * .94 && o < 36) { HIZ.taban = o; HIZ.iz = []; basamakKoy(basamak - 2); HIZ.bekle = 1; return; } // hafifletmek işe yaramıyorsa ekran zaten bu hızda çalışıyordur (pil koruma)
    if (HIZ.dene === basamak) HIZ.yasak[basamak] = an + (HIZ.sure = Math.min(6e5, (HIZ.sure || 3e4) * 2)); if (basamak < 8) basamakKoy(basamak + (o > HIZ.taban * 2.6 ? 3 : o > HIZ.taban * 1.8 ? 2 : 1)); else if (seviye && !HIZ.yaz) { HIZ.yaz = 1; sakla.koy('bahce-hiz3', seviye - 1); } HIZ.bekle = 1;
  } else { HIZ.iz = []; if (o < HIZ.taban * 1.1) HIZ.iyi++; else HIZ.iyi = 0; if (HIZ.iyi >= 5 && basamak && !(HIZ.yasak[basamak - 1] > an)) { basamakKoy(basamak - 1); HIZ.dene = basamak; HIZ.iyi = 0; HIZ.bekle = 1; } else if (HIZ.iyi >= 40 && !basamak && !HIZ.yaz && HIZ.ilk < 7) { HIZ.yaz = 1; sakla.koy('bahce-hiz3', Math.min(dokun ? 2 : 3, seviye + 1)); } else if (HIZ.iyi == 12 && !HIZ.yaz && +sakla.al('bahce-hiz3', -1) < 0) sakla.koy('bahce-hiz3', seviye); }
}
var uzS = 0; let son = 0, top = 0, say = 0, isindi = 0; const B = window.Bahce = { R, S, ATES, gorulen, bulundu, dur: false, seviye, HIZ, adimla, ciz, basamakKoy, sahneOlc, hizBak, get basamak() { return basamak; }, get kartG() { return kartG; }, get ol() { return ol; }, oy, ruz, ac, kam, bilgi: () => R.info.render, giy, KIYAFET, kyf, AY, kart(id) { secili = id; kartYaz(id); } };
let durus = 0, sonYaw = 0;
function dongu(t) {
  requestAnimationFrame(dongu); if (B.dur || kayip) return; const ms = t - son, dt = Math.min(.05, ms / 1000 || .016), yr = document.body.classList.contains('yuruyor'); son = t;
  if (!yr) { D.hazirla(); adimla(dt); return; } // açılış resmi önündeyken sahne çizilmez, ayrıntılar hazırlanır
  adimla(dt); R.info.autoReset = false; R.info.reset(); ciz();
  durus = Math.hypot(oy.vx, oy.vz) < .05 && Math.abs(oy.yaw - sonYaw) < .002 && (!odak || odak.kartli) ? durus + dt : 0; sonYaw = oy.yaw; if (durus > .7 && D.hazirla()) { top = say = 0; return; }
  if (ms < 400 && !document.hidden) { top += ms; if (++say >= 30) { hizBak(top / say, t); top = say = 0; } } else top = say = 0;
}
// ekran kartı bağlantısı koparsa (telefonda arka plana geçince olur) sayfa kendini yeniler
let kayip = false; tv.addEventListener('webglcontextlost', e => { e.preventDefault(); kayip = true; }); tv.addEventListener('webglcontextrestored', () => location.reload());
const yz = document.fonts?.load ? Promise.race([document.fonts.load('400 40px Marcellus', 'ğşİ'), new Promise(r => setTimeout(r, 1800))]).catch(() => 0) : 0;
D.kur(S, kalite, ilerleme, R).then(() => yz).then(() => { levhaYaz(); boyut(); adimla(.016); D.isit(R, S, kam); ciz(); ayarla(); B.hazir = true; document.body.classList.add('hazir'); requestAnimationFrame(t => { son = t; dongu(t); }); });
$('gir').onclick = basla; window.ipucuYaz = ipucu;
} else { window.kapatKart = () => { panel('kart', false); secili = null; }; window.git = id => { secili = id; kartYaz(id); panel('defter', false); panel('kart', true); }; }
}
