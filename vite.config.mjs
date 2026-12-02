import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  resolve: {
    dedupe: ["react", "react-dom"],
  },
  build: {
    rollupOptions: {
      input: "portfolio.html",
    },
  },
});
