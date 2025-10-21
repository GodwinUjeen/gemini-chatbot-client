// concatenate.js (FINAL CORRECTED VERSION)

import * as fs from "fs/promises";
import * as fsSync from "fs";
import * as path from "path";

// --- CONFIGURATION ---
const DIST_DIR = "dist/gemini-chatbot-client";
const OUTPUT_FILE = "widget.js";
// --- END CONFIG ---

async function concatenateFiles() {
  const distPath = path.join(process.cwd(), DIST_DIR);
  const outputPath = path.join(process.cwd(), OUTPUT_FILE);

  if (!fsSync.existsSync(distPath)) {
    console.error(
      `\n❌ Error: Distribution directory not found at ${distPath}. Did you run 'ng build' first?`
    );
    return;
  }

  try {
    const files = await fs.readdir(distPath);

    // 1. FIND THE REQUIRED BUILD FILES BY PREFIX
    // The list is adjusted based on your exact 'dist' folder content.
    // Order is crucial: runtime -> polyfills -> main (vendor content is now inside main)

    const runtimeFile = files.find((f) => f.startsWith("runtime"));
    const polyfillsFile = files.find((f) => f.startsWith("polyfills"));
    const mainFile = files.find((f) => f.startsWith("main")); // This now contains main + vendor code

    // Concatenate in the mandatory order (vendor file is intentionally excluded here)
    const requiredFiles = [runtimeFile, polyfillsFile, mainFile].filter(
      Boolean
    ); // Filter out any 'undefined' entries

    // Check if we found the expected 3 files
    if (requiredFiles.length < 3) {
      console.error(
        "\n❌ Error: Found less than the expected 3 core build files (runtime, polyfills, main)."
      );
      console.log("Found:", requiredFiles);
      return;
    }

    console.log("Found and concatenating files in order:", requiredFiles);

    let mergedContent = "";

    // 2. Read and concatenate files
    for (const fileName of requiredFiles) {
      const filePath = path.join(distPath, fileName);
      const content = await fs.readFile(filePath, "utf-8");
      mergedContent += content + "\n\n";
      console.log(`- Merged: ${fileName}`);
    }

    // 3. Write the final concatenated file
    await fs.writeFile(outputPath, mergedContent);
    console.log(`\n✅ Success! All files merged into: ${OUTPUT_FILE}`);
    console.log(`You can now embed ${OUTPUT_FILE} into your host application.`);

    // 4. Clean up the dist folder
    await fs.rm(distPath, { recursive: true, force: true });
    console.log(`Cleaned up temporary ${DIST_DIR} directory.`);
  } catch (error) {
    console.error("An error occurred during concatenation:", error);
  }
}

concatenateFiles();
