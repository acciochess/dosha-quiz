import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// 👇 Replace YOUR_GITHUB_USERNAME and YOUR_REPO_NAME before deploying
// e.g. if your GitHub URL will be https://jaikishin.github.io/dosha-quiz/
// then set base: "/dosha-quiz/"
export default defineConfig({
  plugins: [react()],
  base: "/dosha-quiz/",
});
