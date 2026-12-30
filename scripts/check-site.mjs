// Checks the built site: required files, internal links and anchors, and basic page metadata.
import { existsSync, readFileSync, readdirSync } from "node:fs";

const problems = [];
for (const f of ["index.html", "about.html", "projects.html", "resume.html", "experience.html", "404.html", "CNAME", "Resume.pdf", "robots.txt", "sitemap-index.xml", "social.png", "favicon.ico", "icon-512.png"]) {
	if (!existsSync(`dist/${f}`)) problems.push(`missing ${f}`);
}
if (existsSync("dist/CNAME") && readFileSync("dist/CNAME", "utf8").trim() !== "alexboyle.net") problems.push("CNAME is wrong");

const resolve = (path) => (path === "/" ? "dist/index.html" : [`dist${path}`, `dist${path}.html`].find((p) => existsSync(p) && /\.\w+$/.test(p)));
for (const page of readdirSync("dist").filter((f) => f.endsWith(".html"))) {
	const html = readFileSync(`dist/${page}`, "utf8");
	if (!/<title>[^<]+<\/title>/.test(html)) problems.push(`${page}: no title`);
	if (page !== "experience.html" && (html.match(/<h1[\s>]/g) ?? []).length !== 1) problems.push(`${page}: needs exactly one h1`);
	for (const [img] of html.matchAll(/<img[^>]*>/g)) if (!/ alt="/.test(img)) problems.push(`${page}: image without alt`);
	for (const [, url] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
		if (/^(https?:|mailto:|data:)/.test(url)) continue;
		const [path, hash] = url.split("#");
		const target = path ? resolve(path) : `dist/${page}`;
		if (!target) problems.push(`${page}: broken link ${url}`);
		else if (hash && !readFileSync(target, "utf8").includes(`id="${hash}"`)) problems.push(`${page}: missing anchor ${url}`);
	}
}
if (problems.length) {
	console.error("Site check failed:\n  " + problems.join("\n  "));
	process.exit(1);
}
console.log("Site check passed.");
