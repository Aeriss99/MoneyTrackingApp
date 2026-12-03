// Baca JSON dari localStorage tanpa membuat aplikasi crash kalau datanya rusak
// (misalnya terpotong, diedit manual, atau storage diblokir browser).
export function readJSON(key, fallback) {
  try {
    const saved = localStorage.getItem(key);
    return saved ? JSON.parse(saved) : fallback;
  } catch (error) {
    console.error(`Data "${key}" di localStorage rusak, memakai nilai default.`, error);
    return fallback;
  }
}
