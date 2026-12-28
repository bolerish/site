import { existsSync } from "node:fs";
import { mkdir, readdir, readFile, rm, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import subsetFont from "subset-font";

export const fullFontsDirectory = fileURLToPath(new URL("../../assets/fonts", import.meta.url));

/**
 * Writes a Latin and a Korean subset of every face in `faces.css`, and a `faces.css` that points
 * to them. The Korean subset has only the characters found in the prerendered HTML and the source:
 * the HTML misses text that appears after hydration, the source misses text made by `Intl`.
 */
export async function buildFontSubsets({
  htmlDirectory,
  sourceDirectory,
  outputDirectory,
}: {
  htmlDirectory: string;
  sourceDirectory: string;
  outputDirectory: string;
}) {
  if (!existsSync(htmlDirectory))
    throw new Error(`No prerendered HTML in ${htmlDirectory}. Run \`pnpm build\`.`);
  const siteText =
    (await readTexts(htmlDirectory, /\.html$/)) +
    (await readTexts(sourceDirectory, /\.(?:tsx?|md)$/));
  const subsets = {
    latin: latinCharacters,
    korean: [...new Set(siteText)]
      .filter((character) => character > "~" && !latinCharacters.includes(character))
      .sort((a, b) => a.codePointAt(0)! - b.codePointAt(0)!),
  };

  await rm(outputDirectory, { recursive: true, force: true });
  await mkdir(outputDirectory, { recursive: true });

  const fullFaces = await readFile(join(fullFontsDirectory, "faces.css"), "utf8");
  const faces: string[] = [];
  for (const [face, name] of fullFaces.matchAll(
    /@font-face \{[^}]*url\("\.\/(.+?)\.woff2"\)[^}]*\}/g,
  )) {
    const font = await readFile(join(fullFontsDirectory, `${name}.woff2`));
    for (const [subset, characters] of Object.entries(subsets)) {
      const file = `${name}-${subset}.woff2`;
      await writeFile(
        join(outputDirectory, file),
        await subsetFont(font, characters.join(""), { targetFormat: "woff2" }),
      );
      faces.push(
        face
          .replace(`${name}.woff2`, file)
          .replace(/\}$/, `  unicode-range: ${unicodeRange(characters)};\n}`),
      );
    }
  }
  if (faces.length === 0) throw new Error("No @font-face found in faces.css");
  await writeFile(join(outputDirectory, "faces.css"), faces.join("\n"));
}

// Printable ASCII, Latin-1, and the punctuation that Latin text uses.
const latinCharacters = [
  ...Array.from({ length: 0x7f - 0x20 }, (_, index) => String.fromCharCode(0x20 + index)),
  ...Array.from({ length: 0x100 - 0xa0 }, (_, index) => String.fromCharCode(0xa0 + index)),
  ..."–—‘’“”…•→←↗−™€₩",
];

async function readTexts(directory: string, pattern: RegExp) {
  const files = await readdir(directory, { recursive: true });
  const texts = await Promise.all(
    files
      .filter((file) => pattern.test(file))
      .map((file) => readFile(join(directory, file), "utf8")),
  );
  return texts.join("");
}

function unicodeRange(characters: readonly string[]) {
  return characters.map((character) => `U+${character.codePointAt(0)!.toString(16)}`).join(", ");
}
