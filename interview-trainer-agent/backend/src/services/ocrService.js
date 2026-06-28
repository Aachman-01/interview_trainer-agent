import Tesseract from "tesseract.js";
import fs from "fs";
import path from "path";
import os from "os";
import pdfPoppler from "pdf-poppler";

export const extractTextFromImage = async (buffer) => {
  const result = await Tesseract.recognize(buffer, "eng");
  return result.data.text?.trim() || "";
};

export const extractTextFromScannedPdf = async (pdfPath) => {
  const outputDir = path.join(os.tmpdir(), `pdf-ocr-${Date.now()}`);
  fs.mkdirSync(outputDir, { recursive: true });

  try {
    const options = {
      format: "png",
      out_dir: outputDir,
      out_prefix: "page",
      page: null
    };

    await pdfPoppler.convert(pdfPath, options);

    const files = fs
      .readdirSync(outputDir)
      .filter((file) => file.endsWith(".png"))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));

    let fullText = "";

    for (const file of files) {
      const imagePath = path.join(outputDir, file);
      const imageBuffer = fs.readFileSync(imagePath);
      const result = await Tesseract.recognize(imageBuffer, "eng");
      fullText += "\n" + (result.data.text?.trim() || "");
    }

    return fullText.trim();
  } finally {
    if (fs.existsSync(outputDir)) {
      fs.rmSync(outputDir, { recursive: true, force: true });
    }
  }
};