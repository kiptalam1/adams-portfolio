const { execFileSync } = require("node:child_process");
const { existsSync, mkdirSync } = require("node:fs");
const path = require("node:path");

const assetsDirectory = path.join(__dirname, "..", "src", "assets");
const outputDirectory = path.join(assetsDirectory, "responsive");
const widths = [480, 960, 1440];

const projectImages = [
  "kazi-preview",
  "products",
  "housekonekt",
  "workspaces",
];

if (!existsSync(outputDirectory)) {
  mkdirSync(outputDirectory, { recursive: true });
}

for (const imageName of projectImages) {
  const sourcePath = path.join(assetsDirectory, `${imageName}.webp`);

  if (!existsSync(sourcePath)) {
    throw new Error(`Missing source image: ${sourcePath}`);
  }

  for (const width of widths) {
    const outputPath = path.join(
      outputDirectory,
      `${imageName}-${width}.webp`,
    );

    try {
      execFileSync(
        "cwebp",
        [
          "-quiet",
          "-lossless",
          "-resize",
          String(width),
          "0",
          sourcePath,
          "-o",
          outputPath,
        ],
        { stdio: "inherit" },
      );
    } catch (error) {
      if (error.code === "ENOENT") {
        throw new Error(
          "cwebp is required. Install the WebP tools before generating responsive images.",
        );
      }

      throw error;
    }

    console.log(`Generated ${path.relative(process.cwd(), outputPath)}`);
  }
}

console.log("Responsive project images generated.");
