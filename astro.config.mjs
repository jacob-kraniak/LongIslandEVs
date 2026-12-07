import { defineConfig } from "astro/config";
import { yamlPlugin } from "./yaml-plugin.mjs";

// Project Pages site: https://jacob-kraniak.github.io/LongIslandEVs/
export default defineConfig({
  site: "https://jacob-kraniak.github.io",
  base: "/LongIslandEVs/",
  integrations: [],
  vite: {
    plugins: [yamlPlugin()],
  },
});
