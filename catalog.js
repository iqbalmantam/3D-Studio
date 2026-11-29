/* Katalog furnitur Denah 3D Studio.
   Dimuat sebelum skrip utama (script klasik, bukan module, supaya tetap bisa dibuka lewat file://).
   Mendefinisikan: shade(), CAT, EXTRA, FURN_GROUPS. Membutuhkan THREE (sudah dimuat lebih dulu). */
'use strict';

function shade(c, f) {
  const col = new THREE.Color(c);
  col.r = Math.min(1, Math.max(0, col.r * f));
  col.g = Math.min(1, Math.max(0, col.g * f));
  col.b = Math.min(1, Math.max(0, col.b * f));
  return col;
}

// =====================================================================
//  Katalog objek
// =====================================================================
const CAT = {
  meja:    { n: 'Meja kerja',  e: '🖥️', w: 1.4, d: 0.7,  h: 0.75, c: '#c8a272' },
  rapat:   { n: 'Meja rapat',  e: '🗣️', w: 2.4, d: 1.1,  h: 0.75, c: '#8d6e4f' },
  kursi:   { n: 'Kursi',       e: '🪑', w: 0.5, d: 0.5,  h: 0.9,  c: '#374151' },
  sofa:    { n: 'Sofa',        e: '🛋️', w: 1.8, d: 0.85, h: 0.8,  c: '#5b7db1' },
  lemari:  { n: 'Lemari',      e: '🗄️', w: 1.0, d: 0.45, h: 1.9,  c: '#a8b0b8' },
  rak:     { n: 'Rak gudang',  e: '🏗️', w: 2.7, d: 1.1,  h: 4.5,  c: '#2f6fd0' },
  pallet:  { n: 'Pallet',      e: '🟫', w: 1.2, d: 1.0,  h: 0.15, c: '#b88a52' },
  boks:    { n: 'Kardus',      e: '📦', w: 0.6, d: 0.5,  h: 0.5,  c: '#c9a46a' },
  tanaman: { n: 'Tanaman',     e: '🪴', w: 0.5, d: 0.5,  h: 1.1,  c: '#3f8f4f' },
  tangga:  { n: 'Tangga',      e: '🪜', w: 1.2, d: 3.0,  h: 3.2,  c: '#9aa3ad' },
  pilar:   { n: 'Pilar',       e: '🏛️', w: 0.4, d: 0.4,  h: 3.0,  c: '#cfd4da' },
  lubang:  { n: 'Lubang tangga', e: '🕳️', w: 1.2, d: 3.0, h: 0.04, c: '#111827' },
  kasur:   { n: 'Kasur',       e: '🛏️', w: 1.6, d: 2.0,  h: 0.55, c: '#cbd5e1' },
  dapur:   { n: 'Kabinet dapur', e: '🍳', w: 2.4, d: 0.6, h: 0.9,  c: '#e5e7eb' },
  kloset:  { n: 'Kloset',      e: '🚽', w: 0.4, d: 0.7,  h: 0.75, c: '#f8fafc' },
  wastafel:{ n: 'Wastafel',    e: '🚰', w: 0.6, d: 0.45, h: 0.85, c: '#e2e8f0' },
  etalase: { n: 'Etalase/kasir', e: '🛒', w: 1.5, d: 0.6, h: 1.1, c: '#93c5fd' },
  mobil:   { n: 'Mobil',       e: '🚗', w: 1.8, d: 4.2,  h: 1.5,  c: '#ef4444' },
  tvdinding:   { n: 'TV dinding',    e: '📺', w: 1.25, d: 0.06, h: 0.72, c: '#0b0f19', el: 0.9 },
  tvstand:     { n: 'Meja TV + TV',  e: '📡', w: 1.6,  d: 0.4,  h: 0.45, c: '#7c5a3a' },
  ac:          { n: 'AC split',      e: '❄️', w: 0.9,  d: 0.22, h: 0.3,  c: '#f8fafc', el: 2.15 },
  kulkas:      { n: 'Kulkas',        e: '🧊', w: 0.7,  d: 0.7,  h: 1.75, c: '#cbd5e1' },
  makan:       { n: 'Meja makan',    e: '🍽️', w: 1.6,  d: 0.9,  h: 0.75, c: '#a67c52' },
  kursimakan:  { n: 'Kursi makan',   e: '💺', w: 0.45, d: 0.45, h: 0.9,  c: '#d6d3d1' },
  rakbuku:     { n: 'Rak buku',      e: '📚', w: 1.0,  d: 0.3,  h: 1.9,  c: '#8d6e4f' },
  lukisan:     { n: 'Lukisan',       e: '🖼️', w: 0.9,  d: 0.04, h: 0.6,  c: '#1f2937', el: 1.3 },
  lampugantung:{ n: 'Lampu gantung', e: '💡', w: 0.5,  d: 0.5,  h: 0.3,  c: '#f59e0b', el: 2.2 },
  lampulantai: { n: 'Lampu lantai',  e: '🏮', w: 0.35, d: 0.35, h: 1.5,  c: '#fef3c7' },
  bathtub:     { n: 'Bathtub',       e: '🛁', w: 1.7,  d: 0.75, h: 0.55, c: '#ffffff' },
  shower:      { n: 'Shower',        e: '🚿', w: 0.9,  d: 0.9,  h: 2.0,  c: '#bfe6ff' },
  mesincuci:   { n: 'Mesin cuci',    e: '🧺', w: 0.6,  d: 0.6,  h: 0.85, c: '#e5e7eb' },
  karpet:      { n: 'Karpet',        e: '🟦', w: 2.0,  d: 1.4,  h: 0.02, c: '#64748b', el: 0.03 },
  nakas:       { n: 'Nakas',         e: '🗃️', w: 0.45, d: 0.4,  h: 0.5,  c: '#8d6e4f' },
  gorden:      { n: 'Gorden',        e: '🪟', w: 1.6,  d: 0.1,  h: 2.4,  c: '#cbd5e1' },
  sekat:       { n: 'Sekat kaca',    e: '🔲', w: 1.5,  d: 0.04, h: 2.0,  c: '#bfe6ff' },
  whiteboard:  { n: 'Whiteboard',    e: '📝', w: 1.8,  d: 0.04, h: 1.0,  c: '#ffffff', el: 0.9 },
  mejaL: { n: 'Meja L', e: '📐', w: 1.6, d: 1.5, h: 0.75, c: '#c8a272' },
  resepsionis: { n: 'Meja resepsionis', e: '🛎️', w: 2.0, d: 0.7, h: 1.1, c: '#8d6e4f' },
  kursitamu: { n: 'Kursi tamu', e: '💺', w: 0.55, d: 0.55, h: 0.85, c: '#475569' },
  printer: { n: 'Printer/fotokopi', e: '🖨️', w: 0.65, d: 0.6, h: 0.95, c: '#e5e7eb' },
  loker: { n: 'Loker karyawan', e: '🔐', w: 0.9, d: 0.45, h: 1.8, c: '#64748b' },
  cubicle: { n: 'Partisi cubicle', e: '🧱', w: 1.6, d: 0.06, h: 1.4, c: '#94a3b8' },
  dispenser: { n: 'Dispenser', e: '🚰', w: 0.32, d: 0.35, h: 1.05, c: '#f1f5f9' },
  proyektor: { n: 'Layar proyektor', e: '📽️', w: 2.0, d: 0.1, h: 1.5, c: '#f8fafc', el: 1.0 },
  sofaL: { n: 'Sofa L', e: '🛋️', w: 2.6, d: 1.6, h: 0.8, c: '#7c8fa6' },
  sofasingle: { n: 'Sofa single', e: '🛋️', w: 0.9, d: 0.85, h: 0.8, c: '#a16f5a' },
  mejatamu: { n: 'Meja tamu', e: '☕', w: 1.1, d: 0.6, h: 0.42, c: '#a67c52' },
  bufettv: { n: 'Bufet TV', e: '📺', w: 1.8, d: 0.45, h: 0.5, c: '#7c5a3a' },
  kipas: { n: 'Kipas angin', e: '🌀', w: 0.4, d: 0.4, h: 1.2, c: '#e5e7eb' },
  raksepatu: { n: 'Rak sepatu', e: '👟', w: 0.8, d: 0.3, h: 0.9, c: '#a67c52' },
  kasursingle: { n: 'Kasur single', e: '🛏️', w: 0.9, d: 2.0, h: 0.5, c: '#94a3b8' },
  kasursusun: { n: 'Kasur susun', e: '🛏️', w: 1.0, d: 2.0, h: 1.7, c: '#60a5fa' },
  lemaripakaian: { n: 'Lemari pakaian', e: '🚪', w: 1.8, d: 0.6, h: 2.1, c: '#a67c52' },
  mejarias: { n: 'Meja rias', e: '💄', w: 1.0, d: 0.45, h: 1.5, c: '#d6b99a' },
  mejabelajar: { n: 'Meja belajar', e: '📖', w: 1.2, d: 0.6, h: 0.75, c: '#c8a272' },
  island: { n: 'Kitchen island', e: '🍳', w: 1.8, d: 0.9, h: 0.92, c: '#334155' },
  kompor: { n: 'Kompor tanam', e: '🔥', w: 0.75, d: 0.5, h: 0.9, c: '#e5e7eb' },
  microwave: { n: 'Microwave', e: '♨️', w: 0.5, d: 0.4, h: 0.3, c: '#cbd5e1', el: 0.9 },
  rakpiring: { n: 'Rak piring', e: '🍽️', w: 0.8, d: 0.3, h: 0.45, c: '#cbd5e1', el: 1.4 },
  kursibar: { n: 'Kursi bar', e: '🪑', w: 0.4, d: 0.4, h: 0.8, c: '#1f2937' },
  mejabar: { n: 'Meja bar', e: '🍸', w: 1.6, d: 0.5, h: 1.05, c: '#5c4028' },
  wastafelganda: { n: 'Wastafel ganda', e: '🚰', w: 1.4, d: 0.5, h: 0.85, c: '#e2e8f0' },
  urinoir: { n: 'Urinoir', e: '🚹', w: 0.4, d: 0.35, h: 0.65, c: '#f8fafc', el: 0.45 },
  cermin: { n: 'Cermin kamar mandi', e: '🪞', w: 0.8, d: 0.03, h: 1.0, c: '#cbd5e1', el: 1.0 },
  waterheater: { n: 'Water heater', e: '♨️', w: 0.3, d: 0.3, h: 0.5, c: '#f1f5f9', el: 1.8 },
  jemuran: { n: 'Jemuran', e: '👕', w: 1.5, d: 0.6, h: 1.5, c: '#cbd5e1' },
  rakdisplay: { n: 'Rak display toko', e: '🏪', w: 1.2, d: 0.4, h: 1.5, c: '#c8a272' },
  gondola: { n: 'Gondola supermarket', e: '🛒', w: 2.4, d: 0.9, h: 1.6, c: '#e2e8f0' },
  rakpakaian: { n: 'Rak pakaian', e: '👔', w: 1.2, d: 0.5, h: 1.6, c: '#e5e7eb' },
  kasir: { n: 'Meja kasir', e: '💳', w: 1.4, d: 0.7, h: 0.95, c: '#8d6e4f' },
  forklift: { n: 'Forklift', e: '🚜', w: 1.1, d: 2.6, h: 2.1, c: '#f59e0b' },
  troli: { n: 'Troli barang', e: '🛒', w: 0.6, d: 1.0, h: 1.1, c: '#2563eb' },
  drum: { n: 'Drum', e: '🛢️', w: 0.6, d: 0.6, h: 0.9, c: '#2563eb' },
  kontainer: { n: 'Container 20ft', e: '🚢', w: 2.44, d: 6.06, h: 2.6, c: '#b45309' },
  dock: { n: 'Loading dock', e: '🚚', w: 3.0, d: 2.5, h: 1.2, c: '#9ca3af' },
  tanggaputar: { n: 'Tangga putar', e: '🌀', w: 1.6, d: 1.6, h: 3.2, c: '#a67c52' },
  ramp: { n: 'Ramp', e: '📐', w: 1.2, d: 4.0, h: 0.6, c: '#9ca3af' },
  kolombulat: { n: 'Kolom bulat', e: '🏛️', w: 0.5, d: 0.5, h: 3.0, c: '#cfd4da' },
  lift: { n: 'Lift', e: '🛗', w: 1.8, d: 1.8, h: 2.6, c: '#94a3b8' },
  eskalator: { n: 'Eskalator', e: '🪜', w: 1.1, d: 6.0, h: 3.2, c: '#94a3b8' },
  pagar: { n: 'Railing / pagar', e: '🚧', w: 2.0, d: 0.06, h: 1.0, c: '#334155' },
  pohon: { n: 'Pohon', e: '🌳', w: 2.0, d: 2.0, h: 4.0, c: '#2f8f4f' },
  paving: { n: 'Paving / semen', e: '⬜', w: 3.0, d: 3.0, h: 0.04, c: '#9ca3af' },
  carport: { n: 'Carport', e: '🏠', w: 3.0, d: 5.5, h: 2.6, c: '#93c5fd' },
  gerbang: { n: 'Gerbang', e: '🚪', w: 3.0, d: 0.1, h: 1.8, c: '#374151' },
  kolam: { n: 'Kolam renang', e: '🏊', w: 4.0, d: 8.0, h: 0.35, c: '#38bdf8' },
  taman: { n: 'Taman kecil', e: '🌿', w: 2.0, d: 2.0, h: 0.3, c: '#4ade80' },
  parkirmobil: { n: 'Parkir mobil', e: '🅿️', w: 2.5, d: 5.0, h: 0.02, c: '#4b5563' },
  parkirmotor: { n: 'Parkir motor', e: '🏍️', w: 1.0, d: 2.2, h: 0.02, c: '#4b5563' },
  apar: { n: 'APAR', e: '🧯', w: 0.25, d: 0.25, h: 0.7, c: '#dc2626' },
  hydrant: { n: 'Kotak hydrant', e: '🚒', w: 0.6, d: 0.2, h: 0.8, c: '#dc2626', el: 0.5 },
  evakuasi: { n: 'Tanda evakuasi', e: '🚨', w: 0.4, d: 0.04, h: 0.2, c: '#16a34a', el: 2.2 },
  titikkumpul: { n: 'Titik kumpul', e: '📍', w: 1.2, d: 0.1, h: 2.2, c: '#16a34a' },
  p3k: { n: 'Kotak P3K', e: '⛑️', w: 0.3, d: 0.12, h: 0.3, c: '#f8fafc', el: 1.4 },
  cctv: { n: 'CCTV', e: '📹', w: 0.15, d: 0.3, h: 0.2, c: '#e2e8f0', el: 2.5 },
  lampuplafon: { n: 'Lampu panel plafon', e: '💡', w: 0.6, d: 0.6, h: 0.04, c: '#f8fafc', el: 2.9 },
  lampumeja: { n: 'Lampu meja', e: '🔦', w: 0.2, d: 0.2, h: 0.4, c: '#fef3c7', el: 0.75 },
  jam: { n: 'Jam dinding', e: '🕒', w: 0.35, d: 0.04, h: 0.35, c: '#f8fafc', el: 2.0 },
  cerminbesar: { n: 'Cermin besar', e: '🪞', w: 0.8, d: 0.04, h: 1.8, c: '#cbd5e1' },
  tirairoller: { n: 'Tirai roller', e: '🪟', w: 1.2, d: 0.05, h: 1.6, c: '#e5e7eb', el: 0.8 },
  potbesar: { n: 'Pot tanaman besar', e: '🪴', w: 0.5, d: 0.5, h: 1.4, c: '#3f8f4f' },
  kotak:   { n: 'Kotak bebas', e: '⬛', w: 1.0, d: 1.0,  h: 1.0,  c: '#8a94a3' }
};

