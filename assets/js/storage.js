const STORAGE_KEY = "noor30.data.v1";
const Storage = {
  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return Storage.defaultState();
      const parsed = JSON.parse(raw);
      return Storage.validate(parsed) ? parsed : Storage.defaultState();
    } catch (e) {
      console.error("Storage load failed", e);
      return Storage.defaultState();
    }
  },
  save(state) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      return true;
    } catch (e) {
      console.error("Storage save failed", e);
      return false;
    }
  },
  defaultState() {
    const year = new Date().getFullYear();
    return {
      version: 1,
      users: [],
      currentUserId: null,
      rememberedUserId: null,
      globalSettings: {
        theme: "light",
        language: "en",
        challengeStart: `${year}-09-01`,
        challengeDuration: 30,
        salawatTarget: 100,
      },
      records: {},
      notifications: {},
      backupMeta: null,
    };
  },
  validate(state) {
    return (
      state &&
      Array.isArray(state.users) &&
      typeof state.records === "object" &&
      typeof state.globalSettings === "object"
    );
  },
  getUser(id) {
    return this.load().users.find((u) => u.id === id);
  },
  dateKey(date = new Date()) {
    const d = new Date(date);
    const y = d.getFullYear(),
      m = String(d.getMonth() + 1).padStart(2, "0"),
      da = String(d.getDate()).padStart(2, "0");
    return `${y}-${m}-${da}`;
  },
  getCurrentUser(state) {
    return state.users.find((u) => u.id === state.currentUserId) || null;
  },
  createRecord() {
    return {
      taaj: 0,
      salawat: 0,
      istighfar: 0,
      baqarah: false,
      dua: false,
      quran: { surah: "", page: "", notes: "", entries: [] },
      prayers: {
        Fajr: {
          performed: false,
          within: false,
          congregation: false,
          sunnah: false,
          dua: false,
        },
        Dhuhr: {
          performed: false,
          within: false,
          congregation: false,
          sunnah: false,
          dua: false,
        },
        Asr: {
          performed: false,
          within: false,
          congregation: false,
          sunnah: false,
          dua: false,
        },
        Maghrib: {
          performed: false,
          within: false,
          congregation: false,
          sunnah: false,
          dua: false,
        },
        Isha: {
          performed: false,
          within: false,
          congregation: false,
          sunnah: false,
          dua: false,
        },
      },
      adhkar: { morning: false, evening: false, sleeping: false, other: false },
      updatedAt: null,
    };
  },
  ensureRecord(state, userId, date) {
    if (!state.records[userId]) state.records[userId] = {};
    if (!state.records[userId][date])
      state.records[userId][date] = this.createRecord();
    return state.records[userId][date];
  },
  challengeInfo(state, date = new Date()) {
    const start = new Date(state.globalSettings.challengeStart + "T12:00:00");
    const today = new Date(date);
    today.setHours(12, 0, 0, 0);
    const diff = Math.round((today - start) / 86400000) + 1;
    const duration = 30;
    return {
      start,
      end: new Date(start.getTime() + 29 * 86400000),
      day: Math.max(1, Math.min(duration, diff)),
      remaining: Math.max(0, duration - Math.max(0, diff)),
      before: diff < 1,
      after: diff > duration,
      active: diff >= 1 && diff <= duration,
    };
  },
  statusForRecord(record) {
    if (!record) return "missed";
    let score = 0;
    score += Math.min(record.taaj / 100, 1);
    score += Math.min(
      record.salawat / (Storage.load().globalSettings.salawatTarget || 100),
      1,
    );
    score += Math.min(record.istighfar / 500, 1);
    score += record.baqarah ? 1 : 0;
    score += record.dua ? 1 : 0;
    const q = record.quran && record.quran.surah ? 1 : 0;
    score += q;
    score +=
      Object.values(record.prayers || {}).filter((p) => p.performed).length / 5;
    score += Object.values(record.adhkar || {}).filter(Boolean).length / 4;
    return score >= 7.95 ? "completed" : score > 0 ? "partial" : "missed";
  },
  isValidBackup(data) {
    if (
      !data ||
      data.version !== 1 ||
      !Array.isArray(data.users) ||
      typeof data.records !== "object"
    )
      return false;
    for (const u of data.users) {
      if (
        !u.id ||
        typeof u.fullName !== "string" ||
        typeof u.username !== "string" ||
        typeof u.passwordSalt !== "string" ||
        typeof u.passwordHash !== "string"
      )
        return false;
    }
    return true;
  },
};
