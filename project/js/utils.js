/**
 * دوال مساعدة عامة (تنسيق التواريخ، الأرقام، الخيارات)
 */

const SXUtils = {
  formatDate(isoDate) {
    if (!isoDate) return "—";
    const parts = String(isoDate).split("-");
    if (parts.length !== 3) return isoDate;
    const [y, m, d] = parts;
    return `${y}/${m}/${d}`;
  },

  formatMoney(num) {
    if (num === undefined || num === null || num === "") return "—";
    const n = Number(num);
    if (isNaN(n)) return num;
    return n.toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  },

  optionLabel(optionKey, value, lang) {
    const list = SX_OPTIONS[optionKey];
    if (!list) return value || "—";
    const found = list.find(o => o.value === value);
    if (!found) return value || "—";
    return lang === "en" ? found.en : found.ar;
  },

  esc(str) {
    if (str === undefined || str === null) return "";
    return String(str)
      .replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("'", "&#39;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;");
  },

  val(v, fallback) {
    if (v === undefined || v === null || v === "") return fallback !== undefined ? fallback : "—";
    return v;
  },

  todayISO() {
    return new Date().toISOString().slice(0, 10);
  },

  ordinalDay(n) {
    if (!n) return "";
    return `${n}`;
  }
};
