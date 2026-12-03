// Login dashboard (Supabase Auth). Dimuat PALING AKHIR di index.html, setelah fitur_tambahan.js.
// Memakai klien Supabase bernama "sb" milik index.html.
// Gagal tertutup: kalau ada masalah, dashboard tetap terkunci.
(function () {
  const gaya = document.createElement('style');
  gaya.textContent =
    '#loginBox{max-width:360px;margin:80px auto;padding:24px;background:var(--card);border:1px solid var(--line);border-radius:12px;color:var(--text)}' +
    '#loginBox h1{margin:0 0 4px;font-size:1.1rem}' +
    '#loginBox p{margin:0 0 16px;color:var(--muted);font-size:.85rem}' +
    '#loginBox label{display:block;margin-bottom:12px;font-size:.85rem;color:var(--muted)}' +
    '#loginBox input{width:100%;margin-top:4px;padding:10px;border-radius:8px;border:1px solid var(--line);background:var(--bg);color:var(--text);font:inherit}' +
    '#loginBox button{width:100%;background:var(--accent);color:#fff;border-color:var(--accent)}' +
    '#loginMsg{min-height:1.2em;margin-top:10px;font-size:.85rem;color:var(--bad)}';
  document.head.appendChild(gaya);

  const box = document.createElement('div');
  box.id = 'loginBox';
  box.innerHTML =
    '<h1>Masuk</h1><p>Pemantau Suhu dan Kipas Otomatis Kamar Kos</p>' +
    '<label>Email<input id="loginEmail" type="email" autocomplete="username"></label>' +
    '<label>Password<input id="loginPass" type="password" autocomplete="current-password"></label>' +
    '<button id="loginBtn">Masuk</button><div id="loginMsg"></div>';
  document.body.appendChild(box);

  const msg = (t) => { document.getElementById('loginMsg').textContent = t; };

  if (typeof sb === 'undefined' || !sb) {
    msg('Supabase belum diatur, dashboard tetap terkunci.');
    return;
  }

  function tombolKeluar() {
    if (document.getElementById('btnKeluar')) return;
    const b = document.createElement('button');
    b.id = 'btnKeluar';
    b.textContent = 'Keluar';
    b.style.padding = '4px 12px';
    b.style.fontSize = '.8rem';
    b.addEventListener('click', async () => { await sb.auth.signOut(); location.reload(); });
    (document.querySelector('header .pills') || document.querySelector('header')).appendChild(b);
  }

  function buka() {
    document.body.classList.remove('locked');
    box.style.display = 'none';
    tombolKeluar();
  }

  function kunci() {
    document.body.classList.add('locked');
    box.style.display = '';
  }

  // Sudah login sebelumnya (sesi tersimpan di browser)?
  sb.auth.getSession().then((r) => { if (r.data && r.data.session) buka(); });

  // Keluar dari tab lain atau sesi berakhir
  sb.auth.onAuthStateChange((event) => { if (event === 'SIGNED_OUT') kunci(); });

  async function masuk() {
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPass').value;
    if (!email || !password) { msg('Isi email dan password.'); return; }
    const tombol = document.getElementById('loginBtn');
    tombol.disabled = true;
    msg('Memeriksa...');
    const r = await sb.auth.signInWithPassword({ email: email, password: password });
    tombol.disabled = false;
    if (r.error) { msg('Email atau password salah.'); return; }
    location.reload();   // muat ulang agar grafik dan tabel diambil dengan sesi login
  }

  document.getElementById('loginBtn').addEventListener('click', masuk);
  document.getElementById('loginPass').addEventListener('keydown', (e) => { if (e.key === 'Enter') masuk(); });
})();
