import type { Config } from "@react-router/dev/config";
import { vercelPreset } from "@vercel/react-router/vite";

export default {
  ssr: true,
  // Keep the standard server entry for npm start outside Vercel.
  presets: process.env.VERCEL ? [vercelPreset()] : [],
} satisfies Config;
