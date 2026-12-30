import { defineConfig } from "astro/config";
import sitemap from "@astrojs/sitemap";

export default defineConfig({
	site: "https://alexboyle.net",
	// Emits about.html, resume.html, ... which GitHub Pages serves at /about, /resume, ...
	build: { format: "file" },
	trailingSlash: "never",
	integrations: [sitemap({ filter: (page) => !page.includes("/experience") })],
});
