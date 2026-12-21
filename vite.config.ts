import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" keeps every asset path relative, so the build works both at
// sharvari-deshp.github.io/personal_website/ and at a custom domain root.
export default defineConfig({
  base: "./",
  plugins: [react()],
});
