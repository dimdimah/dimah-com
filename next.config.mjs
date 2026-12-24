import path from "node:path";

const emptyNodeModule = path.join(
  process.cwd(),
  "src/lib/empty-node-module.js"
);

/**
 * pptxgenjs mengimpor "node:fs" / "node:https" secara
 * dinamis, tapi hanya di jalur Node (menulis file ke disk). Di browser
 * cabang itu tidak pernah dijalankan — webpack tetap wajib me-resolve
 * request-nya dan gagal dengan UnhandledSchemeError.
 * Plugin mini ini meniru NormalModuleReplacementPlugin: ganti request
 * tersebut ke modul kosong sebelum resolusi.
 */
class ReplaceNodeBuiltinsPlugin {
  apply(compiler) {
    compiler.hooks.normalModuleFactory.tap(
      "ReplaceNodeBuiltinsPlugin",
      (normalModuleFactory) => {
        normalModuleFactory.hooks.beforeResolve.tap(
          "ReplaceNodeBuiltinsPlugin",
          (resolveData) => {
            if (
              resolveData.request === "node:fs" ||
              resolveData.request === "node:https"
            ) {
              resolveData.request = emptyNodeModule;
            }
          }
        );
      }
    );
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  devIndicators: false,
  webpack: (config) => {
    // Catatan: JANGAN arahkan pptxgenjs ke dist/pptxgen.bundle.js (UMD).
    // Bundle itu mengandalkan global JSZip dari tag <script> terpisah,
    // sehingga gagal runtime "JSZip is not defined" saat diimpor webpack.
    // Entry ESM resminya mengimpor jszip sebagai modul — aman di-bundle.
    // Dynamic import node:fs/node:https di dalamnya ditangani plugin
    // ReplaceNodeBuiltinsPlugin di bawah (hanya jalur Node, tak jalan
    // di browser).
    config.plugins.push(new ReplaceNodeBuiltinsPlugin());
    return config;
  },
};

export default nextConfig;
