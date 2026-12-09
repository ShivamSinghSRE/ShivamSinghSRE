import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  publicDir: "../assets",
  server: { host: "127.0.0.1", port: 4173 },
  preview: { host: "127.0.0.1", port: 4173 },
  build: {
    outDir: "dist",
    assetsDir: "static",
    emptyOutDir: true,
    cssCodeSplit: false,
  },
});
