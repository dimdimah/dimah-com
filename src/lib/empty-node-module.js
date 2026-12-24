// Pengganti modul node:fs / node:https khusus bundle browser.
// pptxgenjs mengimpor keduanya hanya di jalur Node (tulis file ke disk);
// di browser cabang itu tidak pernah dijalankan. Modul kosong ini
// cukup supaya webpack bisa me-resolve dynamic import-nya.
const empty = {};
export default empty;
export const promises = {
  writeFile: async () => {},
  readFile: async () => "",
};
