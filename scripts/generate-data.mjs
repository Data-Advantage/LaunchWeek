// Bundles content/users/*.json and the AI-customizer templates into
// lib/generated/data.json, so pages and the Cloudflare Worker read them
// without filesystem access at runtime. Runs before `next build` and `next dev`.
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const usersDir = path.join(root, "content", "users");
const templatesDir = path.join(root, "content", "templates");
const outDir = path.join(root, "lib", "generated");

const users = fs.existsSync(usersDir)
  ? fs
      .readdirSync(usersDir)
      .filter((f) => f.endsWith(".json"))
      .sort()
      .map((f) => JSON.parse(fs.readFileSync(path.join(usersDir, f), "utf8")))
  : [];

const TEMPLATE_FILENAMES = {
  company: "COMPANY.md",
  marketing: "MARKETING.md",
  content: "CONTENT.md",
  outreach: "OUTREACH.md",
  support: "SUPPORT.md",
};

const templates = {};
for (const [key, filename] of Object.entries(TEMPLATE_FILENAMES)) {
  const file = path.join(templatesDir, filename);
  if (fs.existsSync(file)) templates[key] = fs.readFileSync(file, "utf8");
}

fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(path.join(outDir, "data.json"), JSON.stringify({ users, templates }));
console.log(`generate-data: ${users.length} user file(s), ${Object.keys(templates).length} template(s)`);
