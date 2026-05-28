import Tesseract from "tesseract.js";
import PDFParser from "pdf2json";

const safeDecode = (text = "") => {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
};

const extractTextFromPDF = (filePath) => {
  return new Promise((resolve, reject) => {
    const pdfParser = new PDFParser();

    pdfParser.on("pdfParser_dataError", (errData) => {
      reject(new Error(errData.parserError));
    });

    pdfParser.on("pdfParser_dataReady", (pdfData) => {
      let text = "";

      pdfData.Pages.forEach((page) => {
        page.Texts.forEach((textItem) => {
          textItem.R.forEach((run) => {
            text += safeDecode(run.T) + " ";
          });
        });
      });

      resolve(text.trim());
    });

    pdfParser.loadPDF(filePath);
  });
};

export const extractTextFromFile = async (filePath, mimetype) => {
  try {
    if (mimetype === "application/pdf") {
      return await extractTextFromPDF(filePath);
    }

    const {
      data: { text },
    } = await Tesseract.recognize(filePath, "eng");

    return text;
  } catch (error) {
    console.log("OCR ERROR:", error);
    throw new Error("Failed to extract text");
  }
};