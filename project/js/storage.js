/**
 * =========================================================
 *  طبقة التخزين المحلي للعقود (localStorage)
 * =========================================================
 * تخزين بسيط داخل المتصفح - مناسب لمرحلة الـ MVP.
 * كل عقد يُحفظ ككائن JSON يحتوي على بيانات الإدخال كاملة،
 * بحيث يمكن إعادة توليد العقد أو تعديله لاحقًا.
 *
 * لاحقًا: يمكن استبدال هذه الدوال بسهولة بطبقة اتصال بقاعدة
 * بيانات حقيقية (مثل REST API) دون تغيير بقية الكود، طالما
 * التزمت نفس التوقيعات (نفس أسماء الدوال ومخرجاتها).
 * =========================================================
 */

const SX_STORAGE_KEY = "sx_contracts_v1";
const SX_COUNTER_KEY = "sx_contracts_counter_v1";

const SXStore = {
  getAll() {
    try {
      const raw = localStorage.getItem(SX_STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      console.error("SXStore.getAll error", e);
      return [];
    }
  },

  getById(id) {
    return this.getAll().find(c => c.id === id) || null;
  },

  save(contract) {
    const all = this.getAll();
    const idx = all.findIndex(c => c.id === contract.id);
    contract.updatedAt = new Date().toISOString();
    if (idx >= 0) {
      all[idx] = contract;
    } else {
      contract.createdAt = contract.createdAt || new Date().toISOString();
      all.unshift(contract);
    }
    localStorage.setItem(SX_STORAGE_KEY, JSON.stringify(all));
    return contract;
  },

  remove(id) {
    const all = this.getAll().filter(c => c.id !== id);
    localStorage.setItem(SX_STORAGE_KEY, JSON.stringify(all));
  },

  nextRefNumber(prefix) {
    let n = parseInt(localStorage.getItem(SX_COUNTER_KEY) || "0", 10) + 1;
    localStorage.setItem(SX_COUNTER_KEY, String(n));
    const year = new Date().getFullYear();
    return `${prefix}-${year}-${String(n).padStart(4, "0")}`;
  },

  newId() {
    return "c_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 8);
  }
};
