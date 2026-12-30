// Builds public/Resume.pdf from resume/Resume_Arch.tex without the phone or personal email.
// Needs a LaTeX install (pdflatex).
import { execFileSync } from "node:child_process";
import { copyFileSync, mkdtempSync, rmSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const out = mkdtempSync(join(tmpdir(), "resume-"));
try {
	execFileSync(
		"pdflatex",
		["-interaction=nonstopmode", "-halt-on-error", `-output-directory=${out.replaceAll("\\", "/")}`, "-jobname=Resume", "\\def\\publicresume{1}\\input{Resume_Arch.tex}"],
		{ cwd: "resume", stdio: ["ignore", "ignore", "inherit"] },
	);
	copyFileSync(join(out, "Resume.pdf"), "public/Resume.pdf");
	console.log("Wrote public/Resume.pdf");
} finally {
	rmSync(out, { recursive: true, force: true });
}
