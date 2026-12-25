// Ziyaretçinin eli: parmaklar yumuşak birleşen kapsüllerden hesaplanır, çizgi film gölgesiyle boyanır.
// Yerel eksenler (cm): sap y ekseninden geçer, x sağa (kola), z izleyene bakar. Tutuş noktası sıfırdadır.
const El = (() => {
const { Matrix4, Vector3 } = THREE, V = (x, y, z) => new Vector3(x, y, z);
const PARMAK = [ // noktalar [x,y,z,yarıçap]
  [[6.3, 2.0, -1.0, 1.02], [2.7, 2.75, -1.9, .88], [.7, 1.5, -1.45, .76], [.05, .15, -.72, .62]], // işaret
  [[6.6, .5, -1.8, 1.02], [2.7, .35, -2.7, .88], [1.35, -1.4, -2.0, .77], [2.1, -2.5, -1.0, .62]], // orta
  [[7.0, -1.2, -1.8, .96], [3.4, -1.75, -2.5, .83], [2.4, -3.2, -1.7, .72], [3.2, -4.0, -.8, .58]], // yüzük
  [[7.7, -2.7, -1.4, .84], [4.8, -3.6, -1.9, .70], [4.0, -4.7, -1.2, .61], [4.8, -5.2, -.5, .50]], // serçe
  [[10.6, -2.0, 1.0, 1.35], [6.7, -1.35, 2.0, 1.08], [3.5, -.25, 1.75, .92], [.55, .35, .80, .66]]]; // başparmak
const AYA = [[6.6, 1.7, -1.0, 1.15], [6.9, .3, -1.5, 1.2], [7.3, -1.2, -1.5, 1.15], [8.0, -2.5, -1.1, 1.0], [8.6, -1.9, .5, 1.2]], BIL = [14, -2.6, -.3, 1.75];
const kap = (x, y, z, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], px = x - a[0], py = y - a[1], pz = z - a[2], t = Math.max(0, Math.min(1, (px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz))); return Math.hypot(px - dx * t, py - dy * t, pz - dz * t) - (a[3] + (b[3] - a[3]) * t); };
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * .25; };
function sdf(x, y, z) {
  let p = 9; for (const m of AYA) p = smin(p, kap(x, y, z, m, BIL), 1.1); p = smin(p, kap(x, y, z, BIL, [20, -4.6, .1, 1.95]), 1.2); let d = p;
  for (const f of PARMAK) { let q = 9; for (let i = 0; i < 3; i++) q = smin(q, kap(x, y, z, f[i], f[i + 1]), .30); d = smin(d, smin(p, q, 1.0), .10); } return d;
}
function ag() { // yüzey ağı
  const h = .27, x0 = -1.6, y0 = -7.2, z0 = -4.6, nx = 76, ny = 44, nz = 33, D = new Float32Array(nx * ny * nz), I = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) D[I(i, j, k)] = sdf(x0 + i * h, y0 + j * h, z0 + k * h);
  const id = new Int32Array(nx * ny * nz).fill(-1), p = [], ix = [], n = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) { let sx = 0, sy = 0, sz = 0, c = 0; for (let e = 0; e < 8; e++) for (const b of [1, 2, 4]) if (!(e & b)) { const f = e | b, a0 = D[I(i + (e & 1), j + (e >> 1 & 1), k + (e >> 2))], a1 = D[I(i + (f & 1), j + (f >> 1 & 1), k + (f >> 2))]; if (a0 < 0 != a1 < 0) { const t = a0 / (a0 - a1); sx += (e & 1) + (b == 1 ? t : 0); sy += (e >> 1 & 1) + (b == 2 ? t : 0); sz += (e >> 2) + (b == 4 ? t : 0); c++; } }
    if (c) { const x = x0 + (i + sx / c) * h, y = y0 + (j + sy / c) * h, z = z0 + (k + sz / c) * h, q = .05; id[I(i, j, k)] = p.length / 3; p.push(x, y, z); const g = V(sdf(x + q, y, z) - sdf(x - q, y, z), sdf(x, y + q, z) - sdf(x, y - q, z), sdf(x, y, z + q) - sdf(x, y, z - q)).normalize(); n.push(g.x, g.y, g.z); } }
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) { const a = D[I(i, j, k)] < 0; const yuz = (b, q) => { if (a != b && q.every(v => v >= 0)) { const [A, B, C, E] = a ? q : [q[0], q[3], q[2], q[1]]; ix.push(A, B, C, A, C, E); } }; yuz(D[I(i + 1, j, k)] < 0, [id[I(i, j - 1, k - 1)], id[I(i, j, k - 1)], id[I(i, j, k)], id[I(i, j - 1, k)]]); yuz(D[I(i, j + 1, k)] < 0, [id[I(i - 1, j, k - 1)], id[I(i - 1, j, k)], id[I(i, j, k)], id[I(i, j, k - 1)]]); yuz(D[I(i, j, k + 1)] < 0, [id[I(i - 1, j - 1, k)], id[I(i, j - 1, k)], id[I(i, j, k)], id[I(i - 1, j, k)]]); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(n, 3)); g.setIndex(ix); return g;
}
function yen() { // bol gömlek yeni
  const nu = 72, nv = 26, p = [], ix = []; for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const a = i / nu * 6.28318, v = j / nv, x = 14.6 + v * 36.6, cy = -3.0 - v * 15, u = x < 17.4 ? (17.4 - x) / 2.8 : 0, r = (x < 17.4 ? 2.55 + 1.25 * u + .28 * u * Math.sin(a * 16) : 2.55 + 2.3 * Math.sin(Math.min(1, (x - 17.4) / 13) * 1.57) + .18 * Math.sin(a * 9 + 2 * Math.sin(a * 3))) + .22 * Math.sin(a * 4 + v * 9); p.push(x + Math.sin(a) * r * .3, cy + Math.sin(a) * r, Math.cos(a) * r); if (j < nv && i < nu) { const q = j * (nu + 1) + i; ix.push(q, q + nu + 1, q + 1, q + 1, q + nu + 1, q + nu + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setIndex(ix); g.computeVertexNormals(); return g;
}
function kur(sc, uKy) {
  const grup = new THREE.Group(), one = 'gl_Position.z-=gl_Position.w*.55*smoothstep(3.5,8.,position.x)*max(0.,gl_Position.z/gl_Position.w);';
  const VS = k => `varying vec3 vN,vP;varying float vZ;void main(){vP=position;vN=normalize(mat3(modelMatrix)*normal);vec4 w=modelMatrix*vec4(position+normal*${k},1.);vZ=dot(normalize(uCam-w.xyz),vN);gl_Position=projectionMatrix*viewMatrix*w;${k=='0.'?one:one.replace('.55*smoothstep(3.5,8.','.42*smoothstep(5.,9.5')}}`;
  const ten = D => `uniform vec3 uK1,uK2;varying vec3 vN,vP;varying float vZ;void main(){vec3 n=normalize(vN);vec3 L=normalize(vec3(uSun.x*.5,1.,uSun.z*.5)+normalize(uCam-vec3(0.))*.0);float d=dot(n,L);float k=smoothstep(-.10,-.02,d+.06*sin(vP.x*1.3+vP.y));${D}vec3 g=mix(mix(vec3(1.),vec3(1.,.80,.80),uA),vec3(.50,.62,.92),uN);gl_FragColor=vec4(c*g,1.);}`;
  const et = ten(`vec3 c=mix(vec3(.90,.66,.57),vec3(1.,.875,.77),k);c=mix(c,vec3(.98,.70,.64),.45*(1.-smoothstep(.6,1.9,distance(vP,vec3(.4,.3,.9)))));c=mix(c,vec3(.97,.72,.66),.35*(1.-smoothstep(.5,1.5,distance(vP,vec3(2.7,3.4,-1.6)))));
    vec3 q=(vP-vec3(1.15,.62,1.45))*vec3(.95,1.,1.);q=vec3(q.x*.97-q.y*.17,q.x*.17+q.y*.97,q.z);float t=length(q*vec3(1.,1.75,1.1));if(n.z>.0||vP.z>1.1){c=mix(c,vec3(1.,.90,.86),1.-smoothstep(.66,.70,t));c=mix(c,vec3(.80,.50,.45),(1.-smoothstep(.03,.07,abs(t-.71)))*.7);}`);
  const cizgi = 'void main(){gl_FragColor=vec4(mix(vec3(.42,.22,.20),vec3(.12,.12,.25),uN),1.);}';
  const kumas = ten(`bool f=vP.x<17.4;vec3 t=f?uK2:uK1;float kv=texture2D(uBo,vec2(vP.x*.03,atan(vP.y+3.+(vP.x-15.2)*.42,vP.z)*.35)).g;t*=.88+.22*kv;vec3 c=mix(t*vec3(.66,.73,.94),t*vec3(1.05,1.03,.97),k);float a=atan(vP.y+3.+(vP.x-15.2)*.42,vP.z);c*=1.-.22*smoothstep(.5,.9,.5+.5*sin(a*(f?22.:9.)+2.*sin(a*3.)))*smoothstep(f?17.4:30.,f?14.:17.4,vP.x);c=mix(c,c*.6,smoothstep(.16,.02,abs(vP.x-17.4)));`);
  const F = THREE.FrontSide, Bk = THREE.BackSide, g = ag(), y = yen(); for (const [q, f, s, k] of [[g, et, F, '0.'], [g, cizgi, Bk, '.10'], [y, kumas, THREE.DoubleSide, '0.'], [y, cizgi, Bk, '.13']]) { const m = new THREE.Mesh(q, Dunya.mat(VS(k), f, { side: s, u: uKy })); m.frustumCulled = false; grup.add(m); }
  grup.visible = false; sc.add(grup); return grup;
}
const _r = V(0, 0, 0), _u = V(0, 0, 0), _b = V(0, 0, 0), _p = V(0, 0, 0);
const _y = V(0, 0, 0), _x = V(0, 0, 0), _z = V(0, 0, 0);
function yerles(g, kam, hedef, sap, k, t) { // k: 0 ekran dışında, 1 parmaklar sapta. sap: tutulan sapın yönü
  g.visible = k > .01; if (!g.visible) return; kam.matrixWorld.extractBasis(_r, _u, _b); const uz = kam.position.distanceTo(hedef), s = .0098 * Math.max(.72, Math.min(1.5, uz / .62)), e = 1 - Math.pow(1 - k, 3), d = (1 - e) * uz;
  _p.copy(hedef).addScaledVector(_r, d * .95).addScaledVector(_u, -d * .75).addScaledVector(_b, d * .22);
  _y.copy(sap || _u); if (_y.dot(_u) < 0) _y.negate(); _y.addScaledVector(_b, -_y.dot(_b) * .55).normalize(); _y.addScaledVector(_u, .12 + 1.6 * Math.max(0, .85 - _y.dot(_u))).normalize(); _x.copy(_y).cross(_b).normalize(); _z.copy(_x).cross(_y).normalize();
  const M = new Matrix4().makeBasis(_x, _y, _z), R = new Matrix4().makeRotationZ(-(1 - e) * .5).multiply(new Matrix4().makeRotationY(-.12 + (1 - e) * .3)); M.multiply(R); g.quaternion.setFromRotationMatrix(M); g.position.copy(_p); g.scale.setScalar(s);
}
return { kur, yerles };
})();
