import { algoritn, buildGraph, findLongestPath } from "./algoritm.js";
import { correctFormatData, sequLenght } from "./correctFormat.js";
import { fileReader } from "./fileReader.js";
import { parseData } from "./parser.js";
import { outputResult } from "./output.js";

const fileInput = document.getElementById("fileInput");
const output = document.getElementById("output");
const errorMessage = document.getElementById("errorMessage");
const loader = document.getElementById("loader");

if (
  !(fileInput instanceof HTMLInputElement) ||
  !output ||
  !errorMessage ||
  !loader
) {
  throw new Error("HTML elements not found");
}
fileInput.addEventListener("change", async () => {
  const file = fileInput.files?.[0];
  if (!file) {
    errorMessage.textContent = "Файл не обрано";
    return;
  }

  try {
    loader.hidden = false;
    output.hidden = true;

    const text = await fileReader(file);
    const data = parseData(text);
    const graphData = algoritn(data);
    const graph = buildGraph(graphData);

    await new Promise((resolve) => setTimeout(resolve, 50));

    const findLongest = findLongestPath(graph);
    const correctData = correctFormatData(findLongest);
    const lengthSequ = sequLenght(correctData);

    outputResult(findLongest, correctData, lengthSequ);
  } catch (err) {
    output.hidden = true;
    if (err instanceof Error) {
      errorMessage.textContent = "Помилка: " + err.message;
    } else {
      errorMessage.textContent = "Невідома помилка";
    }
  } finally {
    loader.hidden = true;
  }
});
