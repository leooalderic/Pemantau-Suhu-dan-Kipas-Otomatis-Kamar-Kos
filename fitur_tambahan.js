// Fitur tambahan dashboard: (1) atur ambang kipas lewat MQTT, (2) ringkasan 24 jam dari Supabase.
// Dimuat SETELAH script utama di index.html, jadi bisa memakai client, sb, dbAktif, KOS_ID.
(function () {
  const main = document.querySelector('main');
  const TOPIK_CFG = 'smartkos/' + KOS_ID + '/config';
  const css = 'width:100%;padding:8px;border-radius:8px;border:1px solid var(--line);background:var(--card);color:var(--text);font:inherit';

  // ===== 1. Ambang kipas =====
  const kolom = [['t_on', 'Suhu ON (\u00B0C)', 35], ['t_off', 'Suhu OFF (\u00B0C)', 33],
                 ['h_on', 'Kelembapan ON (%)', 70], ['h_off', 'Kelembapan OFF (%)', 63]];
  const a = document.createElement('section');
  a.className = 'card';
  a.innerHTML = '<h2>Ambang kipas (mode AUTO)</h2><div class="grid">' +
    kolom.map(k => '<label class="note">' + k[1] + '<input id="in_' + k[0] + '" type="number" step="1" value="' + k[2] + '" style="' + css + '"></label>').join('') +
    '</div><div class="controls" style="margin-top:12px"><button class="auto" id="btnAmbang">Simpan ke perangkat</button></div>' +
    '<div class="note" id="infoAmbang">Belum ada ambang tersimpan di broker (nilai di atas hanya isian awal).</div>';
  main.appendChild(a);

  const ambil = (k) => Number(document.getElementById('in_' + k).value);
  const info = (t) => { document.getElementById('infoAmbang').textContent = t; };

  document.getElementById('btnAmbang').addEventListener('click', () => {
    const c = { t_on: ambil('t_on'), t_off: ambil('t_off'), h_on: ambil('h_on'), h_off: ambil('h_off') };
    if (Object.values(c).some(Number.isNaN)) return info('Semua kolom harus diisi angka.');
    if (c.t_on <= c.t_off || c.h_on <= c.h_off) return info('Nilai ON harus lebih besar dari OFF.');
    if (c.t_on > 60 || c.t_off < 0 || c.h_on > 100 || c.h_off < 0) return info('Nilai di luar batas wajar.');
    if (!client.connected) return info('Belum tersambung ke MQTT.');
    client.publish(TOPIK_CFG, JSON.stringify(c), { retain: true, qos: 1 });
    info('Ambang dikirim. Perangkat menyimpannya dan langsung memakainya.');
  });

  client.subscribe(TOPIK_CFG);                                  // jika sudah tersambung
  client.on('connect', () => client.subscribe(TOPIK_CFG));      // setelah tersambung ulang
  client.on('message', (t, payload) => {
    if (t !== TOPIK_CFG) return;
    try {
      const c = JSON.parse(payload.toString());
      kolom.forEach(k => { if (c[k[0]] !== undefined) document.getElementById('in_' + k[0]).value = c[k[0]]; });
      info('Ambang di broker: suhu ON ' + c.t_on + ' / OFF ' + c.t_off + ', kelembapan ON ' + c.h_on + ' / OFF ' + c.h_off + '.');
    } catch (e) { /* abaikan pesan rusak */ }
  });

  // ===== 2. Ringkasan 24 jam =====
  const r = document.createElement('section');
  r.className = 'card';
  r.innerHTML = '<h2>Ringkasan 24 jam terakhir</h2><div class="grid" id="ringkas"></div><div class="note" id="infoRingkas"></div>';
  main.appendChild(r);

  const jam = (d) => d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' });
  const rata = (x) => x.reduce((s, v) => s + v, 0) / x.length;

  async function muatRingkas() {
    const ket = document.getElementById('infoRingkas');
    if (!dbAktif) { ket.textContent = 'Supabase belum diatur.'; return; }
    try {
      const sejak = new Date(Date.now() - 24 * 3600 * 1000).toISOString();
      let rows = [], dari = 0;
      for (;;) {                                  // Supabase membatasi 1000 baris per permintaan
        const q = await sb.from('readings').select('suhu,lembap,kipas,created_at')
          .eq('kos_id', KOS_ID).gte('created_at', sejak)
          .order('created_at', { ascending: true }).range(dari, dari + 999);
        if (q.error) throw q.error;
        rows = rows.concat(q.data);
        if (q.data.length < 1000 || rows.length >= 5000) break;
        dari += 1000;
      }
      const box = document.getElementById('ringkas');
      box.innerHTML = '';
      if (!rows.length) { ket.textContent = 'Belum ada data 24 jam terakhir.'; return; }

      const s = rows.map(x => Number(x.suhu)), h = rows.map(x => Number(x.lembap));
      const iS = s.indexOf(Math.max(...s)), iH = h.indexOf(Math.max(...h));
      const menit = rows.filter(x => x.kipas).length;       // 1 titik = 1 menit
      [['Suhu rata-rata', rata(s).toFixed(1) + ' \u00B0C', ''],
       ['Suhu tertinggi', s[iS] + ' \u00B0C', 'pukul ' + jam(new Date(rows[iS].created_at))],
       ['Kelembapan rata-rata', rata(h).toFixed(0) + ' %', ''],
       ['Kelembapan tertinggi', h[iH] + ' %', 'pukul ' + jam(new Date(rows[iH].created_at))],
       ['Kipas menyala', menit + ' menit', 'perkiraan']
      ].forEach(([jdl, nilai, sub]) => {
        const c = document.createElement('div');
        c.className = 'card';
        const t = document.createElement('h2'); t.textContent = jdl;
        const v = document.createElement('div'); v.className = 'big'; v.style.fontSize = '1.5rem'; v.textContent = nilai;
        const u = document.createElement('div'); u.className = 'sub'; u.textContent = sub;
        c.append(t, v, u); box.appendChild(c);
      });
      ket.textContent = 'Dihitung dari ' + rows.length + ' data riwayat (1 data per menit).';
    } catch (e) { ket.textContent = 'Gagal memuat ringkasan: ' + (e.message || e); }
  }
  muatRingkas();
  setInterval(muatRingkas, 300000);
})();
