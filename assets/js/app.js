const App = {
  state: null,
  user: null,
  selectedDate: null,
  notificationsTimer: null,
  init() {
    if ("serviceWorker" in navigator)
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    this.state = Storage.load();
    // Security: never auto-authenticate from persisted flags.
    this.state.rememberedUserId = null;
    this.state.currentUserId = null;
    Storage.save(this.state);

    const session = Auth.getSession();
    if (session && this.state.users.some((u) => u.id === session.userId)) {
      this.state.currentUserId = session.userId;
    } else {
      Auth.clearSession();
    }

    document.documentElement.dataset.theme =
      this.state.globalSettings.theme || "light";
    this.selectedDate =
      sessionStorage.getItem("noor30.selectedDate") || Storage.dateKey();
    this.bindGlobal();
    this.setupInstall();
    this.applyLanguage();
    this.applyThemeToDocument();
    if (this.state.currentUserId && Storage.getUser(this.state.currentUserId)) {
      this.showApp();
    } else {
      this.showAuth();
    }
    this.startNotifications();
    const connectionStatus = document.getElementById("connection-status");
    if (connectionStatus) {
      const updateConnectionStatus = () => {
        connectionStatus.classList.toggle("offline", !navigator.onLine);
        connectionStatus.title = navigator.onLine
          ? "Online"
          : "Offline — local data remains available";
      };
      updateConnectionStatus();
      window.addEventListener("online", updateConnectionStatus);
      window.addEventListener("offline", updateConnectionStatus);
    }
  },
  bindGlobal() {
    document
      .querySelectorAll("[data-auth-tab]")
      .forEach((b) =>
        b.addEventListener("click", () =>
          this.switchAuthTab(b.dataset.authTab),
        ),
      );
    document.querySelectorAll(".password-toggle").forEach((b) =>
      b.addEventListener("click", () => {
        const i = b.previousElementSibling;
        const show = i.type === "password";
        i.type = show ? "text" : "password";
        b.setAttribute("aria-label", show ? "Hide password" : "Show password");
      }),
    );
    document
      .getElementById("login-form")
      .addEventListener("submit", (e) => this.login(e));
    const loginUser = document.getElementById("login-username");
    if (loginUser) loginUser.addEventListener("input", () => this.updateLoginWelcome());
    document
      .getElementById("register-form")
      .addEventListener("submit", (e) => this.register(e));
    document.getElementById("logout-btn").addEventListener("click", () =>
      this.confirmModal("Logout", "Sign out of this local account?", () => {
        Auth.logout();
        location.reload();
      }),
    );
    document
      .getElementById("menu-btn")
      .addEventListener("click", () => this.toggleMobileMenu());

    document.addEventListener("click", (event) => {
      const target = event.target.closest(
        "[data-page], #theme-btn, #auth-theme-btn, #language-btn, #auth-language-btn, #notification-top-btn, #sidebar-backdrop, #install-btn, #install-btn-auth, #install-modal-close",
      );
      if (!target) return;

      if (target.id === "sidebar-backdrop") {
        this.toggleMobileMenu(false);
        return;
      }
      if (target.id === "theme-btn" || target.id === "auth-theme-btn") {
        this.toggleTheme();
        return;
      }
      if (target.id === "language-btn" || target.id === "auth-language-btn") {
        this.toggleLanguage();
        return;
      }
      if (target.id === "notification-top-btn") {
        this.navigate("notifications");
        return;
      }
      if (target.id === "install-btn" || target.id === "install-btn-auth") {
        this.handleInstallClick();
        return;
      }
      if (target.id === "install-modal-close") {
        this.closeInstallModal();
        return;
      }
      if (target.dataset.page) {
        this.navigate(target.dataset.page);
        this.toggleMobileMenu(false);
      }
    });
    document
      .getElementById("modal-cancel")
      .addEventListener("click", () => this.closeModal());
    window.addEventListener("storage", () => {
      if (App.state) App.renderAll();
    });
    window.addEventListener("offline", () =>
      this.toast("Offline mode — your data is saved locally"),
    );
    window.addEventListener("online", () =>
      this.toast("Online — NOOR30 is synchronized locally"),
    );
    document.addEventListener("change", (e) => {
      if (e.target.matches("[data-record-field]"))
        this.updateRecordField(e.target);
    });
  },
  switchAuthTab(name) {
    document
      .querySelectorAll("[data-auth-tab]")
      .forEach((b) => b.classList.toggle("active", b.dataset.authTab === name));
    document
      .getElementById("login-form")
      .classList.toggle("hidden", name !== "login");
    document
      .getElementById("register-form")
      .classList.toggle("hidden", name !== "register");
  },
  async register(e) {
    e.preventDefault();
    if (
      document.getElementById("register-password").value !==
      document.getElementById("register-confirm").value
    ) {
      this.toast("Passwords do not match", "error");
      return;
    }
    try {
      const r = await Auth.register(
        document.getElementById("register-name").value,
        document.getElementById("register-username").value,
        document.getElementById("register-password").value,
      );
      if (r.ok) {
        this.state = Storage.load();
        this.showApp();
      } else this.toast(r.message, "error");
    } catch (err) {
      this.toast(err.message, "error");
    }
  },
  async login(e) {
    e.preventDefault();
    try {
      const r = await Auth.login(
        document.getElementById("login-username").value,
        document.getElementById("login-password").value,
      );
      if (r.ok) {
        this.state = Storage.load();
        this.user = r.user;
        this.showApp();
      } else this.toast(r.message, "error");
    } catch (err) {
      this.toast(err.message, "error");
    }
  },
  showAuth() {
    document.getElementById("auth-screen").classList.remove("hidden");
    document.getElementById("app-shell").classList.add("hidden");
    this.applyLanguage();
    this.applyThemeToDocument();
    this.updateInstallButton?.();
    this.updateLoginWelcome();
  },
  updateLoginWelcome() {
    const el = document.getElementById("login-welcome");
    const input = document.getElementById("login-username");
    if (!el || !input) return;
    const name = input.value.trim();
    el.textContent = name ? `${this.T("welcomeBack")} ${name}` : "";
  },
  showApp() {
    this.state = Storage.load();
    this.user = Storage.getCurrentUser(this.state);
    if (!this.user) return this.showAuth();
    document.getElementById("auth-screen").classList.add("hidden");
    document.getElementById("app-shell").classList.remove("hidden");
    document.getElementById("sidebar-name").textContent = this.user.fullName;
    document.getElementById("sidebar-avatar").textContent = this.user.fullName
      .charAt(0)
      .toUpperCase();
    this.applyLanguage();
    this.applyThemeToDocument();
    this.renderAll();
    this.navigate("dashboard");
  },
  applyThemeToDocument() {
    const theme = this.state?.globalSettings?.theme || "light";
    document.documentElement.dataset.theme = theme;
    const label = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
    ["theme-btn", "auth-theme-btn"].forEach((id) => {
      const b = document.getElementById(id);
      if (!b) return;
      b.textContent = theme === "dark" ? "☀" : "◐";
      b.title = label;
      b.setAttribute("aria-label", label);
      b.setAttribute("aria-pressed", theme === "dark" ? "true" : "false");
    });
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", theme === "dark" ? "#0f172a" : "#0f766e");
  },
  T(key) {
    return (
      (window.TRANSLATIONS[this.state?.globalSettings?.language || "en"] ||
        window.TRANSLATIONS.en)[key] || key
    );
  },
  applyLanguage() {
    const lang = this.state.globalSettings.language || "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = "ltr";
    document
      .querySelectorAll("[data-i18n]")
      .forEach((el) => (el.textContent = this.T(el.dataset.i18n)));
    const label = lang === "en" ? "SO" : "EN";
    const title = lang === "en" ? "Switch to Somali" : "Switch to English";
    ["language-btn", "auth-language-btn"].forEach((id) => {
      const b = document.getElementById(id);
      if (!b) return;
      b.textContent = label;
      b.title = title;
      b.setAttribute("aria-label", title);
    });
    const activePage = document.querySelector(".page.active");
    if (activePage) {
      const pageName = activePage.id.replace("page-", "");
      const titleEl = document.getElementById("page-title");
      if (titleEl) titleEl.textContent = this.T(pageName);
    }
    const info = Storage.challengeInfo(this.state);
    const topbarDay = document.getElementById("topbar-day");
    if (topbarDay) topbarDay.textContent = `${this.T("day")} ${info.day} ${this.T("of")} 30`;
    this.updateInstallButton?.();
    this.updateLoginWelcome?.();
  },
  toggleLanguage() {
    this.state = Storage.load();
    this.state.globalSettings.language =
      this.state.globalSettings.language === "en" ? "so" : "en";
    Storage.save(this.state);
    this.applyLanguage();
    this.renderAll();
  },
  toggleTheme() {
    this.state = Storage.load();
    this.state.globalSettings.theme =
      this.state.globalSettings.theme === "dark" ? "light" : "dark";
    Storage.save(this.state);
    this.applyThemeToDocument();
    this.toast(
      this.state.globalSettings.theme === "dark"
        ? "Dark mode enabled"
        : "Light mode enabled",
    );
  },
  navigate(page) {
    document
      .querySelectorAll(".page")
      .forEach((p) => p.classList.remove("active"));
    document.getElementById("page-" + page)?.classList.add("active");
    document
      .querySelectorAll("[data-page]")
      .forEach((b) => b.classList.toggle("active", b.dataset.page === page));
    const titles = {
      dashboard: "dashboard",
      tracker: "tracker",
      calendar: "calendar",
      history: "history",
      statistics: "statistics",
      reports: "reports",
      notifications: "notifications",
      settings: "settings",
    };
    const key = titles[page] || page;
    document.getElementById("page-title").textContent = this.T(key);
    const info = Storage.challengeInfo(this.state);
    document.getElementById("topbar-day").textContent =
      `${this.T("day")} ${info.day} ${this.T("of")} 30`;
    window.scrollTo({ top: 0, behavior: "smooth" });
    this.renderPage(page);
    if (page === "dashboard") this.renderDashboard();
  },
  renderAll() {
    this.state = Storage.load();
    this.user = Storage.getCurrentUser(this.state);
    if (!this.user) return;
    const info = Storage.challengeInfo(this.state);
    document.getElementById("sidebar-challenge").textContent =
      `${this.T("day")} ${info.day}`;
    [
      "dashboard",
      "tracker",
      "calendar",
      "history",
      "statistics",
      "reports",
      "notifications",
      "settings",
    ].forEach((p) => this.renderPage(p));
  },
  renderPage(page) {
    if (page === "dashboard") this.renderDashboard();
    if (page === "tracker") this.renderTracker();
    if (page === "calendar") this.renderCalendar();
    if (page === "history") this.renderHistory();
    if (page === "statistics") this.renderStatistics();
    if (page === "reports") this.renderReports();
    if (page === "notifications") this.renderNotifications();
    if (page === "settings") this.renderSettings();
  },
  activityList() {
    return [
      {
        key: "taaj",
        name: "Taaj Dhikr",
        icon: "ت",
        score: (r) => r.taaj / 100,
      },
      {
        key: "salawat",
        name: "Salawat Ibrahimiyyah",
        icon: "ص",
        score: (r) =>
          r.salawat / (this.state.globalSettings.salawatTarget || 100),
      },
      {
        key: "istighfar",
        name: "Istighfar",
        icon: "س",
        score: (r) => r.istighfar / 500,
      },
      {
        key: "baqarah",
        name: "Surah Al-Baqarah",
        icon: "ب",
        score: (r) => (r.baqarah ? 1 : 0),
      },
      {
        key: "dua",
        name: "Daily Dua",
        icon: "د",
        score: (r) => (r.dua ? 1 : 0),
      },
      {
        key: "quran",
        name: "Quran Reading",
        icon: "ق",
        score: (r) => (r.quran?.surah ? 1 : 0),
      },
      {
        key: "prayers",
        name: "Five Daily Prayers",
        icon: "◷",
        score: (r) =>
          Object.values(r.prayers || {}).filter((p) => p.performed).length / 5,
      },
      {
        key: "adhkar",
        name: "Daily Adhkar",
        icon: "ض",
        score: (r) => Object.values(r.adhkar || {}).filter(Boolean).length / 4,
      },
    ];
  },
  dailyScore(record) {
    if (!record) return 0;
    const vals = this.activityList().map((a) => Math.min(a.score(record), 1));
    return Math.round((vals.reduce((s, v) => s + v, 0) / vals.length) * 100);
  },
  statusForDate(date) {
    const key = typeof date === "string" ? date : Storage.dateKey(date);
    const today = Storage.dateKey();
    const rec = this.state.records[this.user.id]?.[key];
    if (key > today) return "upcoming";
    if (key === today) {
      if (!rec) return "partial";
      const score = this.dailyScore(rec);
      return score >= 100 ? "completed" : score > 0 ? "partial" : "partial";
    }
    if (!rec) return "missed";
    const score = this.dailyScore(rec);
    return score >= 100 ? "completed" : score > 0 ? "partial" : "missed";
  },
  renderDashboard() {
    const selectedDate = this.selectedDate || Storage.dateKey();
    const existing = this.state.records[this.user.id]?.[selectedDate];
    const rec = existing || Storage.createRecord();
    const score = this.dailyScore(rec);
    const info = Storage.challengeInfo(
      this.state,
      new Date(selectedDate + "T12:00:00"),
    );
    const challengeProgress = Math.max(
      0,
      Math.min(100, Math.round((info.day / 30) * 100)),
    );
    const complete = this.activityList().filter(
      (a) => a.score(rec) >= 1,
    ).length;
    const greet = this.greeting();
    const dateLabel = this.formatDate(selectedDate);
    document.getElementById("page-dashboard").innerHTML =
      `<div class="welcome"><div><h2>${greet}</h2><p>${this.escape(this.user.fullName)} · ${dateLabel} · ${this.T("day")} ${info.day} ${this.T("of")} 30</p></div></div><div class="grid grid-2"><div class="card"><div class="card-title"><h3>30-Day Challenge</h3><small>${challengeProgress}%</small></div><div class="progress-wrap"><div class="progress-meta"><span>${this.T("day")} ${info.day}</span><span>${info.remaining} ${this.T("remaining")}</span></div><div class="progress"><div class="progress-bar gold" style="width:${challengeProgress}%"></div></div></div></div><div class="card"><div class="card-title"><h3>${selectedDate === Storage.dateKey() ? this.T("today") : dateLabel}</h3><small>${score}%</small></div><div class="progress-wrap"><div class="progress-meta"><span>${complete} ${this.T("completed")}</span><span>${8 - complete} ${this.T("incomplete")}</span></div><div class="progress"><div class="progress-bar success" style="width:${score}%"></div></div></div></div></div><div class="grid grid-4" style="margin-top:16px">${this.activityList()
        .map((a) => {
          const s = Math.min(Math.round(a.score(rec) * 100), 100);
          return `<div class="card activity-card"><div class="activity-icon">${a.icon}</div><div><h3>${a.name}</h3><p>${s}% complete</p></div><button class="icon-btn" data-quick="tracker" aria-label="Open ${a.name}">›</button></div>`;
        })
        .join(
          "",
        )}</div><div class="grid grid-2" style="margin-top:16px"><div class="card"><div class="card-title"><h3>${this.T("prayers")}</h3><small>${Object.values(rec.prayers).filter((p) => p.performed).length}/5</small></div>${Object.entries(
        rec.prayers,
      )
        .map(
          ([name, p]) =>
            `<div class="setting-row"><div class="setting-info"><strong>${name}</strong></div><span class="status ${p.performed ? "complete" : "missed"}">${p.performed ? this.T("completed") : this.T("incomplete")}</span></div>`,
        )
        .join(
          "",
        )}</div><div class="card"><div class="card-title"><h3>${this.T("quran")}</h3><small>${rec.quran.surah ? this.escape(rec.quran.surah) : "No entry"}</small></div><div class="quick-grid"><button data-quick="tracker">Add reading</button><button data-quick="history">View history</button><button data-quick="calendar">Open calendar</button><button data-quick="reports">Create report</button></div></div></div>`;
    const welcome = document.querySelector("#page-dashboard .welcome");
    if (welcome) {
      const control = document.createElement("div");
      control.className = "toolbar-actions";
      control.innerHTML = `<input id="dashboard-date" type="date" class="field-input" value="${selectedDate}" aria-label="Dashboard date">`;
      welcome.appendChild(control);
      document
        .getElementById("dashboard-date")
        .addEventListener("change", (e) => {
          if (!e.target.value) return;
          this.selectedDate = e.target.value;
          sessionStorage.setItem("noor30.selectedDate", this.selectedDate);
          this.renderDashboard();
          this.renderTracker();
          this.toast(
            "Dashboard updated for " + this.formatDate(this.selectedDate),
          );
        });
    }
    document
      .querySelectorAll("[data-quick]")
      .forEach((b) =>
        b.addEventListener("click", () => this.navigate(b.dataset.quick)),
      );
  },
  greeting() {
    const h = new Date().getHours();
    const lang = this.state?.globalSettings?.language || "en";
    if (lang === "so") {
      if (h < 12) return "Assalamu Alaikum · Subax Wacan";
      if (h < 17) return "Assalamu Alaikum · Duhur Wacan";
      if (h < 21) return "Assalamu Alaikum · Fiid Wacan";
      return "Assalamu Alaikum";
    }
    if (h < 12) return "Assalamu Alaikum · Good Morning";
    if (h < 17) return "Assalamu Alaikum · Good Afternoon";
    if (h < 21) return "Assalamu Alaikum · Good Evening";
    return "Assalamu Alaikum";
  },
  renderTracker() {
    const rec = Storage.ensureRecord(
        this.state,
        this.user.id,
        this.selectedDate,
      ),
      info = Storage.challengeInfo(
        this.state,
        new Date(this.selectedDate + "T12:00:00"),
      );
    const score = this.dailyScore(rec);
    document.getElementById("page-tracker").innerHTML =
      `<div class="section-toolbar"><div><h2>${this.T("dailyTracker")}</h2><small>${this.formatDate(this.selectedDate)} · ${this.T("day")} ${info.day} · ${score}%</small></div><div class="toolbar-actions"><input id="tracker-date" class="field-input" type="date" value="${this.selectedDate}" aria-label="Tracker date"></div></div><div class="grid grid-3"><div class="card counter-card"><h3>Taaj Dhikr</h3><div class="arabic">لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ</div><div id="taaj-value" class="counter-value">${rec.taaj}</div><div class="progress"><div class="progress-bar" style="width:${Math.min((rec.taaj / 100) * 100, 100)}%"></div></div><div class="counter-controls"><button data-counter="taaj" data-change="-1">−</button><button class="increment" data-counter="taaj" data-change="1">+</button><button data-counter="taaj" data-change="10">+10</button></div><button class="reset-btn" data-reset-counter="taaj">Reset with confirmation</button></div><div class="card counter-card"><h3>Salawat Ibrahimiyyah</h3><div class="arabic">صَلَّى اللهُ عَلَيْهِ وَسَلَّمَ</div><div id="salawat-value" class="counter-value">${rec.salawat}</div><div class="progress"><div class="progress-bar" style="width:${Math.min((rec.salawat / (this.state.globalSettings.salawatTarget || 100)) * 100, 100)}%"></div></div><div class="counter-controls"><button data-counter="salawat" data-change="-1">−</button><button class="increment" data-counter="salawat" data-change="1">+</button><button data-counter="salawat" data-change="10">+10</button></div><button class="reset-btn" data-reset-counter="salawat">Reset with confirmation</button></div><div class="card counter-card"><h3>Istighfar</h3><div class="arabic">أَسْتَغْفِرُ اللَّهَ</div><div id="istighfar-value" class="counter-value">${rec.istighfar}</div><div class="progress"><div class="progress-bar" style="width:${Math.min((rec.istighfar / 500) * 100, 100)}%"></div></div><div class="counter-controls"><button data-counter="istighfar" data-change="-1">−</button><button class="increment" data-counter="istighfar" data-change="1">+</button><button data-counter="istighfar" data-change="10">+10</button></div><button class="reset-btn" data-reset-counter="istighfar">Reset with confirmation</button></div></div><div class="grid grid-2" style="margin-top:16px"><div class="card"><div class="card-title"><h3>Daily Checklists</h3></div><div class="checklist"><label class="check-row-card"><input type="checkbox" data-check="baqarah" ${rec.baqarah ? "checked" : ""}> Surah Al-Baqarah</label><label class="check-row-card"><input type="checkbox" data-check="dua" ${rec.dua ? "checked" : ""}> Daily Dua</label><label class="check-row-card"><input type="checkbox" data-check="adhkar.morning" ${rec.adhkar.morning ? "checked" : ""}> Morning Adhkar</label><label class="check-row-card"><input type="checkbox" data-check="adhkar.evening" ${rec.adhkar.evening ? "checked" : ""}> Evening Adhkar</label><label class="check-row-card"><input type="checkbox" data-check="adhkar.sleeping" ${rec.adhkar.sleeping ? "checked" : ""}> Sleeping Adhkar</label><label class="check-row-card"><input type="checkbox" data-check="adhkar.other" ${rec.adhkar.other ? "checked" : ""}> Other Daily Adhkar</label></div></div><div class="card"><div class="card-title"><h3>${this.T("quran")}</h3></div><div class="form-grid"><div class="field"><label>Surah name</label><input id="quran-surah" class="field-input" value="${this.escape(rec.quran.surah)}"></div><div class="field"><label>Page or verse</label><input id="quran-page" class="field-input" value="${this.escape(rec.quran.page)}"></div></div><div class="field" style="margin-top:12px"><label>Reading notes</label><textarea id="quran-notes">${this.escape(rec.quran.notes)}</textarea></div><button id="save-quran" class="btn primary" style="margin-top:10px">${this.T("save")}</button></div></div><div class="card" style="margin-top:16px"><div class="card-title"><h3>${this.T("prayers")}</h3></div><div class="prayer-grid">${Object.entries(
        rec.prayers,
      )
        .map(
          ([name, p]) =>
            `<div class="prayer-card card"><h3>${name}</h3><div class="prayer-options">${[
              ["performed", "Performed"],
              ["within", "Within time"],
              ["congregation", "Congregation"],
              ["sunnah", "Sunnah"],
              ["dua", "Post-prayer Dua"],
            ]
              .map(
                ([key, label]) =>
                  `<label class="prayer-option"><input type="checkbox" data-prayer="${name}" data-prayer-field="${key}" ${p[key] ? "checked" : ""}> ${label}</label>`,
              )
              .join("")}</div></div>`,
        )
        .join("")}</div></div>`;
    this.bindTracker();
  },
  bindTracker() {
    document.getElementById("tracker-date").addEventListener("change", (e) => {
      this.selectedDate = e.target.value;
      sessionStorage.setItem("noor30.selectedDate", this.selectedDate);
      this.renderTracker();
      this.renderDashboard();
      this.toast("Dashboard updated for " + this.formatDate(this.selectedDate));
    });
    document
      .querySelectorAll("[data-counter]")
      .forEach((b) =>
        b.addEventListener("click", () =>
          this.changeCounter(b.dataset.counter, Number(b.dataset.change)),
        ),
      );
    document
      .querySelectorAll("[data-reset-counter]")
      .forEach((b) =>
        b.addEventListener("click", () =>
          this.confirmModal("Reset counter", "Reset this counter to 0?", () =>
            this.changeCounter(b.dataset.resetCounter, 0, true),
          ),
        ),
      );
    document
      .querySelectorAll("[data-check]")
      .forEach((c) =>
        c.addEventListener("change", () => this.updateChecklist(c)),
      );
    document
      .querySelectorAll("[data-prayer]")
      .forEach((c) => c.addEventListener("change", () => this.updatePrayer(c)));
    document
      .getElementById("save-quran")
      .addEventListener("click", () => this.saveQuran());
  },
  changeCounter(key, change, reset = false) {
    const state = Storage.load(),
      rec = Storage.ensureRecord(state, this.user.id, this.selectedDate);
    rec[key] = reset ? 0 : Math.max(0, rec[key] + change);
    rec.updatedAt = new Date().toISOString();
    Storage.save(state);
    this.state = state;
    sessionStorage.setItem("noor30.selectedDate", this.selectedDate);
    this.renderTracker();
    this.renderDashboard();
  },
  updateChecklist(input) {
    const state = Storage.load(),
      rec = Storage.ensureRecord(state, this.user.id, this.selectedDate);
    if (input.dataset.check.includes(".")) {
      const [group, key] = input.dataset.check.split(".");
      rec[group][key] = input.checked;
    } else rec[input.dataset.check] = input.checked;
    rec.updatedAt = new Date().toISOString();
    Storage.save(state);
    this.state = state;
    this.renderDashboard();
  },
  updatePrayer(input) {
    const state = Storage.load(),
      rec = Storage.ensureRecord(state, this.user.id, this.selectedDate);
    rec.prayers[input.dataset.prayer][input.dataset.prayerField] =
      input.checked;
    rec.updatedAt = new Date().toISOString();
    Storage.save(state);
    this.state = state;
    this.renderDashboard();
  },
  saveQuran() {
    const state = Storage.load(),
      rec = Storage.ensureRecord(state, this.user.id, this.selectedDate);
    rec.quran.surah = document.getElementById("quran-surah").value.trim();
    rec.quran.page = document.getElementById("quran-page").value.trim();
    rec.quran.notes = document.getElementById("quran-notes").value.trim();
    rec.updatedAt = new Date().toISOString();
    if (
      rec.quran.surah &&
      !rec.quran.entries.some((e) => e.date === this.selectedDate)
    )
      rec.quran.entries.push({
        date: this.selectedDate,
        surah: rec.quran.surah,
        page: rec.quran.page,
        notes: rec.quran.notes,
      });
    Storage.save(state);
    this.state = state;
    this.toast("Quran reading saved");
    this.renderDashboard();
  },
  renderCalendar() {
    const start = new Date(
      this.state.globalSettings.challengeStart + "T12:00:00",
    );
    const cells = [];
    for (let i = 0; i < 30; i++) {
      const d = new Date(start.getTime() + i * 86400000),
        key = Storage.dateKey(d),
        status = this.statusForDate(key);
      cells.push(
        `<button class="calendar-day ${status === "completed" ? "completed" : status === "partial" ? "partial" : status === "missed" ? "missed" : "upcoming"} ${key === Storage.dateKey() ? "current" : ""}" data-calendar-date="${key}"><strong>${d.getDate()}</strong><small>${status === "completed" ? "●" : status === "partial" ? "◐" : status === "missed" ? "×" : ""}</small></button>`,
      );
    }
    document.getElementById("page-calendar").innerHTML =
      `<div class="section-toolbar"><h2>September Challenge Calendar</h2></div><div class="card"><div class="progress-meta"><span>● Completed</span><span>◐ Partial</span><span>× Missed</span><span>Gray Upcoming</span></div><div class="calendar-grid">${cells.join("")}</div></div>`;
    document.querySelectorAll("[data-calendar-date]").forEach((b) =>
      b.addEventListener("click", () => {
        this.selectedDate = b.dataset.calendarDate;
        sessionStorage.setItem("noor30.selectedDate", this.selectedDate);
        this.navigate("dashboard");
        this.renderDashboard();
      }),
    );
  },
  renderHistory() {
    const rows = Object.entries(this.state.records[this.user.id] || {})
      .filter(
        ([, r]) =>
          r.updatedAt ||
          r.taaj ||
          r.salawat ||
          r.istighfar ||
          r.baqarah ||
          r.dua ||
          r.quran.surah,
      )
      .sort(([a], [b]) => b.localeCompare(a));
    document.getElementById("page-history").innerHTML =
      `<div class="section-toolbar"><h2>Worship History</h2></div><div class="history-list">${
        rows.length
          ? rows
              .map(([date, r]) => {
                const score = this.dailyScore(r);
                const status =
                  score >= 100 ? "completed" : score > 0 ? "partial" : "missed";
                return `<div class="card history-row"><strong>${this.formatDate(date)}</strong><span>${Object.values(r.prayers).filter((p) => p.performed).length}/5 prayers · ${r.quran.surah || "No Quran entry"}</span><span class="status ${status}">${score}%</span></div>`;
              })
              .join("")
          : `<div class="card"><p>No worship history yet. Start with the Daily Tracker.</p></div>`
      }</div>`;
  },
  renderStatistics() {
    const records = this.state.records[this.user.id] || {},
      entries = Object.values(records),
      dates = Object.keys(records)
        .filter((k) => entries[Object.keys(records).indexOf(k)])
        .sort();
    const scores = dates.map((d) => this.dailyScore(records[d])),
      overall = scores.length
        ? Math.round(scores.reduce((a, b) => a + b, 0) / scores.length)
        : 0;
    const info = Storage.challengeInfo(this.state);
    const activityStats = this.activityList().map((a) => ({
      name: a.name,
      value: Math.round(
        entries.length
          ? (entries.reduce((sum, r) => sum + Math.min(a.score(r), 1), 0) /
              entries.length) *
              100
          : 0,
      ),
    }));
    document.getElementById("page-statistics").innerHTML =
      `<div class="section-toolbar"><h2>${this.T("statistics")}</h2></div><div class="grid grid-3"><div class="card"><small>Overall Challenge</small><div class="stat-number">${overall}%</div></div><div class="card"><small>Records Saved</small><div class="stat-number">${entries.length}</div></div><div class="card"><small>Current Challenge Day</small><div class="stat-number">${info.day}/30</div></div></div><div class="card" style="margin-top:16px"><div class="card-title"><h3>Activity Comparison</h3></div>${activityStats.map((s) => `<div class="progress-wrap"><div class="progress-meta"><span>${s.name}</span><span>${s.value}%</span></div><div class="progress"><div class="progress-bar" style="width:${s.value}%"></div></div></div>`).join("")}</div><div class="grid grid-2" style="margin-top:16px"><div class="card"><div class="card-title"><h3>Prayer Summary</h3></div>${[
        "Fajr",
        "Dhuhr",
        "Asr",
        "Maghrib",
        "Isha",
      ]
        .map((name) => {
          const count = entries.filter(
            (r) => r.prayers[name]?.performed,
          ).length;
          return `<div class="progress-wrap"><div class="progress-meta"><span>${name}</span><span>${count} days</span></div></div>`;
        })
        .join(
          "",
        )}</div><div class="card"><div class="card-title"><h3>Dhikr Totals</h3></div><div class="stat-number">${entries.reduce((s, r) => s + (r.taaj || 0) + (r.salawat || 0) + (r.istighfar || 0), 0)}</div><small>Combined recorded count</small></div></div>`;
  },
  renderReports() {
    document.getElementById("page-reports").innerHTML =
      `<div class="section-toolbar"><h2>${this.T("reports")}</h2></div><div class="grid grid-3"><div class="card"><h3>Daily Report</h3><p>Generate today's local activity report.</p><button class="btn primary" data-report="daily">Generate</button></div><div class="card"><h3>Weekly Report</h3><p>Summarize the latest seven saved days.</p><button class="btn primary" data-report="weekly">Generate</button></div><div class="card"><h3>30-Day Report</h3><p>Summarize the complete challenge period.</p><button class="btn primary" data-report="full">Generate</button></div><div class="card"><h3>Prayer Report</h3><button class="btn secondary" data-report="prayer">Generate</button></div><div class="card"><h3>Quran Report</h3><button class="btn secondary" data-report="quran">Generate</button></div><div class="card"><h3>Dhikr Report</h3><button class="btn secondary" data-report="dhikr">Generate</button></div><div class="card"><h3>Activity Report</h3><button class="btn secondary" data-report="activity">Generate</button></div></div><div class="card" style="margin-top:16px"><div class="card-title"><h3>Data &amp; Export</h3></div><div class="toolbar-actions"><button class="btn primary" id="export-json">JSON Backup</button><button class="btn secondary" id="export-csv">CSV Export</button><button class="btn secondary" id="print-report">PDF / Print</button><button class="btn secondary" id="import-json">Import Backup</button><input id="backup-file" type="file" accept="application/json" hidden></div></div>`;
    this.bindReports();
  },
  bindReports() {
    document
      .querySelectorAll("[data-report]")
      .forEach((b) =>
        b.addEventListener("click", () =>
          this.generateReport(b.dataset.report),
        ),
      );
    document
      .getElementById("export-json")
      .addEventListener("click", () => this.exportJSON());
    document
      .getElementById("export-csv")
      .addEventListener("click", () => this.exportCSV());
    document
      .getElementById("print-report")
      .addEventListener("click", () => window.print());
    document
      .getElementById("import-json")
      .addEventListener("click", () =>
        document.getElementById("backup-file").click(),
      );
    document
      .getElementById("backup-file")
      .addEventListener("change", (e) => this.importJSON(e.target.files[0]));
  },
  generateReport(type) {
    const report = this.buildReport(type);
    const win = window.open("", "_blank");
    if (!win)
      return this.toast(
        "Pop-up blocked. Allow pop-ups to preview the report.",
        "error",
      );
    win.document.write(
      `<html><head><title>NOOR30 ${type} report</title><style>body{font-family:system-ui;padding:32px;color:#0f172a}h1{color:#0f766e}.section{border-bottom:1px solid #e2e8f0;padding:12px 0}pre{white-space:pre-wrap}</style></head><body><h1>NOOR30 ${type} report</h1>${report}</body></html>`,
    );
    win.document.close();
  },
  buildReport(type) {
    const rec = Storage.ensureRecord(
        this.state,
        this.user.id,
        Storage.dateKey(),
      ),
      records = this.state.records[this.user.id] || {};
    if (type === "daily")
      return `<div class="section"><strong>Today</strong><p>${this.dailyScore(rec)}% complete</p></div>`;
    if (type === "prayer")
      return `<div class="section"><pre>${JSON.stringify(rec.prayers, null, 2)}</pre></div>`;
    if (type === "quran")
      return `<div class="section"><p>${this.escape(rec.quran.surah || "No Quran entry")} · ${this.escape(rec.quran.page || "")}</p><p>${this.escape(rec.quran.notes || "")}</p></div>`;
    if (type === "dhikr")
      return `<div class="section"><p>Taaj: ${rec.taaj}</p><p>Salawat: ${rec.salawat}</p><p>Istighfar: ${rec.istighfar}</p></div>`;
    const vals = Object.values(records);
    return `<div class="section"><p>User: ${this.escape(this.user.fullName)}</p><p>Saved records: ${vals.length}</p><p>Challenge: ${this.state.globalSettings.challengeStart} to ${Storage.challengeInfo(this.state).end.toISOString().slice(0, 10)}</p></div>`;
  },
  exportJSON() {
    const payload = {
      version: 1,
      exportedAt: new Date().toISOString(),
      users: [this.user],
      account: this.user,
      preferences: {
        theme: this.state.globalSettings.theme,
        language: this.state.globalSettings.language,
        challengeStart: this.state.globalSettings.challengeStart,
        salawatTarget: this.state.globalSettings.salawatTarget,
      },
      records: { [this.user.id]: this.state.records[this.user.id] || {} },
      notifications: {
        [this.user.id]: this.state.notifications[this.user.id] || {},
      },
    };
    this.download(
      JSON.stringify(payload, null, 2),
      "noor30-" + this.user.username + "-" + Storage.dateKey() + ".json",
      "application/json",
    );
  },
  exportCSV() {
    const records = this.state.records[this.user.id] || {};
    const rows = [
      [
        "Date",
        "Taaj",
        "Salawat",
        "Istighfar",
        "Baqarah",
        "Daily Dua",
        "Quran Surah",
        "Quran Page",
        "Prayers Performed",
        "Adhkar Completed",
        "Daily Score",
      ],
    ];
    Object.entries(records).forEach(([date, r]) =>
      rows.push([
        date,
        r.taaj,
        r.salawat,
        r.istighfar,
        r.baqarah,
        r.dua,
        r.quran.surah,
        r.quran.page,
        Object.values(r.prayers).filter((p) => p.performed).length,
        Object.values(r.adhkar).filter(Boolean).length,
        this.dailyScore(r),
      ]),
    );
    const csv = rows
      .map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    this.download(
      csv,
      "noor30-" + this.user.username + "-" + Storage.dateKey() + ".csv",
      "text/csv",
    );
  },
  async importJSON(file) {
    if (!file) return;
    try {
      const data = JSON.parse(await file.text());
      if (!Storage.isValidBackup(data))
        throw new Error("Invalid NOOR30 backup.");
      this.confirmModal(
        "Restore backup",
        "This will replace the current account data and preferences. Continue?",
        () => {
          const state = Storage.load();
          state.users = data.users;
          state.records =
            data.records && typeof data.records === "object"
              ? data.records
              : state.records;
          state.notifications =
            data.notifications && typeof data.notifications === "object"
              ? data.notifications
              : state.notifications;
          if (data.preferences) {
            Object.assign(state.globalSettings, data.preferences);
          }
          state.currentUserId = state.users[0]?.id || null;
          Storage.save(state);
          location.reload();
        },
      );
    } catch (e) {
      this.toast(e.message, "error");
    }
  },
  renderNotifications() {
    const n = this.state.notifications[this.user.id] || {
      enabled: false,
      morning: { enabled: false, time: "06:30" },
      afternoon: { enabled: false, time: "13:00" },
      evening: { enabled: false, time: "18:30" },
      night: { enabled: false, time: "21:30" },
      incomplete: { enabled: false, time: "20:00" },
    };
    document.getElementById("page-notifications").innerHTML =
      `<div class="section-toolbar"><h2>${this.T("notifications")}</h2></div><div class="card"><p>Notifications run locally while the app is open. Closed-app delivery is not guaranteed by browser or operating system limitations.</p><div class="setting-row"><div class="setting-info"><strong>Enable Notifications</strong><small>Request browser notification permission</small></div><button class="toggle ${n.enabled ? "active" : ""}" data-notification-toggle="enabled"><span></span></button></div>${[
        ["morning", "Morning Reminder"],
        ["afternoon", "Afternoon Reminder"],
        ["evening", "Evening Reminder"],
        ["night", "Night Reminder"],
        ["incomplete", "Incomplete Activities Reminder"],
      ]
        .map(
          ([key, label]) =>
            `<div class="setting-row"><div class="setting-info"><strong>${label}</strong><small><input type="time" class="field-input" data-reminder-time="${key}" value="${n[key]?.time || "09:00"}"></small></div><button class="toggle ${n[key]?.enabled ? "active" : ""}" data-notification-toggle="${key}"><span></span></button></div>`,
        )
        .join("")}</div>`;
    this.bindNotifications();
  },
  bindNotifications() {
    document
      .querySelectorAll("[data-notification-toggle]")
      .forEach((b) =>
        b.addEventListener("click", () =>
          this.toggleNotification(b.dataset.notificationToggle, b),
        ),
      );
    document
      .querySelectorAll("[data-reminder-time]")
      .forEach((i) =>
        i.addEventListener("change", () => this.saveReminderTime(i)),
      );
  },
  async toggleNotification(key, button) {
    if (!this.state.notifications[this.user.id])
      this.state.notifications[this.user.id] = {
        enabled: false,
        morning: { enabled: false, time: "06:30" },
        afternoon: { enabled: false, time: "13:00" },
        evening: { enabled: false, time: "18:30" },
        night: { enabled: false, time: "21:30" },
        incomplete: { enabled: false, time: "20:00" },
      };
    const n = this.state.notifications[this.user.id];
    if (
      key === "enabled" &&
      "Notification" in window &&
      Notification.permission === "default"
    ) {
      const permission = await Notification.requestPermission();
      if (permission !== "granted") {
        this.toast("Notification permission was not granted", "error");
        return;
      }
    }
    if (key === "enabled") n.enabled = !n.enabled;
    else n[key].enabled = !n[key].enabled;
    Storage.save(this.state);
    button.classList.toggle(
      "active",
      key === "enabled" ? n.enabled : n[key].enabled,
    );
    this.toast("Reminder preference saved");
  },
  saveReminderTime(input) {
    if (!this.state.notifications[this.user.id]) return;
    this.state.notifications[this.user.id][input.dataset.reminderTime].time =
      input.value;
    Storage.save(this.state);
  },
  startNotifications() {
    if (!("Notification" in window) || Notification.permission !== "granted")
      return;
    if (this.notificationsTimer) return;
    this.notificationsTimer = setInterval(() => {
      const state = Storage.load(),
        user = state.users.find((u) => u.id === state.currentUserId);
      if (!user) return;
      const n = state.notifications[user.id];
      if (!n?.enabled) return;
      const now = new Date(),
        hh = String(now.getHours()).padStart(2, "0"),
        mm = String(now.getMinutes()).padStart(2, "0"),
        time = `${hh}:${mm}`;
      const rec = Storage.ensureRecord(state, user.id, Storage.dateKey()),
        score = this.dailyScore(rec);
      for (const key of [
        "morning",
        "afternoon",
        "evening",
        "night",
        "incomplete",
      ]) {
        if (
          n[key]?.enabled &&
          n[key].time === time &&
          !(key === "incomplete" && score >= 100) &&
          !sessionStorage.getItem("notified-" + Storage.dateKey() + "-" + key)
        ) {
          new Notification("NOOR30 Reminder", {
            body:
              key === "incomplete"
                ? `Your daily progress is ${score}% complete.`
                : `Time for your ${key} worship reminder.`,
            icon: "assets/images/icon.svg",
          });
          sessionStorage.setItem(
            "notified-" + Storage.dateKey() + "-" + key,
            "1",
          );
        }
      }
      Storage.save(state);
    }, 60000);
  },
  renderSettings() {
    const s = this.state.globalSettings;
    document.getElementById("page-settings").innerHTML =
      `<div class="section-toolbar"><h2>${this.T("settings")}</h2></div><div class="grid grid-2"><div class="card"><h3>Account Settings</h3><div class="settings-section"><div class="field"><label>Full Name</label><input id="setting-name" class="field-input" value="${this.escape(this.user.fullName)}"></div><div class="field"><label>Username</label><input class="field-input" value="${this.escape(this.user.username)}" disabled></div><button id="save-name" class="btn primary">Save Account</button><button id="change-password" class="btn secondary">Change Password</button></div></div><div class="card"><h3>Appearance &amp; Language</h3><div class="setting-row"><div class="setting-info"><strong>Dark Mode</strong></div><button class="toggle ${s.theme === "dark" ? "active" : ""}" id="setting-theme"><span></span></button></div><div class="setting-row"><div class="setting-info"><strong>Language</strong></div><select id="setting-language"><option value="en" ${s.language === "en" ? "selected" : ""}>English</option><option value="so" ${s.language === "so" ? "selected" : ""}>Somali</option></select></div></div><div class="card"><h3>Challenge Settings</h3><div class="form-grid"><div class="field"><label>Challenge Start Date</label><input id="challenge-start" type="date" class="field-input" value="${s.challengeStart}"></div><div class="field"><label>Salawat Daily Target</label><input id="salawat-target" type="number" min="1" max="100000" class="field-input" value="${s.salawatTarget}"></div></div><small>Challenge duration remains fixed at 30 days.</small><button id="save-challenge" class="btn primary" style="margin-top:12px">Save Challenge Settings</button></div><div class="card"><h3>Local Accounts</h3><div id="account-list" class="settings-section"></div></div><div class="card"><h3>Data Management</h3><div class="settings-section"><button class="btn secondary" id="settings-export">Export Account Backup</button><button class="btn danger" id="clear-data">Clear This Account Data</button></div></div></div>`;
    this.bindSettings();
  },
  bindSettings() {
    document
      .getElementById("save-name")
      .addEventListener("click", () => this.saveName());
    document
      .getElementById("change-password")
      .addEventListener("click", () => this.changePasswordModal());
    document
      .getElementById("setting-theme")
      .addEventListener("click", () => this.toggleTheme());
    document
      .getElementById("setting-language")
      .addEventListener("change", (e) => {
        this.state.globalSettings.language = e.target.value;
        Storage.save(this.state);
        this.applyLanguage();
        this.renderAll();
      });
    document
      .getElementById("save-challenge")
      .addEventListener("click", () => this.saveChallenge());
    const list = document.getElementById("account-list");
    this.state.users.forEach((u) => {
      const b = document.createElement("button");
      b.className = "btn " + (u.id === this.user.id ? "primary" : "secondary");
      b.textContent = u.fullName + (u.id === this.user.id ? " (Current)" : "");
      b.addEventListener("click", () => {
        if (u.id !== this.user.id) {
          this.confirmModal("Switch Account", "Switch to this local account? You will need to log in again after closing the app.", () => {
            Auth.switchAccount(u.id);
            location.reload();
          });
        }
      });
      list.appendChild(b);
    });
    document
      .getElementById("settings-export")
      .addEventListener("click", () => this.exportJSON());
    document.getElementById("clear-data").addEventListener("click", () =>
      this.confirmModal(
        "Clear account data",
        "Delete all worship records for this account? The account will remain.",
        () => {
          const s = Storage.load();
          s.records[this.user.id] = {};
          Storage.save(s);
          this.state = s;
          this.toast("Account data cleared");
          this.renderAll();
        },
      ),
    );
  },
  saveName() {
    const name = document.getElementById("setting-name").value.trim();
    if (!name) return this.toast("Name cannot be empty", "error");
    const s = Storage.load(),
      u = s.users.find((x) => x.id === this.user.id);
    u.fullName = name;
    Storage.save(s);
    this.state = s;
    this.user = u;
    document.getElementById("sidebar-name").textContent = name;
    this.toast("Account saved");
  },
  changePasswordModal() {
    this.confirmModalWithFields(
      "Change Password",
      "Enter a new password.",
      `<div class="field"><label>New password</label><input id="new-password" type="password" class="field-input" minlength="6"></div><div class="field" style="margin-top:10px"><label>Confirm password</label><input id="confirm-password" type="password" class="field-input" minlength="6"></div>`,
      async () => {
        const p = document.getElementById("new-password").value,
          c = document.getElementById("confirm-password").value;
        if (p.length < 6 || p !== c)
          return this.toast(
            "Passwords must match and have at least 6 characters",
            "error",
          );
        const s = Storage.load(),
          u = s.users.find((x) => x.id === this.user.id),
          salt = Auth.randomSalt(),
          hash = await Auth.derive(p, salt);
        u.passwordSalt = salt;
        u.passwordHash = hash;
        Storage.save(s);
        this.closeModal();
        this.toast("Password changed");
      },
    );
  },
  saveChallenge() {
    const start = document.getElementById("challenge-start").value,
      target = Number(document.getElementById("salawat-target").value);
    if (!start || !Number.isInteger(target) || target < 1)
      return this.toast("Enter a valid start date and target", "error");
    const s = Storage.load();
    s.globalSettings.challengeStart = start;
    s.globalSettings.challengeDuration = 30;
    s.globalSettings.salawatTarget = target;
    Storage.save(s);
    this.state = s;
    this.toast("Challenge settings saved");
    this.renderAll();
  },
  download(text, name, type) {
    const blob = new Blob([text], { type }),
      url = URL.createObjectURL(blob),
      a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 500);
  },
  confirmModal(title, body, onConfirm) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").textContent = body;
    document.getElementById("modal-confirm").textContent = this.T("confirm");
    document.getElementById("modal").classList.remove("hidden");
    document.getElementById("modal-cancel").classList.remove("hidden");
    document.getElementById("modal-confirm").onclick = () => {
      this.closeModal();
      onConfirm();
    };
  },
  confirmModalWithFields(title, body, html, onConfirm) {
    document.getElementById("modal-title").textContent = title;
    document.getElementById("modal-body").innerHTML = body + html;
    document.getElementById("modal-confirm").textContent = this.T("confirm");
    document.getElementById("modal").classList.remove("hidden");
    document.getElementById("modal-cancel").classList.remove("hidden");
    document.getElementById("modal-confirm").onclick = onConfirm;
  },
  closeModal() {
    document.getElementById("modal").classList.add("hidden");
    document.getElementById("modal-cancel").classList.remove("hidden");
  },
  toast(message, type = "success") {
    const t = document.createElement("div");
    t.className = "toast";
    if (type === "error") t.style.background = "var(--danger)";
    t.textContent = message;
    document.getElementById("toast-container").appendChild(t);
    setTimeout(() => t.remove(), 3500);
  },
  formatDate(date) {
    const d = typeof date === "string" ? new Date(date + "T12:00:00") : date;
    return d.toLocaleDateString(
      this.state?.globalSettings?.language === "so" ? "so-SO" : "en-US",
      { day: "numeric", month: "short", year: "numeric" },
    );
  },
  escape(value) {
    return String(value ?? "").replace(
      /[&<>'"]/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          "'": "&#39;",
          '"': "&quot;",
        })[c],
    );
  },
  toggleMobileMenu(open) {
    const sidebar = document.querySelector(".sidebar");
    const backdrop = document.getElementById("sidebar-backdrop");
    if (!sidebar) return;
    const shouldOpen =
      typeof open === "boolean" ? open : !sidebar.classList.contains("open");
    sidebar.classList.toggle("open", shouldOpen);
    backdrop?.classList.toggle("visible", shouldOpen);
    backdrop?.setAttribute("aria-hidden", shouldOpen ? "false" : "true");
    document.body.classList.toggle("menu-open", shouldOpen);
  },
  setupInstall() {
    this.deferredInstallPrompt = null;
    const btn = document.getElementById("install-btn");
    if (!btn) return;
    const update = () => this.updateInstallButton();
    window.addEventListener("beforeinstallprompt", (e) => {
      e.preventDefault();
      this.deferredInstallPrompt = e;
      update();
    });
    window.addEventListener("appinstalled", () => {
      this.deferredInstallPrompt = null;
      this.toast("NOOR30 installed successfully");
      update();
    });
    if (window.matchMedia) {
      const mq = window.matchMedia("(display-mode: standalone)");
      const handler = () => update();
      if (mq.addEventListener) mq.addEventListener("change", handler);
      else if (mq.addListener) mq.addListener(handler);
    }
    update();
  },
  isStandalone() {
    return (
      window.matchMedia?.("(display-mode: standalone)")?.matches ||
      window.navigator.standalone === true
    );
  },
  isIos() {
    return /iphone|ipad|ipod/i.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  },
  updateInstallButton() {
    const buttons = [document.getElementById("install-btn"), document.getElementById("install-btn-auth")].filter(Boolean);
    if (!buttons.length) return;
    const standalone = this.isStandalone();
    buttons.forEach((btn) => {
      if (standalone) {
        btn.classList.add("hidden");
        btn.disabled = true;
      } else {
        btn.classList.remove("hidden");
        btn.disabled = false;
        btn.textContent = this.T("installApp") || "Install App";
      }
    });
  },
  async handleInstallClick() {
    if (this.isStandalone()) {
      this.toast("NOOR30 is already installed");
      this.updateInstallButton();
      return;
    }
    if (this.deferredInstallPrompt) {
      this.deferredInstallPrompt.prompt();
      try {
        const choice = await this.deferredInstallPrompt.userChoice;
        if (choice?.outcome === "accepted") {
          this.toast("Install prompt accepted");
        } else {
          this.toast("Install prompt dismissed");
        }
      } catch (e) {
        this.toast("Install prompt could not be completed", "error");
      }
      this.deferredInstallPrompt = null;
      this.updateInstallButton();
      return;
    }
    this.showInstallInstructions();
  },
  showInstallInstructions() {
    const body = document.getElementById("install-modal-body");
    const title = document.getElementById("install-modal-title");
    if (!body || !title) return;
    title.textContent = this.T("installApp") || "Install App";
    const isIos = this.isIos();
    const isAndroid = /android/i.test(navigator.userAgent);
    let html = "";
    if (isIos) {
      html = `<p>On iPhone/iPad, Safari does not support the automatic install prompt.</p>
        <ul>
          <li>Open NOOR30 in Safari.</li>
          <li>Tap the Share button.</li>
          <li>Choose <strong>Add to Home Screen</strong>.</li>
          <li>Open it from your Home Screen for app mode.</li>
        </ul>`;
    } else if (isAndroid) {
      html = `<p>If the install prompt is not available in this browser:</p>
        <ul>
          <li>Open the browser menu (⋮).</li>
          <li>Tap <strong>Install app</strong> or <strong>Add to Home screen</strong>.</li>
          <li>Use Chrome for the best PWA install support.</li>
        </ul>`;
    } else {
      html = `<p>This browser may not support one-click PWA installation.</p>
        <ul>
          <li>On desktop Chrome/Edge, use the install icon in the address bar or browser menu.</li>
          <li>On unsupported browsers, bookmark this page for quick access.</li>
        </ul>`;
    }
    html += `<p class="muted">NOOR30 works offline after it has been opened once and cached by the service worker.</p>`;
    body.innerHTML = html;
    document.getElementById("install-modal").classList.remove("hidden");
  },
  closeInstallModal() {
    document.getElementById("install-modal")?.classList.add("hidden");
  },
};
document.addEventListener("DOMContentLoaded", () => App.init());
