const { copyFileSync, mkdirSync } = require("node:fs");
const { resolve } = require("node:path");

const projectRoot = resolve(__dirname, "..");
const publicDirectory = resolve(projectRoot, "public");
const outputDirectory = resolve(projectRoot, "dist");

mkdirSync(outputDirectory, { recursive: true });

for (const file of ["robots.txt", "sitemap.xml"]) {
  copyFileSync(
    resolve(publicDirectory, file),
    resolve(outputDirectory, file),
  );
}
