import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      "/backend_dev": {
        target: "https://backend.jotish.in",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
