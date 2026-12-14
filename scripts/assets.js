import fs from "node:fs";
import { createHash } from "node:crypto";
import { certificates, resumes, projects } from "../src/data.js";
const reviewed = [...resumes, ...certificates];
const seen = new Set(),
  meta = {},
  hashes = new Set();
const copy = new Map(
  ["robots.txt", "sitemap.xml", "ms.svg", "social.jpg"].map((f) => [
    f,
    "public/" + f,
  ]),
);
for (const { id, file } of reviewed) {
  if (
    seen.has(file) ||
    meta[id] ||
    !/^[a-z0-9-]+$/.test(id) ||
    !/^(MyCV|MYCertificant)\/[^/\\]+\.(pdf|png|jpe?g|webp)$/i.test(file)
  )
    throw Error(file);
  seen.add(file);
  const hash = createHash("sha256").update(fs.readFileSync(file)).digest("hex");
  if (hashes.has(hash)) throw Error("Duplicate document: " + file);
  hashes.add(hash);
  const ext = file.split(".").pop().toLowerCase();
  const path = "docs/" + id + "." + ext;
  const thumb = "previews/" + id + ".webp";
  copy.set(thumb, "public/" + thumb);
  const pages = [];
  if (ext === "pdf") {
    while (
      fs.existsSync("public/previews/" + id + "-" + pages.length + ".webp")
    ) {
      const page = "previews/" + id + "-" + pages.length + ".webp";
      pages.push(page);
      copy.set(page, "public/" + page);
    }
    if (!pages.length) throw Error("Generate previews for " + file);
  } else pages.push(path);
  copy.set(path, file);
  meta[id] = {
    path,
    thumb,
    pages,
    kb: Math.ceil(fs.statSync(file).size / 1024),
  };
}
for (const role of resumes) {
  for (const id of role.projects)
    if (!projects.some((p) => p.id === id)) throw Error(id);
  for (const id of role.certificates)
    if (!certificates.some((c) => c.id === id)) throw Error(id);
}
for (const dir of ["MYCertificant", "MyCV"])
  for (const f of fs.readdirSync(dir, { recursive: true })) {
    const path = dir + "/" + f.replaceAll("\\", "/");
    if (/\.(pdf|jpe?g|png|webp)$/i.test(path) && !seen.has(path))
      console.warn("Review before including:", path);
  }
// Only approved originals and their referenced previews enter the Vite public directory.
const stage =
  "node_modules/.portfolio/" +
  createHash("sha256")
    .update(JSON.stringify([...copy]))
    .digest("hex")
    .slice(0, 16);
for (const dir of ["docs", "previews"])
  fs.mkdirSync(stage + "/" + dir, { recursive: true });
for (const [dest, source] of copy) fs.copyFileSync(source, stage + "/" + dest);
fs.writeFileSync("src/assets.json", JSON.stringify(meta, null, 2));
fs.writeFileSync("node_modules/.portfolio/stage.txt", stage);
