// Login dashboard (Supabase Auth) — Tema Dark Glassmorphism & Ambient Thermal Glow.
// Dimuat PALING AKHIR di index.html, setelah fitur_tambahan.js.
// Memakai klien Supabase bernama "sb" milik index.html.
// Gagal tertutup: kalau ada masalah, dashboard tetap terkunci.
(function () {
  const kosLabel = typeof KOS_ID !== 'undefined' ? KOS_ID : 'Smart Kos IoT';

  const gaya = document.createElement('style');
  gaya.textContent = `
    #loginBox {
      position: fixed;
      inset: 0;
      z-index: 9999;
      min-height: 100vh;
      display: flex;
      align-items: center;
      justify-content: center;
      padding: 24px 16px;
      background: radial-gradient(circle at 50% 0%, #101b2e 0%, #070b14 68%, #04070e 100%);
      overflow: hidden;
      font-family: system-ui, -apple-system, "Segoe UI", Roboto, sans-serif;
      color: #f8fafc;
    }

    /* Efek cahaya ambient suhu dingin (cyan) & hangat (amber) */
    #loginBox .orb {
      position: absolute;
      border-radius: 50%;
      pointer-events: none;
      filter: blur(78px);
      opacity: 0.72;
      will-change: transform;
    }
    #loginBox .orb-cool {
      width: 340px;
      height: 340px;
      top: calc(50% - 290px);
      left: calc(50% - 310px);
      background: radial-gradient(circle, #38bdf8 0%, #0284c7 52%, transparent 75%);
      animation: orbFloatCool 9s ease-in-out infinite alternate;
    }
    #loginBox .orb-warm {
      width: 320px;
      height: 320px;
      bottom: calc(50% - 290px);
      right: calc(50% - 300px);
      background: radial-gradient(circle, #fb923c 0%, #d97706 52%, transparent 75%);
      animation: orbFloatWarm 10s ease-in-out infinite alternate;
    }

    @keyframes orbFloatCool {
      from { transform: translate(0, 0) scale(1); }
      to   { transform: translate(22px, 16px) scale(1.06); }
    }
    @keyframes orbFloatWarm {
      from { transform: translate(0, 0) scale(1); }
      to   { transform: translate(-20px, -18px) scale(1.07); }
    }

    /* Kartu Glassmorphism */
    #loginBox .login-card {
      position: relative;
      z-index: 1;
      width: 100%;
      max-width: 390px;
      padding: 36px 28px 28px;
      border-radius: 22px;
      background: linear-gradient(
        155deg,
        rgba(255, 255, 255, 0.11) 0%,
        rgba(30, 41, 59, 0.42) 55%,
        rgba(15, 23, 42, 0.58) 100%
      );
      backdrop-filter: blur(22px);
      -webkit-backdrop-filter: blur(22px);
      border: 1px solid rgba(255, 255, 255, 0.18);
      box-shadow:
        0 24px 60px rgba(0, 0, 0, 0.55),
        inset 0 1px 0 rgba(255, 255, 255, 0.24);
      animation: cardIn 0.45s cubic-bezier(0.16, 1, 0.3, 1);
    }

    @keyframes cardIn {
      from { opacity: 0; transform: translateY(16px) scale(0.98); }
      to   { opacity: 1; transform: translateY(0) scale(1); }
    }

    /* Header & Ikon Kipas-Termometer */
    #loginBox .login-head {
      text-align: center;
      margin-bottom: 26px;
    }
    #loginBox .login-icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      margin-bottom: 14px;
      filter: drop-shadow(0 0 14px rgba(34, 211, 238, 0.5));
    }
    #loginBox .fan-blades {
      transform-origin: 28px 32px;
      animation: fanSpin 7s linear infinite;
    }
    @keyframes fanSpin {
      from { transform: rotate(0deg); }
      to   { transform: rotate(360deg); }
    }

    #loginBox h1 {
      margin: 0 0 6px;
      font-size: 1.75rem;
      font-weight: 700;
      letter-spacing: -0.02em;
      color: #ffffff;
    }
    #loginBox .login-sub {
      margin: 0;
      font-size: 0.84rem;
      line-height: 1.45;
      color: rgba(226, 232, 240, 0.78);
    }

    /* Form & Input Field */
    #loginBox form {
      display: grid;
      gap: 14px;
    }
    #loginBox .field {
      display: flex;
      align-items: center;
      gap: 12px;
      padding: 10px 14px;
      border-radius: 12px;
      background: rgba(15, 23, 42, 0.42);
      border: 1px solid rgba(255, 255, 255, 0.16);
      transition: border-color 0.2s ease, background-color 0.2s ease, box-shadow 0.2s ease;
      cursor: text;
    }
    #loginBox .field:focus-within {
      background: rgba(15, 23, 42, 0.62);
      border-color: rgba(56, 189, 248, 0.85);
      box-shadow: 0 0 0 3px rgba(56, 189, 248, 0.18);
    }
    #loginBox .field-ico {
      flex-shrink: 0;
      color: rgba(203, 213, 225, 0.72);
      display: flex;
      transition: color 0.2s ease;
    }
    #loginBox .field:focus-within .field-ico {
      color: #38bdf8;
    }
    #loginBox .field-body {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    #loginBox .field-label {
      font-size: 0.72rem;
      font-weight: 500;
      color: rgba(203, 213, 225, 0.72);
      letter-spacing: 0.01em;
    }
    #loginBox input {
      width: 100%;
      padding: 0;
      margin: 0;
      border: none;
      outline: none;
      background: transparent;
      color: #f8fafc;
      font: inherit;
      font-size: 0.94rem;
    }
    #loginBox input::placeholder {
      color: rgba(148, 163, 184, 0.55);
    }
    #loginBox input:-webkit-autofill,
    #loginBox input:-webkit-autofill:hover,
    #loginBox input:-webkit-autofill:focus {
      -webkit-text-fill-color: #f8fafc;
      transition: background-color 999999s ease-in-out 0s;
    }

    /* Tombol Intip Password */
    #loginBox .toggle-pass {
      flex-shrink: 0;
      padding: 4px;
      border: none;
      border-radius: 6px;
      background: transparent;
      color: rgba(203, 213, 225, 0.72);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      transition: color 0.2s ease, background-color 0.2s ease;
    }
    #loginBox .toggle-pass:hover {
      color: #ffffff;
      background: rgba(255, 255, 255, 0.08);
      border-color: transparent;
    }

    /* Tombol Submit */
    #loginBox #loginBtn {
      width: 100%;
      margin-top: 6px;
      padding: 13px 18px;
      border: none;
      border-radius: 12px;
      background: linear-gradient(90deg, #0ea5e9 0%, #22d3ee 100%);
      color: #041524;
      font-size: 0.98rem;
      font-weight: 700;
      letter-spacing: 0.01em;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      cursor: pointer;
      box-shadow: 0 10px 26px rgba(14, 165, 233, 0.36);
      transition: transform 0.15s ease, box-shadow 0.2s ease, filter 0.2s ease, opacity 0.2s ease;
    }
    #loginBox #loginBtn:hover:not(:disabled) {
      filter: brightness(1.06);
      box-shadow: 0 12px 30px rgba(34, 211, 238, 0.48);
      transform: translateY(-1px);
    }
    #loginBox #loginBtn:active:not(:disabled) {
      transform: translateY(0);
    }
    #loginBox #loginBtn:disabled {
      opacity: 0.72;
      cursor: wait;
    }

    #loginBox .spinner {
      width: 16px;
      height: 16px;
      border: 2.5px solid rgba(4, 21, 36, 0.25);
      border-top-color: #041524;
      border-radius: 50%;
      animation: fanSpin 0.7s linear infinite;
    }

    /* Pesan Error / Status */
    #loginMsg {
      margin-top: 14px;
      padding: 10px 12px;
      border-radius: 10px;
      font-size: 0.83rem;
      line-height: 1.4;
      text-align: center;
      background: rgba(239, 68, 68, 0.16);
      border: 1px solid rgba(248, 113, 113, 0.38);
      color: #fecaca;
    }
    #loginMsg:empty {
      display: none;
    }
    #loginMsg.info {
      background: rgba(56, 189, 248, 0.14);
      border-color: rgba(56, 189, 248, 0.34);
      color: #bae6fd;
    }
    #loginMsg.shake {
      animation: shakeX 0.34s ease;
    }
    @keyframes shakeX {
      0%, 100% { transform: translateX(0); }
      20%, 60% { transform: translateX(-5px); }
      40%, 80% { transform: translateX(5px); }
    }

    /* Footer Badge Kamar */
    #loginBox .login-foot {
      margin-top: 20px;
      display: flex;
      justify-content: center;
    }
    #loginBox .kos-pill {
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 5px 12px;
      border-radius: 999px;
      font-size: 0.74rem;
      color: rgba(203, 213, 225, 0.8);
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.12);
    }
    #loginBox .kos-dot {
      width: 7px;
      height: 7px;
      border-radius: 50%;
      background: #22d3ee;
      box-shadow: 0 0 8px #22d3ee;
    }

    @media (max-width: 440px) {
      #loginBox .login-card { padding: 30px 20px 24px; border-radius: 18px; }
      #loginBox h1 { font-size: 1.55rem; }
    }
  `;
  document.head.appendChild(gaya);

  const eyeOffSvg =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C7 20 2.73 16.89 1 12c.73-2.06 2.02-3.85 3.68-5.17"/>' +
      '<path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c5 0 9.27 3.11 11 8a11.78 11.78 0 0 1-2.16 3.19"/>' +
      '<path d="M14.12 14.12a3 3 0 1 1-4.24-4.24"/>' +
      '<line x1="1" y1="1" x2="23" y2="23"/>' +
    '</svg>';

  const eyeOnSvg =
    '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
      '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>' +
      '<circle cx="12" cy="12" r="3"/>' +
    '</svg>';

  const box = document.createElement('div');
  box.id = 'loginBox';
  box.innerHTML = `
    <div class="orb orb-cool" aria-hidden="true"></div>
    <div class="orb orb-warm" aria-hidden="true"></div>

    <div class="login-card">
      <div class="login-head">
        <div class="login-icon" aria-hidden="true">
          <svg width="86" height="62" viewBox="0 0 86 62" fill="none">
            <defs>
              <linearGradient id="iotGrad" x1="6" y1="8" x2="78" y2="56" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stop-color="#38bdf8"/>
                <stop offset="100%" stop-color="#22d3ee"/>
              </linearGradient>
            </defs>
            <!-- Lingkaran & Baling-baling Kipas -->
            <circle cx="28" cy="32" r="21" stroke="url(#iotGrad)" stroke-width="2.6"/>
            <g class="fan-blades">
              <path d="M28 32c0-7.5 3.5-13.5 8.2-13.5 3.6 0 5.4 3.1 4.1 6.2-1.1 2.7-5.6 5.2-12.3 7.3Z" stroke="url(#iotGrad)" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M28 32c7.5 0 13.5 3.5 13.5 8.2 0 3.6-3.1 5.4-6.2 4.1-2.7-1.1-5.2-5.6-7.3-12.3Z" stroke="url(#iotGrad)" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M28 32c0 7.5-3.5 13.5-8.2 13.5-3.6 0-5.4-3.1-4.1-6.2 1.1-2.7 5.6-5.2 12.3-7.3Z" stroke="url(#iotGrad)" stroke-width="2.1" stroke-linejoin="round"/>
              <path d="M28 32c-7.5 0-13.5-3.5-13.5-8.2 0-3.6 3.1-5.4 6.2-4.1 2.7 1.1 5.2 5.6 7.3 12.3Z" stroke="url(#iotGrad)" stroke-width="2.1" stroke-linejoin="round"/>
            </g>
            <circle cx="28" cy="32" r="3.4" fill="#0b1324" stroke="url(#iotGrad)" stroke-width="2.2"/>
            <!-- Termometer -->
            <path d="M68 38.6V14a5 5 0 0 0-10 0v24.6a8.8 8.8 0 1 0 10 0Z" stroke="url(#iotGrad)" stroke-width="2.5" stroke-linejoin="round"/>
            <line x1="63" y1="22" x2="63" y2="45" stroke="url(#iotGrad)" stroke-width="2.4" stroke-linecap="round"/>
            <circle cx="63" cy="46" r="3.6" fill="#22d3ee"/>
            <line x1="73" y1="16" x2="78" y2="16" stroke="url(#iotGrad)" stroke-width="2.1" stroke-linecap="round"/>
            <line x1="73" y1="22" x2="77" y2="22" stroke="url(#iotGrad)" stroke-width="2.1" stroke-linecap="round"/>
            <line x1="73" y1="28" x2="78" y2="28" stroke="url(#iotGrad)" stroke-width="2.1" stroke-linecap="round"/>
            <line x1="73" y1="34" x2="77" y2="34" stroke="url(#iotGrad)" stroke-width="2.1" stroke-linecap="round"/>
          </svg>
        </div>
        <h1>Masuk</h1>
        <p class="login-sub">Pemantau Suhu dan Kipas Otomatis Kamar Kos</p>
      </div>

      <form id="loginForm" novalidate>
        <label class="field">
          <span class="field-ico" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="4" width="20" height="16" rx="3"/>
              <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
            </svg>
          </span>
          <span class="field-body">
            <span class="field-label">Email</span>
            <input id="loginEmail" type="email" autocomplete="username" placeholder="nama@email.com">
          </span>
        </label>

        <label class="field">
          <span class="field-ico" aria-hidden="true">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="3" y="11" width="18" height="11" rx="3"/>
              <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
            </svg>
          </span>
          <span class="field-body">
            <span class="field-label">Password</span>
            <input id="loginPass" type="password" autocomplete="current-password" placeholder="Kata sandi Anda">
          </span>
          <button type="button" id="togglePass" class="toggle-pass" aria-label="Tampilkan password">${eyeOffSvg}</button>
        </label>

        <button type="submit" id="loginBtn">Masuk</button>
      </form>

      <div id="loginMsg" role="alert"></div>

      <div class="login-foot">
        <span class="kos-pill"><span class="kos-dot"></span><span id="loginKosTag"></span></span>
      </div>
    </div>
  `;
  document.body.appendChild(box);
  document.getElementById('loginKosTag').textContent = kosLabel;

  const msgEl = document.getElementById('loginMsg');
  const msg = (t, isInfo) => {
    msgEl.className = isInfo ? 'info' : '';
    msgEl.textContent = t;
    if (t && !isInfo) {
      msgEl.classList.remove('shake');
      void msgEl.offsetWidth; // reset animasi getar
      msgEl.classList.add('shake');
    }
  };

  // Toggle tampilkan / sembunyikan password
  const passInput = document.getElementById('loginPass');
  const toggleBtn = document.getElementById('togglePass');
  toggleBtn.addEventListener('click', () => {
    const tampil = passInput.type === 'password';
    passInput.type = tampil ? 'text' : 'password';
    toggleBtn.innerHTML = tampil ? eyeOnSvg : eyeOffSvg;
    toggleBtn.setAttribute('aria-label', tampil ? 'Sembunyikan password' : 'Tampilkan password');
  });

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

  async function masuk(e) {
    if (e) e.preventDefault();
    const email = document.getElementById('loginEmail').value.trim();
    const password = passInput.value;
    if (!email || !password) {
      msg('Isi email dan password terlebih dahulu.');
      return;
    }

    const tombol = document.getElementById('loginBtn');
    tombol.disabled = true;
    tombol.innerHTML = '<span class="spinner" aria-hidden="true"></span><span>Memeriksa...</span>';
    msg('', true);

    const r = await sb.auth.signInWithPassword({ email: email, password: password });
    if (r.error) {
      tombol.disabled = false;
      tombol.textContent = 'Masuk';
      msg('Email atau password salah.');
      return;
    }
    location.reload(); // muat ulang agar grafik dan tabel diambil dengan sesi login
  }

  document.getElementById('loginForm').addEventListener('submit', masuk);
})();