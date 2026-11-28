/**
 * SIG KELAUTAN & GARAM PAMEKASAN - Authentication & Access Control Module
 * Sistem Login Berbasis Nama Pengguna ("Name") dan Kata Sandi ("Sandi")
 */

window.MarineAuth = {
  currentUser: null,

  // Daftar akun resmi yang diizinkan login
  registeredUsers: [
    {
      username: "zamroni",
      password: "pamekasan2026",
      name: "M. Zamroni Khoir A.",
      role: "Koordinator Sentra Kelautan & KUGAR Pamekasan",
      agency: "KUGAR & Himpunan Nelayan Branta-Pademawu",
      badgeColor: "bg-cyan-950 text-cyan-300 border-cyan-500/40",
      avatar: "images/user_avatar.jpg?v=3.1"
    },
    {
      username: "nelayan",
      password: "madura123",
      name: "M. Zamroni Khoir A.",
      role: "Koordinator Koperasi Nelayan & KUGAR",
      agency: "KUGAR & Himpunan Nelayan Branta-Pademawu",
      badgeColor: "bg-cyan-950 text-cyan-300 border-cyan-500/40",
      avatar: "images/user_avatar.jpg?v=3.1"
    },
    {
      username: "admin",
      password: "pamekasan2026",
      name: "Ir. H. Achmad Syafi'i",
      role: "Administrator Dinas Kelautan",
      agency: "Dinas Kelautan & Perikanan Kab. Pamekasan",
      badgeColor: "bg-emerald-950 text-emerald-300 border-emerald-500/40",
      avatar: "👔"
    },
    {
      username: "logistik",
      password: "suramadu2026",
      name: "Fauzan Ridho, S.T.",
      role: "Dispatcher Ekspedisi Tol Laut & Cold Chain",
      agency: "Hub Terminal Logistik Maritim Pamekasan",
      badgeColor: "bg-purple-950 text-purple-300 border-purple-500/40",
      avatar: "🚚"
    }
  ],

  init: function() {
    console.log("🔐 Menginisialisasi Sistem Autentikasi Kelautan Pamekasan...");

    // Cek sesi login tersimpan di localStorage (Default: M. Zamroni Khoir A.)
    try {
      const saved = localStorage.getItem('sim_garam_auth_user');
      if (saved) {
        this.currentUser = JSON.parse(saved);
      } else {
        this.currentUser = { ...this.registeredUsers[0], loginTime: new Date().toLocaleTimeString('id-ID') };
        localStorage.setItem('sim_garam_auth_user', JSON.stringify(this.currentUser));
      }
    } catch (e) {
      this.currentUser = { ...this.registeredUsers[0], loginTime: new Date().toLocaleTimeString('id-ID') };
    }

    this.bindEvents();
    this.updateAuthUI();
  },

  isLoggedIn: function() {
    return this.currentUser !== null;
  },

  getCurrentUser: function() {
    return this.currentUser;
  },

  // Proses Login dengan Validasi Name & Sandi
  login: function(username, password) {
    const cleanUser = (username || '').trim().toLowerCase();
    const cleanPass = (password || '').trim();

    if (!cleanUser || !cleanPass) {
      this.showLoginError("Nama pengguna (Name) dan Kata Sandi wajib diisi!");
      return false;
    }

    const matched = this.registeredUsers.find(
      u => u.username.toLowerCase() === cleanUser && u.password === cleanPass
    );

    if (matched) {
      this.currentUser = {
        username: matched.username,
        name: matched.name,
        role: matched.role,
        agency: matched.agency,
        badgeColor: matched.badgeColor,
        avatar: matched.avatar,
        loginTime: new Date().toLocaleTimeString('id-ID')
      };

      try {
        localStorage.setItem('sim_garam_auth_user', JSON.stringify(this.currentUser));
      } catch (e) {}

      this.updateAuthUI();
      this.closeLoginModal();

      if (window.MarineApp) {
        window.MarineApp.showToast(`Selamat datang, ${matched.name}! Anda berhasil masuk sebagai ${matched.role}.`, 'success');
      }

      // Jalankan callback pending jika ada
      if (this.pendingAction) {
        const action = this.pendingAction;
        this.pendingAction = null;
        action();
      }

      return true;
    } else {
      this.showLoginError("Nama pengguna (Name) atau Kata Sandi salah! Silakan gunakan akun yang terdaftar.");
      return false;
    }
  },

  logout: function() {
    const userName = this.currentUser ? this.currentUser.name : 'Pengguna';
    this.currentUser = null;

    try {
      localStorage.removeItem('sim_garam_auth_user');
    } catch (e) {}

    this.updateAuthUI();

    if (window.MarineApp) {
      window.MarineApp.showToast(`${userName} telah keluar dari sesi sistem.`, 'info');
    }
  },

  // Guard Akses Fitur: Jika belum login, munculkan modal login
  requireAuth: function(actionCallback, reasonMsg) {
    if (this.isLoggedIn()) {
      actionCallback();
    } else {
      this.pendingAction = actionCallback;
      this.showLoginModal(reasonMsg || "Akses Terbatas: Hanya pengguna yang mengetahui Name dan Sandi yang diizinkan melakukan tindakan ini!");
    }
  },

  updateAuthUI: function() {
    const authContainer = document.getElementById('header-auth-container');
    if (!authContainer) return;

    if (this.isLoggedIn()) {
      const u = this.currentUser;
      const avatarHtml = (u.avatar && (u.avatar.includes('/') || u.avatar.includes('.')))
        ? `<img src="${u.avatar}" alt="${u.name}" class="w-6 h-6 rounded-full object-cover object-top border border-cyan-400 shadow-sm shrink-0">`
        : `<span>${u.avatar || '⚓'}</span>`;

      authContainer.innerHTML = `
        <div class="flex items-center gap-2">
          <div class="hidden sm:flex flex-col text-right leading-tight">
            <span class="text-xs font-bold text-white flex items-center justify-end gap-1.5">
              ${avatarHtml} <span>${u.name}</span>
            </span>
            <span class="text-[10px] text-cyan-300 truncate max-w-[170px]">${u.role}</span>
          </div>

          <div class="px-2.5 py-1 rounded-lg ${u.badgeColor} border text-[11px] font-semibold flex items-center gap-1.5 shadow-sm">
            <span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span class="hidden md:inline">Online</span>
          </div>

          <button onclick="window.MarineAuth.logout()" class="px-2.5 py-1.5 rounded-lg bg-rose-950/80 hover:bg-rose-900 text-rose-300 border border-rose-800 text-xs flex items-center gap-1 transition-colors" title="Keluar / Logout">
            <span>🚪</span> <span class="hidden sm:inline">Keluar</span>
          </button>
        </div>
      `;
    } else {
      authContainer.innerHTML = `
        <button onclick="window.MarineAuth.showLoginModal()" class="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-cyan-300 hover:text-white border border-cyan-500/40 text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm">
          <span>🔒</span> <span>Login / Sandi</span>
        </button>
      `;
    }
  },

  showLoginModal: function(customMessage) {
    const modal = document.getElementById('login-modal');
    const msgEl = document.getElementById('login-modal-message');
    const errEl = document.getElementById('login-modal-error');
    const form = document.getElementById('form-login');

    if (!modal) return;

    if (msgEl) {
      msgEl.textContent = customMessage || "Silakan masukkan Name (Nama Pengguna) dan Sandi (Kata Sandi) untuk mengakses fitur kelautan & ekspedisi.";
    }

    if (errEl) errEl.classList.add('hidden');
    if (form) form.reset();

    modal.classList.remove('hidden');
  },

  closeLoginModal: function() {
    const modal = document.getElementById('login-modal');
    if (modal) modal.classList.add('hidden');
  },

  showLoginError: function(message) {
    const errEl = document.getElementById('login-modal-error');
    if (errEl) {
      errEl.textContent = message;
      errEl.classList.remove('hidden');
    }
  },

  fillPresetLogin: function(role) {
    const userEl = document.getElementById('login-username');
    const passEl = document.getElementById('login-password');
    const errEl = document.getElementById('login-modal-error');

    if (errEl) errEl.classList.add('hidden');

    if (role === 'admin') {
      if (userEl) userEl.value = 'admin';
      if (passEl) passEl.value = 'pamekasan2026';
    } else if (role === 'nelayan') {
      if (userEl) userEl.value = 'nelayan';
      if (passEl) passEl.value = 'madura123';
    } else if (role === 'logistik') {
      if (userEl) userEl.value = 'logistik';
      if (passEl) passEl.value = 'suramadu2026';
    }
  },

  bindEvents: function() {
    const form = document.getElementById('form-login');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const user = document.getElementById('login-username')?.value;
        const pass = document.getElementById('login-password')?.value;
        this.login(user, pass);
      });
    }

    const closeBtn = document.getElementById('btn-close-login-modal');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => this.closeLoginModal());
    }

    const cancelBtn = document.getElementById('btn-cancel-login-modal');
    if (cancelBtn) {
      cancelBtn.addEventListener('click', () => this.closeLoginModal());
    }

    // Modal background click
    const modal = document.getElementById('login-modal');
    if (modal) {
      modal.addEventListener('click', (e) => {
        if (e.target === modal) this.closeLoginModal();
      });
    }
  }
};
