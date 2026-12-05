const Auth = {
  async derive(password, salt) {
    if (!window.crypto?.subtle)
      throw new Error("Password security requires HTTPS or localhost");
    const enc = new TextEncoder();
    const key = await crypto.subtle.importKey(
      "raw",
      enc.encode(password),
      "PBKDF2",
      false,
      ["deriveBits"],
    );
    const bits = await crypto.subtle.deriveBits(
      {
        name: "PBKDF2",
        salt: new Uint8Array(salt),
        iterations: 120000,
        hash: "SHA-256",
      },
      key,
      256,
    );
    return Array.from(new Uint8Array(bits))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
  },
  randomSalt() {
    return Array.from(crypto.getRandomValues(new Uint8Array(16)));
  },
  async register(fullName, username, password) {
    const state = Storage.load();
    const clean = username.trim().toLowerCase();
    if (!clean || !fullName.trim() || password.length < 6)
      return {
        ok: false,
        message:
          "Please complete all fields. Password must have at least 6 characters.",
      };
    if (state.users.some((u) => u.username === clean))
      return { ok: false, message: "This username is already registered." };
    const salt = this.randomSalt();
    const hash = await this.derive(password, salt);
    const user = {
      id:
        "u_" +
        Date.now().toString(36) +
        "_" +
        Math.random().toString(36).slice(2),
      fullName: fullName.trim(),
      username: clean,
      passwordSalt: salt,
      passwordHash: hash,
      createdAt: new Date().toISOString(),
    };
    state.users.push(user);
    state.currentUserId = user.id;
    state.rememberedUserId = user.id;
    state.records[user.id] = {};
    Storage.save(state);
    return { ok: true, user };
  },
  async login(username, password, remember) {
    const state = Storage.load();
    const user = state.users.find(
      (u) => u.username === username.trim().toLowerCase(),
    );
    if (!user) return { ok: false, message: "Invalid username or password." };
    const hash = await this.derive(password, user.passwordSalt);
    if (hash !== user.passwordHash)
      return { ok: false, message: "Invalid username or password." };
    state.currentUserId = user.id;
    state.rememberedUserId = remember ? user.id : null;
    Storage.save(state);
    return { ok: true, user };
  },
  logout() {
    const state = Storage.load();
    state.currentUserId = null;
    state.rememberedUserId = null;
    Storage.save(state);
  },
  switchAccount(id) {
    const state = Storage.load();
    if (!state.users.some((u) => u.id === id)) return false;
    state.currentUserId = id;
    state.rememberedUserId = id;
    return Storage.save(state);
  },
};
