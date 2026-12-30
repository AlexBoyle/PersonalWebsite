// Fails if tracked files or the built site contain a phone number, an unapproved email,
// or anything stored in the gitignored resume/contact.tex. Never prints the match itself.
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";

const allowed = /^(contact@alexboyle\.net|noreply@anthropic\.com|\d+\+[\w-]+@users\.noreply\.github\.com)$/i;
const skip = /(^|\/)(package-lock\.json|docs\/static\/.*)$|\.(ico|jpe?g|png|webp|avif|woff2?|svg|map)$/i;
const email = /[\w.%+-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}\b/gi;
const phone = /(?<![\w.-])(?:\+?1[-. ]?)?(?:\(\d{3}\) ?|\d{3}[-. ])\d{3}[-. ]\d{4}(?![\w.-])/;

const files = new Set(
	execFileSync("git", ["ls-files", "-z", "--cached", "--others", "--exclude-standard"], { encoding: "utf8" }).split("\0").filter(Boolean),
);
if (existsSync("dist")) {
	for (const f of readdirSync("dist", { recursive: true, withFileTypes: true })) {
		if (f.isFile()) files.add(join(f.parentPath, f.name).replaceAll("\\", "/"));
	}
}

const secrets = [];
if (existsSync("resume/contact.tex")) {
	const tex = readFileSync("resume/contact.tex", "utf8");
	for (const [, name, value] of tex.matchAll(/\\newcommand\{\\my(\w+)\}\{([^}]*)\}/g)) {
		if (value.startsWith("[")) continue;
		if (name === "phone") {
			const d = value.replace(/\D/g, "").slice(-10);
			secrets.push(["private phone", new RegExp(`${d.slice(0, 3)}\\D{0,3}${d.slice(3, 6)}\\D{0,3}${d.slice(6)}`)]);
		} else secrets.push([`private ${name}`, new RegExp(value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i")]);
	}
}

const problems = [];
for (const file of files) {
	if (!existsSync(file)) continue;
	let text;
	if (file.endsWith(".pdf")) {
		try {
			text = execFileSync("pdftotext", [file, "-"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] });
		} catch {
			problems.push(`${file}: could not read PDF text (is pdftotext installed?)`);
			continue;
		}
	} else text = readFileSync(file, "latin1");
	for (const [name, re] of secrets) if (re.test(text)) problems.push(`${file}: contains ${name}`);
	if (skip.test(file)) continue;
	if (phone.test(text)) problems.push(`${file}: looks like a phone number`);
	if ((text.match(email) ?? []).some((e) => !allowed.test(e))) problems.push(`${file}: unapproved email address`);
}
if (problems.length) {
	console.error("Privacy check failed:\n  " + problems.join("\n  "));
	process.exit(1);
}
console.log(`Privacy check passed (${files.size} files).`);