// =====================================================================
//  Furnitur tambahan (dibangun dari kotak/silinder/bola; aman: jika error, tampil sebagai kotak)
// =====================================================================
const EXTRA = {
  mejaL(c) {
    const { o, w, d, h, M, box, woodM, chrome } = c, wd = woodM(o.color, 0.32), mt = M('#1e242c', { metalness: 0.7, roughness: 0.3 }), t = 0.04, a = 0.72;
    box(w, t, a, 0, h - t / 2, -d / 2 + a / 2, wd);
    box(a, t, d - a, w / 2 - a / 2, h - t / 2, -d / 2 + a + (d - a) / 2, wd);
    [[-w / 2 + 0.05, -d / 2 + 0.05], [w / 2 - 0.05, -d / 2 + 0.05], [-w / 2 + 0.05, -d / 2 + a - 0.05], [w / 2 - a + 0.05, -d / 2 + a - 0.05], [w / 2 - 0.05, d / 2 - 0.05], [w / 2 - a + 0.05, d / 2 - 0.05]]
      .forEach(p => box(0.045, h - t, 0.045, p[0], (h - t) / 2, p[1], mt));
    box(0.52, 0.3, 0.02, -w * 0.15, h + 0.17, -d / 2 + 0.2, M('#0f172a', { roughness: 0.25, metalness: 0.5 }));
    box(0.3, 0.01, 0.12, -w * 0.15, h + 0.007, -d / 2 + 0.42, chrome());
  },
  resepsionis(c) {
    const { o, w, d, h, M, box, woodM, brass } = c, wd = woodM(o.color, 0.3), wl = woodM('#f1f5f9', 0.25);
    box(w, h - 0.12, d, 0, (h - 0.12) / 2, 0, wd);
    box(w + 0.06, 0.05, d * 0.62, 0, h - 0.1, d * 0.2 + 0.0, wl);       // meja pelayanan (lebih rendah di sisi depan)
    box(w + 0.08, 0.04, d * 0.45, 0, h - 0.02, -d * 0.27, wl);          // counter atas
    box(w - 0.1, 0.012, 0.01, 0, h - 0.16, d / 2 + 0.002, brass());
    box(0.3, 0.2, 0.02, w * 0.25, h + 0.12, -d * 0.2, M('#0f172a', { roughness: 0.25, metalness: 0.5 }));
  },
  kursitamu(c) {
    const { o, w, d, h, M, box, fabricM, chrome } = c, fm = fabricM(o.color, 0.82);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(q => box(0.025, h * 0.5, 0.025, q[0] * (w / 2 - 0.04), h * 0.25, q[1] * (d / 2 - 0.04), chrome()));
    box(w, 0.07, d, 0, h * 0.5, 0, fm);
    box(w, h * 0.45, 0.06, 0, h * 0.75, -d / 2 + 0.04, fm);
    [-1, 1].forEach(i => box(0.03, 0.2, d * 0.7, i * (w / 2 - 0.015), h * 0.5 + 0.12, 0, chrome()));
  },
  printer(c) {
    const { o, w, d, h, M, box, dark } = c, bm = M(o.color, { roughness: 0.45 });
    box(w, h * 0.62, d, 0, h * 0.31, 0, bm);
    box(w, h * 0.12, d, 0, h * 0.62 + h * 0.06, 0, M('#334155', { roughness: 0.5 }));
    box(w * 0.92, 0.015, d * 0.8, 0, h * 0.74 + 0.01, 0, M('#e2e8f0', { roughness: 0.2 }));
    box(w * 0.92, h * 0.12, d * 0.85, -0.0, h * 0.8 + 0.02, -d * 0.05, bm).rotation.x = -0.02;
    box(0.2, 0.012, 0.1, w * 0.25, h * 0.74, d / 2 - 0.1, M('#0ea5e9', { emissive: 0x0b4d70 }));
    [0.14, 0.3, 0.46].forEach(y => box(w - 0.06, 0.01, 0.01, 0, y * h / 0.62 * 0.62, d / 2 + 0.002, dark()));
  },
  loker(c) {
    const { o, w, d, h, M, box, chrome } = c, bm = M(o.color, { metalness: 0.55, roughness: 0.4 }), n = Math.max(2, Math.round(w / 0.3)), dw = w / n;
    box(w, h, d, 0, h / 2, 0, M(shade(o.color, 0.8), { metalness: 0.5, roughness: 0.5 }));
    for (let i = 0; i < n; i++) {
      const cx = -w / 2 + dw * (i + 0.5);
      box(dw - 0.012, h - 0.12, 0.012, cx, h / 2 + 0.02, d / 2 + 0.006, bm);
      box(0.02, 0.1, 0.014, cx + dw * 0.28, h * 0.6, d / 2 + 0.016, chrome());
      for (let k = 0; k < 3; k++) box(dw * 0.5, 0.008, 0.004, cx, h * 0.86 + k * 0.025, d / 2 + 0.014, M('#1e293b'));
    }
  },
  cubicle(c) {
    const { o, w, d, h, M, box, fabricM, chrome } = c, fm = fabricM(o.color, 0.9);
    box(w, h, d, 0, h / 2, 0, fm);
    box(w + 0.02, 0.03, d + 0.02, 0, h, 0, chrome());
    [-1, 1].forEach(i => box(0.03, h, d + 0.03, i * w / 2, h / 2, 0, chrome()));
    box(0.07, 0.07, d + 0.02, 0, h * 0.62, 0, M('#1e293b'));
  },
  dispenser(c) {
    const { o, w, d, h, M, box, cyl, dark } = c;
    box(w, h * 0.72, d, 0, h * 0.36, 0, M('#f1f5f9', { roughness: 0.3 }));
    cyl(w * 0.4, w * 0.4, h * 0.3, 0, h * 0.72 + h * 0.15, 0, M('#7dd3fc', { transparent: true, opacity: 0.55, roughness: 0.05 }));
    box(0.045, 0.03, 0.04, -0.06, h * 0.5, d / 2 + 0.01, M('#3b82f6'));
    box(0.045, 0.03, 0.04, 0.06, h * 0.5, d / 2 + 0.01, M('#ef4444'));
    box(w * 0.6, 0.02, 0.08, 0, h * 0.34, d / 2, dark());
  },
  proyektor(c) {
    const { o, w, d, h, M, box, cyl, dark } = c;
    cyl(0.03, 0.03, w + 0.1, 0, h + 0.02, 0, dark(), 0, Math.PI / 2);
    box(w, h, 0.012, 0, h / 2, 0, M('#f8fafc', { roughness: 0.55 }));
    box(w + 0.06, 0.03, 0.03, 0, 0.015, 0, dark());
    box(0.3, 0.1, 0.25, 0, h + 0.2, d * 2, M('#e2e8f0', { roughness: 0.3 }));
  },
  sofaL(c) {
    const { o, w, d, h, M, box, sph, cyl, fabricM, woodM } = c, cm = fabricM(o.color, 0.85), am = fabricM(shade(o.color, 0.88), 0.88), lg = woodM('#5c4028', 0.35), sh = h * 0.43, a = 0.9;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(q => cyl(0.028, 0.02, 0.12, q[0] * (w / 2 - 0.1), 0.06, q[1] * (d / 2 - 0.1), lg));
    box(w, sh - 0.12, a, 0, 0.12 + (sh - 0.12) / 2, -d / 2 + a / 2, am);
    box(a, sh - 0.12, d - a, w / 2 - a / 2, 0.12 + (sh - 0.12) / 2, -d / 2 + a + (d - a) / 2, am);
    box(w, h * 0.7, 0.14, 0, 0.12 + h * 0.35, -d / 2 + 0.07, am);
    box(0.14, h * 0.7, d - 0.1, w / 2 - 0.07, 0.12 + h * 0.35, 0.05, am);
    box(0.16, h * 0.42, a, -w / 2 + 0.08, 0.12 + h * 0.21, -d / 2 + a / 2, am);
    const n = Math.round((w - a) / 0.62);
    for (let i = 0; i < n; i++) { const cw = (w - a - 0.16) / n; box(cw - 0.02, 0.13, a - 0.2, -w / 2 + 0.16 + cw * (i + 0.5), sh, -d / 2 + a / 2 + 0.05, cm); sph(cw * 0.46, 0.045, a * 0.4, -w / 2 + 0.16 + cw * (i + 0.5), sh + 0.06, -d / 2 + a / 2 + 0.05, cm); }
    const m = Math.round((d - a) / 0.62);
    for (let i = 0; i < m; i++) { const cl = (d - a) / m; box(a - 0.26, 0.13, cl - 0.02, w / 2 - a / 2 - 0.02, sh, -d / 2 + a + cl * (i + 0.5), cm); }
  },
  sofasingle(c) {
    const { o, w, d, h, M, box, sph, cyl, fabricM, woodM } = c, cm = fabricM(o.color, 0.85), am = fabricM(shade(o.color, 0.88), 0.88), lg = woodM('#5c4028', 0.35), sh = h * 0.45;
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(q => cyl(0.025, 0.018, 0.12, q[0] * (w / 2 - 0.08), 0.06, q[1] * (d / 2 - 0.08), lg));
    box(w, sh - 0.12, d * 0.92, 0, 0.12 + (sh - 0.12) / 2, 0.02, am);
    box(w, h * 0.7, 0.14, 0, 0.12 + h * 0.35, -d / 2 + 0.08, am);
    [-1, 1].forEach(i => box(0.14, h * 0.45, d * 0.9, i * (w / 2 - 0.07), 0.12 + h * 0.225 + 0.05, 0.02, am));
    box(w - 0.3, 0.13, d * 0.78, 0, sh, 0.06, cm);
    sph((w - 0.3) * 0.48, 0.045, d * 0.38, 0, sh + 0.06, 0.06, cm);
    sph((w - 0.3) * 0.47, (h - sh) * 0.5, 0.12, 0, sh + (h - sh) * 0.45, -d / 2 + 0.2, cm).rotation.x = -0.18;
  },
  mejatamu(c) {
    const { o, w, d, h, M, box, woodM, chrome } = c, wd = woodM(o.color, 0.3), t = 0.035;
    box(w, t, d, 0, h - t / 2, 0, wd);
    box(w - 0.18, 0.02, d - 0.18, 0, 0.14, 0, woodM(shade(o.color, 0.8), 0.4));
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(q => box(0.035, h - t, 0.035, q[0] * (w / 2 - 0.06), (h - t) / 2, q[1] * (d / 2 - 0.06), chrome()));
  },
  bufettv(c) {
    const { o, w, d, h, M, box, cyl, woodM, chrome } = c, wd = woodM(o.color, 0.36), wd2 = woodM(shade(o.color, 0.85), 0.4), n = Math.max(2, Math.round(w / 0.6)), dw = (w - 0.04) / n;
    [-1, 1].forEach(ix => [-1, 1].forEach(iz => cyl(0.018, 0.014, 0.12, ix * (w / 2 - 0.1), 0.06, iz * (d / 2 - 0.06), wd2)));
    box(w, h - 0.12, d, 0, 0.12 + (h - 0.12) / 2, 0, wd);
    for (let i = 0; i < n; i++) { const cx = -(w - 0.04) / 2 + dw * (i + 0.5); box(dw - 0.012, h - 0.2, 0.015, cx, 0.12 + (h - 0.12) / 2, d / 2 + 0.007, wd2); box(0.1, 0.012, 0.02, cx, h - 0.1, d / 2 + 0.022, chrome()); }
  },
  kipas(c) {
    const { o, w, d, h, M, box, cyl, sph, dark, chrome } = c;
    cyl(w * 0.4, w * 0.45, 0.04, 0, 0.02, 0, dark());
    cyl(0.02, 0.02, h * 0.65, 0, h * 0.35, 0, chrome());
    cyl(w * 0.5, w * 0.5, 0.04, 0, h * 0.85, 0, M(o.color, { transparent: true, opacity: 0.35, roughness: 0.3 }), Math.PI / 2, 0);
    cyl(w * 0.5, w * 0.5, 0.012, 0, h * 0.85, 0.06, chrome(), Math.PI / 2, 0);
    cyl(0.05, 0.05, 0.08, 0, h * 0.85, -0.03, dark(), Math.PI / 2, 0);
    for (let i = 0; i < 3; i++) { const b = box(0.06, w * 0.4, 0.008, 0, h * 0.85, 0.02, M('#cbd5e1', { roughness: 0.4 })); b.rotation.z = i * Math.PI * 2 / 3; }
  },
  raksepatu(c) {
    const { o, w, d, h, M, box, woodM } = c, wd = woodM(o.color, 0.4), n = 4;
    box(0.02, h, d, -w / 2 + 0.01, h / 2, 0, wd); box(0.02, h, d, w / 2 - 0.01, h / 2, 0, wd); box(w, h, 0.01, 0, h / 2, -d / 2 + 0.005, wd);
    for (let i = 0; i < n; i++) {
      const y = 0.05 + i * (h - 0.06) / (n - 1) * 0.92;
      box(w - 0.04, 0.02, d, 0, y, 0, wd);
      for (let k = 0; k < 3; k++) box(0.1, 0.07, d * 0.6, -w / 2 + 0.17 + k * (w - 0.3) / 3, y + 0.045, 0, M(['#1f2937', '#7c2d12', '#e5e7eb'][(i + k) % 3], { roughness: 0.6 }));
    }
  },
  kasursingle(c) {
    const { o, w, d, h, M, box, sph, fabricM, woodM } = c, wd = woodM('#7c5a3a', 0.4), cl = fabricM(o.color, 0.9);
    box(w + 0.08, h * 0.35, d + 0.06, 0, h * 0.175, 0, wd);
    box(w, h * 0.35, d - 0.1, 0, h * 0.35 + h * 0.175, 0.03, fabricM('#f8fafc', 0.95));
    box(w + 0.01, 0.08, d * 0.62, 0, h * 0.7 + 0.02, d * 0.17, cl);
    box(w + 0.08, h * 1.55, 0.06, 0, h * 0.78, -d / 2 - 0.0, wd);
    sph(w * 0.34, 0.07, 0.2, 0, h * 0.7 + 0.04, -d / 2 + 0.3, fabricM('#ffffff', 0.9));
  },
  kasursusun(c) {
    const { o, w, d, h, M, box, sph, fabricM, woodM } = c, wd = woodM('#7c5a3a', 0.4), cl = fabricM(o.color, 0.9), pil = fabricM('#ffffff', 0.9);
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(q => box(0.07, h, 0.07, q[0] * (w / 2 - 0.035), h / 2, q[1] * (d / 2 - 0.035), wd));
    [0.3, 1.1].forEach((y, i) => {
      box(w, 0.05, d, 0, y, 0, wd);
      box(w - 0.08, 0.14, d - 0.1, 0, y + 0.095, 0, fabricM('#f8fafc', 0.95));
      box(w - 0.07, 0.06, d * 0.6, 0, y + 0.18, d * 0.18, cl);
      sph(w * 0.3, 0.06, 0.18, 0, y + 0.2, -d / 2 + 0.28, pil);
    });
    box(w, 0.2, 0.03, 0, 1.1 + 0.25, d / 2 - 0.02, wd);
    for (let i = 0; i < 5; i++) box(0.04, 0.03, 0.06, w / 2 - 0.08, 0.3 + i * 0.17, d / 2 + 0.02, wd);
  },
  lemaripakaian(c) {
    const { o, w, d, h, M, box, woodM, brass } = c, wd = woodM(o.color, 0.36), wd2 = woodM(shade(o.color, 1.12), 0.3), n = Math.max(2, Math.round(w / 0.62)), dw = (w - 0.04) / n;
    box(w, h - 0.08, d, 0, 0.08 + (h - 0.08) / 2, 0, wd);
    box(w + 0.02, 0.06, d + 0.02, 0, 0.03, 0, woodM('#3f2d1d', 0.5));
    for (let i = 0; i < n; i++) { const cx = -(w - 0.04) / 2 + dw * (i + 0.5); box(dw - 0.01, h - 0.2, 0.018, cx, 0.1 + (h - 0.2) / 2, d / 2 + 0.009, wd2); box(0.02, 0.22, 0.02, cx + (i % 2 ? -1 : 1) * (dw / 2 - 0.05), h * 0.5, d / 2 + 0.028, brass()); }
  },
  mejarias(c) {
    const { o, w, d, h, M, box, woodM, brass, chrome } = c, wd = woodM(o.color, 0.3), top = 0.75;
    box(w, 0.035, d, 0, top - 0.0175, 0, wd);
    [-1, 1].forEach(i => box(0.04, top - 0.035, 0.04, i * (w / 2 - 0.04), (top - 0.035) / 2, d / 2 - 0.04, wd));
    box(w * 0.34, 0.4, d - 0.05, w / 2 - w * 0.17 - 0.02, top - 0.24, 0, wd);
    [0.1, -0.1].forEach(dy => box(0.08, 0.012, 0.02, w / 2 - w * 0.17 - 0.02, top - 0.2 + dy, d / 2 + 0.01, brass()));
    box(w * 0.78, h - top - 0.1, 0.02, 0, top + (h - top) / 2, -d / 2 + 0.03, chrome());
    box(w * 0.78 + 0.05, h - top - 0.05, 0.015, 0, top + (h - top) / 2, -d / 2 + 0.018, wd);
  },
  mejabelajar(c) {
    const { o, w, d, h, M, box, woodM, chrome } = c, wd = woodM(o.color, 0.34), mt = M('#1e242c', { metalness: 0.7, roughness: 0.3 }), t = 0.035;
    box(w, t, d, 0, h - t / 2, 0, wd);
    [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(q => box(0.04, h - t, 0.04, q[0] * (w / 2 - 0.04), (h - t) / 2, q[1] * (d / 2 - 0.04), mt));
    box(w - 0.1, 0.02, d * 0.35, 0, h + 0.4, -d / 2 + d * 0.17, wd);
    [-1, 1].forEach(i => box(0.02, 0.4, d * 0.35, i * (w / 2 - 0.06), h + 0.2, -d / 2 + d * 0.17, wd));
    box(0.3, 0.02, 0.2, -w * 0.2, h + 0.011, d * 0.1, M('#e2e8f0')); box(0.25, 0.02, 0.18, w * 0.2, h + 0.011, d * 0.12, M('#2563eb'));
  },
  island(c) {
    const { o, w, d, h, M, box, woodM, chrome } = c, bm = M(o.color, { roughness: 0.4 }), st = M('#f1f5f9', { roughness: 0.12, metalness: 0.1 });
    box(w - 0.3, h - 0.05, d - 0.3, -0.0, (h - 0.05) / 2, -0.12, bm);
    box(w, 0.05, d, 0, h - 0.025, 0, st);
    box(w - 0.4, 0.02, 0.01, 0, 0.12, -d / 2 + 0.17, M('#27303f'));
    for (let i = -1; i <= 1; i++) box(0.015, 0.2, 0.02, i * w * 0.28, h - 0.22, d / 2 - 0.14, chrome());
  },
  kompor(c) {
    const { o, w, d, h, M, box, cyl, dark, chrome } = c;
    box(w, h - 0.04, d, 0, (h - 0.04) / 2, 0, M(o.color, { roughness: 0.4 }));
    box(w + 0.02, 0.04, d + 0.02, 0, h - 0.02, 0, M('#1f2937', { roughness: 0.15, metalness: 0.4 }));
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(q => { cyl(0.07, 0.07, 0.012, q[0] * w * 0.22, h + 0.006, q[1] * d * 0.22, dark()); cyl(0.03, 0.03, 0.016, q[0] * w * 0.22, h + 0.008, q[1] * d * 0.22, M('#ef4444', { emissive: 0x330000 })); });
    box(w - 0.1, 0.35, 0.012, 0, h * 0.5, d / 2 + 0.006, M('#e2e8f0', { metalness: 0.6, roughness: 0.2 }));
    box(w - 0.2, 0.012, 0.02, 0, h * 0.78, d / 2 + 0.02, chrome());
  },
  microwave(c) {
    const { o, w, d, h, M, box, dark, chrome } = c;
    box(w, h, d, 0, h / 2, 0, M(o.color, { metalness: 0.5, roughness: 0.3 }));
    box(w * 0.68, h * 0.78, 0.01, -w * 0.12, h / 2, d / 2 + 0.004, M('#0f172a', { roughness: 0.1, metalness: 0.4 }));
    box(0.07, h * 0.7, 0.014, w * 0.37, h / 2, d / 2 + 0.006, dark());
    box(0.012, h * 0.6, 0.02, w * 0.4 - 0.12, h * 0.5, d / 2 + 0.014, chrome());
  },
  rakpiring(c) {
    const { o, w, d, h, M, box, cyl, chrome } = c, n = Math.round(w / 0.1);
    box(w, 0.02, d, 0, 0.01, 0, chrome()); box(w, 0.02, d, 0, h - 0.01, 0, chrome());
    [-1, 1].forEach(i => box(0.02, h, d, i * (w / 2 - 0.01), h / 2, 0, chrome()));
    for (let i = 1; i < n; i++) { const x = -w / 2 + i * w / n; box(0.01, h * 0.7, 0.01, x, h * 0.5, d * 0.1, chrome()); cyl(h * 0.3, h * 0.3, 0.012, x + 0.04, h * 0.52, 0, M('#f8fafc', { roughness: 0.15 }), 0, Math.PI / 2).scale.z = 0.35; }
  },
  kursibar(c) {
    const { o, w, d, h, M, box, cyl, chrome, fabricM } = c;
    cyl(0.022, 0.022, h * 0.9, 0, h * 0.45, 0, chrome());
    cyl(w * 0.45, w * 0.45, 0.012, 0, 0.006, 0, chrome());
    cyl(w * 0.45, w * 0.45, 0.06, 0, h * 0.9 + 0.03, 0, fabricM(o.color, 0.7));
    cyl(w * 0.3, w * 0.3, 0.012, 0, h * 0.35, 0, chrome());
  },
  mejabar(c) {
    const { o, w, d, h, M, box, cyl, woodM, chrome } = c;
    box(w, 0.045, d, 0, h - 0.0225, 0, woodM(o.color, 0.25));
    box(w - 0.1, h - 0.05, 0.03, 0, (h - 0.05) / 2, -d / 2 + 0.05, woodM(shade(o.color, 0.8), 0.4));
    [-1, 1].forEach(i => box(0.04, h - 0.05, d - 0.1, i * (w / 2 - 0.04), (h - 0.05) / 2, 0, woodM(shade(o.color, 0.8), 0.4)));
    cyl(0.02, 0.02, w - 0.1, 0, 0.2, d / 2 - 0.05, chrome(), 0, Math.PI / 2);
  },
  wastafelganda(c) {
    const { o, w, d, h, M, box, cyl, woodM, chrome } = c, st = M('#f8fafc', { roughness: 0.1 });
    box(w, h - 0.05, d, 0, (h - 0.05) / 2, 0, woodM(o.color, 0.4));
    box(w, 0.04, d + 0.02, 0, h - 0.02, 0, M('#e2e8f0', { roughness: 0.1 }));
    [-1, 1].forEach(i => { box(0.42, 0.012, d * 0.7, i * w * 0.25, h + 0.002, 0.0, st); cyl(0.012, 0.012, 0.18, i * w * 0.25, h + 0.09, -d / 2 + 0.07, chrome()); box(0.012, 0.012, 0.1, i * w * 0.25, h + 0.17, -d / 2 + 0.11, chrome()); });
  },
  urinoir(c) {
    const { o, w, d, h, M, box, sph, chrome } = c, pm = M(o.color, { roughness: 0.1 });
    box(w, h, 0.05, 0, h / 2, -d / 2 + 0.025, pm);
    sph(w * 0.5, h * 0.45, d * 0.5, 0, h * 0.45, -d / 2 + 0.2, pm);
    box(0.06, 0.06, 0.03, 0, h + 0.04, -d / 2 + 0.03, chrome());
  },
  cermin(c) {
    const { o, w, d, h, M, box, chrome } = c;
    box(w, h, d, 0, h / 2, 0, chrome());
    box(w - 0.06, h - 0.06, 0.006, 0, h / 2, d / 2 + 0.0005, M('#dbeafe', { metalness: 0.95, roughness: 0.04, envMapIntensity: 1.6 }));
  },
  waterheater(c) {
    const { o, w, d, h, M, box, cyl, chrome } = c;
    cyl(w * 0.5, w * 0.5, h, 0, h / 2, 0, M(o.color, { roughness: 0.35 }));
    cyl(w * 0.5, w * 0.5, 0.02, 0, h + 0.01, 0, chrome());
    box(0.07, 0.04, 0.02, 0, h * 0.7, w * 0.5, M('#22c55e', { emissive: 0x0f5a2a }));
    [-0.06, 0.06].forEach(x => cyl(0.012, 0.012, 0.08, x, -0.02, 0, chrome()));
  },
  jemuran(c) {
    const { o, w, d, h, M, box, cyl, chrome, fabricM } = c;
    [-1, 1].forEach(i => { box(0.025, h, 0.025, i * (w / 2 - 0.02), h / 2, 0, chrome()); box(0.025, 0.025, d, i * (w / 2 - 0.02), 0.02, 0, chrome()); });
    cyl(0.012, 0.012, w, 0, h - 0.02, 0, chrome(), 0, Math.PI / 2);
    cyl(0.012, 0.012, w, 0, h * 0.78, 0, chrome(), 0, Math.PI / 2);
    ['#60a5fa', '#f472b6', '#facc15', '#e5e7eb', '#34d399'].forEach((cl, i) => box(0.2, 0.5 - (i % 2) * 0.12, 0.012, -w / 2 + 0.2 + i * (w - 0.3) / 5, h - 0.28 - (i % 2) * 0.06, 0, fabricM(cl, 0.9)));
  },
  rakdisplay(c) {
    const { o, w, d, h, M, box, woodM } = c, wd = woodM(o.color, 0.4), n = 4, pal = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7'];
    box(0.03, h, d, -w / 2 + 0.015, h / 2, 0, wd); box(0.03, h, d, w / 2 - 0.015, h / 2, 0, wd); box(w, h, 0.02, 0, h / 2, -d / 2 + 0.01, wd);
    for (let i = 0; i < n; i++) {
      const y = 0.08 + i * (h - 0.1) / (n - 1);
      box(w - 0.04, 0.03, d, 0, y, 0, wd);
      for (let k = 0; k < Math.floor(w / 0.16); k++) box(0.1, 0.12, d * 0.6, -w / 2 + 0.12 + k * 0.16, y + 0.075, 0, M(pal[(i + k) % pal.length], { roughness: 0.6 }));
    }
  },
  gondola(c) {
    const { o, w, d, h, M, box, woodM, chrome } = c, mt = M(o.color, { metalness: 0.5, roughness: 0.4 }), pal = ['#ef4444', '#3b82f6', '#22c55e', '#f59e0b', '#a855f7', '#14b8a6'];
    box(w, 0.12, d, 0, 0.06, 0, mt);
    box(w, h - 0.15, 0.04, 0, 0.12 + (h - 0.15) / 2, 0, mt);
    [-1, 1].forEach(i => box(0.04, h - 0.1, d, i * (w / 2 - 0.02), h / 2, 0, mt));
    for (let i = 0; i < 4; i++) {
      const y = 0.3 + i * (h - 0.5) / 3;
      [-1, 1].forEach(s => { box(w - 0.1, 0.02, d * 0.46, 0, y, s * d * 0.25, chrome()); for (let k = 0; k < Math.floor((w - 0.2) / 0.17); k++) box(0.11, 0.15, d * 0.3, -w / 2 + 0.16 + k * 0.17, y + 0.085, s * d * 0.25, M(pal[(i * 3 + k + (s > 0 ? 2 : 0)) % pal.length], { roughness: 0.55 })); });
    }
    box(w, 0.05, d, 0, h, 0, mt);
  },
  rakpakaian(c) {
    const { o, w, d, h, M, box, cyl, chrome, fabricM } = c, pal = ['#1d4ed8', '#be185d', '#e5e7eb', '#15803d', '#111827', '#b45309'];
    box(w, 0.025, d, 0, 0.0125, 0, chrome());
    [-1, 1].forEach(i => box(0.025, h, 0.025, i * (w / 2 - 0.02), h / 2, 0, chrome()));
    cyl(0.014, 0.014, w, 0, h, 0, chrome(), 0, Math.PI / 2);
    for (let k = 0; k < Math.floor((w - 0.1) / 0.07); k++) box(0.04, 0.6 + (k % 3) * 0.06, 0.16, -w / 2 + 0.08 + k * 0.07, h - 0.34 - (k % 3) * 0.03, 0, fabricM(pal[k % pal.length], 0.9));
  },
  kasir(c) {
    const { o, w, d, h, M, box, woodM, chrome } = c, wd = woodM(o.color, 0.3);
    box(w, h - 0.08, d, 0, (h - 0.08) / 2, 0, wd);
    box(w + 0.04, 0.05, d + 0.04, 0, h - 0.04, 0, M('#e2e8f0', { roughness: 0.15 }));
    box(0.3, 0.1, 0.28, -w * 0.25, h + 0.05, -0.02, M('#1f2937', { roughness: 0.3, metalness: 0.4 }));
    box(0.2, 0.15, 0.02, -w * 0.25, h + 0.17, -0.06, M('#0f172a', { roughness: 0.2 })).rotation.x = -0.2;
    box(0.2, 0.012, 0.15, w * 0.15, h + 0.007, 0.0, chrome());
  },
  forklift(c) {
    const { o, w, d, h, M, box, cyl, dark, chrome } = c, bm = M(o.color, { roughness: 0.4, metalness: 0.2 }), bk = M('#111827', { roughness: 0.8 });
    box(w, 0.7, d * 0.55, 0, 0.55, -d * 0.12, bm);
    box(w * 0.9, 0.2, d * 0.2, 0, 0.35, -d * 0.43, M('#374151', { metalness: 0.5 }));     // counterweight
    [-1, 1].forEach(i => { box(0.06, h - 0.9, 0.06, i * (w / 2 - 0.1), 0.9 + (h - 0.9) / 2, d * 0.02, dark()); box(0.06, h - 0.9, 0.06, i * (w / 2 - 0.1), 0.9 + (h - 0.9) / 2, -d * 0.3, dark()); });
    box(w - 0.1, 0.05, d * 0.35, 0, h, -d * 0.14, dark());
    box(0.5, 0.08, 0.45, 0, 1.0, -d * 0.2, M('#1f2937', { roughness: 0.9 }));
    [-1, 1].forEach(i => { box(0.08, h * 0.85, 0.05, i * 0.22, h * 0.425, d * 0.2, dark()); box(0.1, 0.06, d * 0.3, i * 0.22, 0.06, d * 0.36, chrome()); });
    box(w * 0.7, 0.1, 0.08, 0, 0.5, d * 0.22, dark());
    [[-1, 1], [1, 1]].forEach(q => cyl(0.26, 0.26, 0.2, q[0] * (w / 2 - 0.05), 0.26, d * 0.12, bk, 0, Math.PI / 2));
    [[-1, -1], [1, -1]].forEach(q => cyl(0.22, 0.22, 0.16, q[0] * (w / 2 - 0.05), 0.22, -d * 0.35, bk, 0, Math.PI / 2));
    box(0.1, 0.1, 0.1, 0, h + 0.07, -d * 0.14, M('#f59e0b', { emissive: 0x7a4a00 }));
  },
  troli(c) {
    const { o, w, d, h, M, box, cyl, chrome } = c, bk = M('#111827', { roughness: 0.8 });
    box(w, 0.04, d * 0.85, 0, 0.18, d * 0.07, M(o.color, { roughness: 0.4, metalness: 0.4 }));
    box(0.03, h - 0.2, 0.03, -w / 2 + 0.05, 0.2 + (h - 0.2) / 2, -d / 2 + 0.1, chrome());
    box(0.03, h - 0.2, 0.03, w / 2 - 0.05, 0.2 + (h - 0.2) / 2, -d / 2 + 0.1, chrome());
    box(w - 0.04, 0.03, 0.03, 0, h, -d / 2 + 0.1, chrome());
    [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(q => cyl(0.08, 0.08, 0.04, q[0] * (w / 2 - 0.06), 0.08, q[1] * (d / 2 - 0.1), bk, 0, Math.PI / 2));
  },
  drum(c) {
    const { o, w, d, h, M, cyl } = c, bm = M(o.color, { roughness: 0.35, metalness: 0.5 });
    cyl(w / 2, w / 2, h, 0, h / 2, 0, bm);
    [0.15, 0.5, 0.85].forEach(f => cyl(w / 2 + 0.008, w / 2 + 0.008, 0.025, 0, h * f, 0, M(shade(o.color, 0.7), { roughness: 0.4, metalness: 0.5 })));
    cyl(w * 0.45, w * 0.45, 0.012, 0, h + 0.006, 0, M('#94a3b8', { metalness: 0.7, roughness: 0.35 }));
    cyl(0.03, 0.03, 0.02, w * 0.22, h + 0.02, 0, M('#1f2937'));
  },
  kontainer(c) {
    const { o, w, d, h, M, box, chrome } = c, bm = M(o.color, { roughness: 0.55, metalness: 0.4 }), dk = M(shade(o.color, 0.75), { roughness: 0.6, metalness: 0.4 });
    box(w, h, d, 0, h / 2, 0, bm);
    for (let i = 0; i < Math.floor(d / 0.22); i++) { const z = -d / 2 + 0.2 + i * 0.22; [-1, 1].forEach(s => box(0.03, h - 0.2, 0.09, s * (w / 2 + 0.008), h / 2, z, dk)); }
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(q => { box(0.16, 0.16, 0.16, q[0] * (w / 2 - 0.08), q[1] > 0 ? h - 0.08 : 0.08, d / 2 - 0.08 * 0 - 0.08, dk); box(0.16, 0.16, 0.16, q[0] * (w / 2 - 0.08), q[1] > 0 ? h - 0.08 : 0.08, -d / 2 + 0.08, dk); });
    [-1, 1].forEach(s => { box(w / 2 - 0.05, h - 0.3, 0.02, s * w / 4, h / 2, d / 2 + 0.012, dk); [-0.12, 0.12].forEach(x => box(0.03, h - 0.15, 0.03, s * w / 4 + x, h / 2, d / 2 + 0.035, chrome())); });
  },
  dock(c) {
    const { o, w, d, h, M, box, dark } = c, cn = M(o.color, { roughness: 0.85 });
    box(w, h, d * 0.7, 0, h / 2, -d * 0.15, cn);
    box(w, 0.06, d * 0.7, 0, h + 0.03, -d * 0.15, M('#64748b', { roughness: 0.6, metalness: 0.4 }));
    box(w * 0.7, 0.05, d * 0.3, 0, h * 0.85, d * 0.35, M('#facc15', { roughness: 0.6, metalness: 0.4 })).rotation.x = 0.28;
    [-1, 1].forEach(s => box(0.25, 0.4, 0.15, s * (w / 2 - 0.2), h * 0.5, d * 0.5 - 0.08, dark()));
    for (let i = 0; i < 8; i++) { const b = box(0.08, 0.02, 0.2, -w / 2 + 0.2 + i * (w - 0.4) / 7, h + 0.065, d * 0.15, M(i % 2 ? '#facc15' : '#111827')); }
  },
  tanggaputar(c) {
    const { o, w, d, h, M, box, cyl, chrome, woodM } = c, n = 15, r = Math.min(w, d) / 2 - 0.05, wd = woodM(o.color, 0.4);
    cyl(0.07, 0.07, h, 0, h / 2, 0, chrome());
    for (let i = 0; i < n; i++) {
      const a = i * Math.PI * 1.9 / n, st = box(r, 0.045, 0.34, Math.cos(a) * r / 2, 0.2 + i * (h - 0.25) / n, Math.sin(a) * r / 2, wd);
      st.rotation.y = -a;
      cyl(0.012, 0.012, 0.9, Math.cos(a) * (r - 0.02), 0.2 + i * (h - 0.25) / n + 0.45, Math.sin(a) * (r - 0.02), chrome());
    }
  },
  ramp(c) {
    const { o, w, d, h, M, box } = c, L = Math.hypot(d, h), th = Math.atan2(h, d), cn = M(o.color, { roughness: 0.85 });
    box(w, 0.06, L, 0, h / 2, 0, cn).rotation.x = th;
    [-1, 1].forEach(s => box(0.05, 0.9, L, s * (w / 2 - 0.025), h / 2 + 0.45, 0, M('#facc15', { roughness: 0.5, metalness: 0.4 })).rotation.x = th);
    [-1, 1].forEach(s => box(0.06, h, 0.06, s * (w / 2 - 0.03), h / 2, -d / 2 + 0.03, M('#64748b')));
  },
  kolombulat(c) {
    const { o, w, d, h, M, cyl } = c, pm = M(o.color, { roughness: 0.55 }), tm = M(shade(o.color, 0.88), { roughness: 0.45 });
    cyl(w / 2 + 0.03, w / 2 + 0.03, 0.12, 0, 0.06, 0, tm);
    cyl(w / 2, w / 2, h - 0.22, 0, h / 2, 0, pm);
    cyl(w / 2 + 0.03, w / 2 + 0.03, 0.1, 0, h - 0.05, 0, tm);
  },
  lift(c) {
    const { o, w, d, h, M, box, chrome, dark } = c, bm = M(o.color, { roughness: 0.4, metalness: 0.3 }), gl = M('#bfe6ff', { transparent: true, opacity: 0.3, roughness: 0.05 });
    box(w, 0.1, d, 0, 0.05, 0, dark()); box(w, 0.1, d, 0, h - 0.05, 0, dark());
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(q => box(0.1, h, 0.1, q[0] * (w / 2 - 0.05), h / 2, q[1] * (d / 2 - 0.05), bm));
    box(w - 0.1, h - 0.2, 0.04, 0, h / 2, -d / 2 + 0.02, gl);
    [-1, 1].forEach(s => box(0.04, h - 0.2, d - 0.1, s * (w / 2 - 0.02), h / 2, 0, gl));
    [-1, 1].forEach(s => box((w - 0.2) / 2 - 0.01, h - 0.3, 0.03, s * (w - 0.2) / 4, h / 2 - 0.05, d / 2 - 0.02, chrome()));
    box(0.08, 0.16, 0.02, w / 2 + 0.0, h * 0.45, d / 2 + 0.02, M('#0f172a')); box(0.03, 0.03, 0.02, w / 2, h * 0.45 + 0.03, d / 2 + 0.035, M('#22c55e', { emissive: 0x0f5a2a }));
  },
  eskalator(c) {
    const { o, w, d, h, M, box, chrome, dark } = c, L = Math.hypot(d, h), th = Math.atan2(h, d), n = Math.round(d / 0.3);
    box(w, 0.25, L, 0, h / 2 - 0.15, 0, M(o.color, { roughness: 0.4, metalness: 0.5 })).rotation.x = th;
    for (let i = 0; i < n; i++) box(w - 0.3, 0.04, 0.3, 0, 0.1 + (i + 0.5) * (h - 0.2) / n, d / 2 - (i + 0.5) * d / n, dark());
    [-1, 1].forEach(s => {
      box(0.12, 0.9, L, s * (w / 2 - 0.06), h / 2 + 0.3, 0, M('#cbd5e1', { transparent: true, opacity: 0.45, roughness: 0.1 })).rotation.x = th;
      box(0.1, 0.06, L, s * (w / 2 - 0.06), h / 2 + 0.78, 0, dark()).rotation.x = th;
    });
  },
  pagar(c) {
    const { o, w, d, h, M, box, cyl, chrome } = c, n = Math.max(2, Math.round(w / 0.9)), pm = M(o.color, { metalness: 0.7, roughness: 0.3 });
    for (let i = 0; i <= n; i++) box(0.05, h, 0.05, -w / 2 + i * w / n, h / 2, 0, pm);
    [h - 0.03, h * 0.55, 0.12].forEach(y => cyl(0.02, 0.02, w, 0, y, 0, pm, 0, Math.PI / 2));
    for (let i = 0; i < Math.floor(w / 0.12); i++) box(0.012, h * 0.5, 0.012, -w / 2 + 0.06 + i * 0.12, h * 0.32, 0, pm);
  },
  pohon(c) {
    const { o, w, d, h, M, cyl, sph, woodM } = c;
    cyl(w * 0.05, w * 0.08, h * 0.5, 0, h * 0.25, 0, woodM('#6b4a2b', 0.8));
    sph(w * 0.5, h * 0.2, d * 0.5, 0, h * 0.62, 0, M(o.color, { roughness: 0.85 }));
    sph(w * 0.38, h * 0.16, d * 0.38, w * 0.12, h * 0.8, d * 0.05, M(shade(o.color, 1.12), { roughness: 0.85 }));
    sph(w * 0.3, h * 0.12, d * 0.3, -w * 0.14, h * 0.9, -d * 0.06, M(shade(o.color, 0.9), { roughness: 0.85 }));
  },
  paving(c) {
    const { o, w, d, h, M, box } = c, pm = M(o.color, { roughness: 0.95 });
    box(w, h, d, 0, h / 2, 0, pm);
    const gx = Math.max(1, Math.round(w / 0.6)), gz = Math.max(1, Math.round(d / 0.6)), ln = M(shade(o.color, 0.75), { roughness: 1 });
    for (let i = 1; i < gx; i++) box(0.012, h + 0.002, d, -w / 2 + i * w / gx, h / 2, 0, ln);
    for (let i = 1; i < gz; i++) box(w, h + 0.002, 0.012, 0, h / 2, -d / 2 + i * d / gz, ln);
  },
  carport(c) {
    const { o, w, d, h, M, box } = c, mt = M('#374151', { metalness: 0.6, roughness: 0.4 });
    [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(q => box(0.12, h, 0.12, q[0] * (w / 2 - 0.08), h / 2, q[1] * (d / 2 - 0.08), mt));
    box(w + 0.3, 0.06, d + 0.3, 0, h + 0.03, 0, M(o.color, { transparent: true, opacity: 0.55, roughness: 0.2 }));
    [-1, 1].forEach(s => box(0.1, 0.12, d + 0.3, s * w / 2, h - 0.04, 0, mt));
  },
  gerbang(c) {
    const { o, w, d, h, M, box, cyl, chrome } = c, pm = M(o.color, { metalness: 0.6, roughness: 0.35 });
    [-1, 1].forEach(s => { box(0.12, h + 0.2, 0.12, s * (w / 2 + 0.06), (h + 0.2) / 2, 0, M('#6b7280', { roughness: 0.8 })); });
    [-1, 1].forEach(s => {
      box(w / 2 - 0.04, 0.06, d, s * w / 4, 0.25, 0, pm); box(w / 2 - 0.04, 0.06, d, s * w / 4, h - 0.1, 0, pm);
      for (let i = 0; i < Math.floor(w / 2 / 0.14); i++) box(0.03, h - 0.3, 0.03, s * (0.1 + i * 0.14), h / 2 + 0.05, 0, pm);
    });
  },
  kolam(c) {
    const { o, w, d, h, M, box } = c;
    box(w, h, d, 0, h / 2, 0, M('#e2e8f0', { roughness: 0.6 }));
    box(w - 0.5, 0.02, d - 0.5, 0, h + 0.002, 0, M(o.color, { roughness: 0.04, metalness: 0.15, transparent: true, opacity: 0.9, envMapIntensity: 1.4 }));
    box(w - 0.6, 0.01, d - 0.6, 0, h * 0.4, 0, M(shade(o.color, 0.7), { roughness: 0.3 }));
  },
  taman(c) {
    const { o, w, d, h, M, box, sph } = c;
    box(w, h * 0.6, d, 0, h * 0.3, 0, M('#6b4f35', { roughness: 0.95 }));
    box(w - 0.08, h * 0.45, d - 0.08, 0, h * 0.62, 0, M(o.color, { roughness: 0.95 }));
    [[0.2, 0.2, 0.28], [-0.25, -0.1, 0.22], [0.0, -0.3, 0.2], [-0.3, 0.3, 0.18]].forEach((p, i) => sph(w * p[2], h * 0.9, d * p[2], w * p[0], h + 0.05, d * p[1], M(['#16a34a', '#22c55e', '#15803d', '#4ade80'][i], { roughness: 0.85 })));
  },
  parkirmobil(c) {
    const { o, w, d, h, M, box } = c, ln = M('#f8fafc', { roughness: 0.7 });
    box(w, h, d, 0, h / 2, 0, M(o.color, { roughness: 0.95 }));
    box(0.1, h + 0.004, d, -w / 2 + 0.05, h / 2, 0, ln); box(0.1, h + 0.004, d, w / 2 - 0.05, h / 2, 0, ln); box(w, h + 0.004, 0.1, 0, h / 2, -d / 2 + 0.05, ln);
  },
  parkirmotor(c) {
    const { o, w, d, h, M, box } = c, ln = M('#f8fafc', { roughness: 0.7 });
    box(w, h, d, 0, h / 2, 0, M(o.color, { roughness: 0.95 }));
    box(0.07, h + 0.004, d, -w / 2 + 0.035, h / 2, 0, ln); box(0.07, h + 0.004, d, w / 2 - 0.035, h / 2, 0, ln); box(w, h + 0.004, 0.07, 0, h / 2, -d / 2 + 0.035, ln);
  },
  apar(c) {
    const { o, w, d, h, M, box, cyl, dark } = c;
    cyl(w * 0.42, w * 0.42, h * 0.78, 0, h * 0.39, 0, M(o.color, { roughness: 0.3, metalness: 0.3 }));
    cyl(w * 0.15, w * 0.3, h * 0.1, 0, h * 0.83, 0, dark());
    box(0.1, 0.02, 0.04, 0.03, h * 0.93, 0, dark());
    box(0.03, 0.03, 0.12, w * 0.18, h * 0.82, w * 0.12, dark());
    cyl(w * 0.4, w * 0.4, 0.14, 0, h * 0.45, 0, M('#f8fafc', { roughness: 0.5 }));
  },
  hydrant(c) {
    const { o, w, d, h, M, box, chrome } = c;
    box(w, h, d, 0, h / 2, 0, M(o.color, { roughness: 0.4, metalness: 0.2 }));
    box(w - 0.1, h - 0.1, 0.01, 0, h / 2, d / 2 + 0.003, M('#7f1d1d', { roughness: 0.4 }));
    box(w - 0.2, h * 0.5, 0.008, 0, h * 0.55, d / 2 + 0.01, M('#bfe6ff', { transparent: true, opacity: 0.4, roughness: 0.05 }));
    box(0.03, 0.12, 0.015, w * 0.35, h * 0.3, d / 2 + 0.014, chrome());
  },
  evakuasi(c) {
    const { o, w, d, h, M, box } = c;
    box(w, h, d, 0, h / 2, 0, M(o.color, { emissive: 0x0a4d1f, roughness: 0.4 }));
    box(w - 0.04, h - 0.04, 0.004, 0, h / 2, d / 2 + 0.001, M('#16a34a', { emissive: 0x15803d, emissiveIntensity: 0.7, roughness: 0.3 }));
    box(w * 0.25, h * 0.2, 0.004, -w * 0.2, h / 2, d / 2 + 0.004, M('#f8fafc', { emissive: 0xffffff, emissiveIntensity: 0.6 }));
    box(w * 0.38, h * 0.1, 0.004, w * 0.14, h / 2, d / 2 + 0.004, M('#f8fafc', { emissive: 0xffffff, emissiveIntensity: 0.6 }));
  },
  titikkumpul(c) {
    const { o, w, d, h, M, box, cyl, chrome } = c;
    [-1, 1].forEach(s => cyl(0.03, 0.03, h, s * (w / 2 - 0.1), h / 2, 0, chrome()));
    box(w, h * 0.55, 0.04, 0, h * 0.68, 0, M(o.color, { roughness: 0.4 }));
    box(w - 0.1, h * 0.55 - 0.1, 0.006, 0, h * 0.68, 0.022, M('#16a34a', { emissive: 0x15803d, emissiveIntensity: 0.4 }));
    box(w * 0.5, 0.08, 0.006, 0, h * 0.68, 0.027, M('#f8fafc'));
    box(0.08, h * 0.3, 0.006, 0, h * 0.68, 0.027, M('#f8fafc'));
  },
  p3k(c) {
    const { o, w, d, h, M, box } = c;
    box(w, h, d, 0, h / 2, 0, M(o.color, { roughness: 0.4 }));
    box(w * 0.5, h * 0.16, 0.006, 0, h / 2, d / 2 + 0.002, M('#16a34a', { emissive: 0x15803d, emissiveIntensity: 0.5 }));
    box(w * 0.16, h * 0.5, 0.006, 0, h / 2, d / 2 + 0.002, M('#16a34a', { emissive: 0x15803d, emissiveIntensity: 0.5 }));
  },
  cctv(c) {
    const { o, w, d, h, M, box, cyl, dark } = c;
    box(0.06, 0.06, 0.06, 0, h - 0.03, -0.0, M('#e2e8f0', { roughness: 0.4 }));
    const b = cyl(0.045, 0.045, 0.2, 0, h * 0.5, 0.05, M(o.color, { roughness: 0.35 }), Math.PI / 2 + 0.3, 0);
    cyl(0.04, 0.04, 0.01, 0, h * 0.4, 0.16, dark(), Math.PI / 2 + 0.3, 0);
    box(0.012, 0.012, 0.012, 0.04, h * 0.58, 0.1, M('#ef4444', { emissive: 0xff0000, emissiveIntensity: 0.8 }));
  },
  lampuplafon(c) {
    const { o, w, d, h, M, box, chrome } = c;
    box(w + 0.04, h, d + 0.04, 0, h / 2, 0, chrome());
    box(w - 0.02, 0.006, d - 0.02, 0, -0.002, 0, M('#fffbe6', { emissive: 0xfff3c0, emissiveIntensity: 0.9, roughness: 0.4 }));
  },
  lampumeja(c) {
    const { o, w, d, h, M, cyl, dark, brass } = c;
    cyl(w * 0.3, w * 0.35, 0.02, 0, 0.01, 0, dark());
    cyl(0.01, 0.01, h * 0.55, 0, h * 0.3, 0, brass());
    cyl(w * 0.22, w * 0.45, h * 0.35, 0, h * 0.8, 0, M(o.color, { emissive: 0x7a6a30, roughness: 0.8, side: THREE.DoubleSide }));
  },
  jam(c) {
    const { o, w, d, h, M, box, cyl, dark } = c;
    cyl(w / 2, w / 2, d, 0, h / 2, 0, M('#1f2937', { roughness: 0.4 }), Math.PI / 2, 0);
    cyl(w / 2 - 0.02, w / 2 - 0.02, d * 0.3, 0, h / 2, d * 0.35, M(o.color, { roughness: 0.3 }), Math.PI / 2, 0);
    box(0.012, h * 0.36, 0.004, 0, h / 2 + h * 0.15, d / 2 + 0.004, dark());
    const mn = box(0.01, h * 0.26, 0.004, 0, h / 2, d / 2 + 0.005, dark()); mn.rotation.z = -1.0;
  },
  cerminbesar(c) {
    const { o, w, d, h, M, box, woodM } = c;
    box(w, h, d, 0, h / 2, 0, woodM('#5c4028', 0.35));
    box(w - 0.1, h - 0.1, 0.006, 0, h / 2, d / 2 + 0.0005, M('#dbeafe', { metalness: 0.95, roughness: 0.04, envMapIntensity: 1.6 }));
  },
  tirairoller(c) {
    const { o, w, d, h, M, box, cyl, chrome } = c;
    cyl(0.025, 0.025, w + 0.06, 0, h, 0, chrome(), 0, Math.PI / 2);
    box(w, h * 0.65, 0.01, 0, h * 0.67, 0, M(o.color, { roughness: 0.85 }));
    box(w, 0.03, 0.02, 0, h * 0.35, 0.005, chrome());
  },
  potbesar(c) {
    const { o, w, d, h, M, cyl, sph } = c;
    cyl(w * 0.42, w * 0.3, h * 0.38, 0, h * 0.19, 0, M('#a8704a', { roughness: 0.8 }));
    cyl(w * 0.44, w * 0.44, 0.03, 0, h * 0.38, 0, M('#8f5c3a', { roughness: 0.8 }));
    sph(w * 0.5, h * 0.3, d * 0.5, 0, h * 0.72, 0, M(o.color, { roughness: 0.85 }));
    sph(w * 0.3, h * 0.2, d * 0.3, w * 0.1, h * 0.9, 0, M(shade(o.color, 1.15), { roughness: 0.85 }));
  }
};

const FURN_GROUPS = [
  ['Kantor',                 ['meja', 'mejaL', 'rapat', 'resepsionis', 'kursi', 'kursitamu', 'lemari', 'loker', 'cubicle', 'sekat', 'whiteboard', 'proyektor', 'printer', 'dispenser']],
  ['Ruang tamu & keluarga',  ['sofa', 'sofaL', 'sofasingle', 'mejatamu', 'tvdinding', 'tvstand', 'bufettv', 'karpet', 'rakbuku', 'raksepatu', 'kipas', 'ac']],
  ['Kamar tidur',            ['kasur', 'kasursingle', 'kasursusun', 'lemaripakaian', 'mejarias', 'mejabelajar', 'nakas']],
  ['Dapur & makan',          ['dapur', 'island', 'kompor', 'microwave', 'rakpiring', 'kulkas', 'makan', 'kursimakan', 'mejabar', 'kursibar']],
  ['Kamar mandi & cuci',     ['kloset', 'urinoir', 'wastafel', 'wastafelganda', 'cermin', 'bathtub', 'shower', 'waterheater', 'mesincuci', 'jemuran']],
  ['Toko & gudang',          ['rak', 'pallet', 'boks', 'drum', 'troli', 'forklift', 'kontainer', 'dock', 'rakdisplay', 'gondola', 'rakpakaian', 'etalase', 'kasir', 'mobil']],
  ['Struktur',               ['tangga', 'tanggaputar', 'ramp', 'lift', 'eskalator', 'lubang', 'pilar', 'kolombulat', 'pagar']],
  ['Luar ruang',             ['pohon', 'taman', 'paving', 'carport', 'gerbang', 'kolam', 'parkirmobil', 'parkirmotor']],
  ['Keselamatan',            ['apar', 'hydrant', 'evakuasi', 'titikkumpul', 'p3k', 'cctv']],
  ['Dekorasi & lampu',       ['tanaman', 'potbesar', 'lukisan', 'jam', 'cerminbesar', 'gorden', 'tirairoller', 'lampugantung', 'lampulantai', 'lampumeja', 'lampuplafon']]
];
