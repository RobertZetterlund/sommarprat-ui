import { reactRouter } from "@react-router/dev/vite";
import { defineConfig } from "vite";
import { fileURLToPath } from "node:url";

export default defineConfig({
  // Serve SVGs as files so the existing img-src 'self' policy permits logos.
  build: { assetsInlineLimit: 0 },
  resolve: {
    alias: { "~": fileURLToPath(new URL("./app", import.meta.url)) },
  },
  plugins: [reactRouter()],
});
