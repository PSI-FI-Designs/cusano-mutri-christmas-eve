import { defineConfig } from "vite";
import { resolve } from "node:path";

export default defineConfig({
  server: { host: "127.0.0.1", port: 5173, strictPort: true },
  preview: { host: "127.0.0.1", port: 4173, strictPort: true },
  build: {
    target: "es2020",
    rollupOptions: {
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        b1: resolve(import.meta.dirname, "b1/index.html"),
        military: resolve(import.meta.dirname, "military/index.html"),
        tree: resolve(import.meta.dirname, "tree/index.html"),
      },
    },
  },
});
