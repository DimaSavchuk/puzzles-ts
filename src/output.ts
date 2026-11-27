export function outputResult(findLongest: string[], correctData: string): void {
  const output = document.getElementById("output");
  const pathLength = document.getElementById("pathLength");
  const longestPath = document.getElementById("longestPath");
  const combined = document.getElementById("correctData");

  if (!output || !pathLength || !longestPath || !combined) {
    return;
  }

  pathLength.textContent = findLongest.length.toString();

  longestPath.innerHTML = findLongest
    .map((num) => `<span class="path-number">${num}</span>`)
    .join('<span class="path-arrow">-</span>');

  combined.innerHTML = correctData.replace(/\((\d{2})\)/g, "<span>$1</span>");

  output.hidden = false;
}
