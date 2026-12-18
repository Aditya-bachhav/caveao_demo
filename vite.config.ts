import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  server: { port: 5173, strictPort: true },
  // The standalone HTML embeds a single script and stylesheet. Keep the
  // deployable build split into cacheable files in its own directory.
  build:
    mode === "offline"
      ? {
          outDir: ".offline-dist",
          cssCodeSplit: false,
          rolldownOptions: { output: { codeSplitting: false } },
        }
      : {},
}));
