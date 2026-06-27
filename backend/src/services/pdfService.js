import fs from "fs";
import pdf from "pdf-parse-debugging-disabled";

export const extractTextFromPdf = async (filePath) => {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdf(dataBuffer);
  return data.text?.trim() || "";
};