export function outputResult(
  findLongest: string[],
  correctData: string,
  lengthSequ: number,
): void {
  const output = document.getElementById("output");
  const pathLength = document.getElementById("pathLength");
  const longestPath = document.getElementById("longestPath");
  const combined = document.getElementById("correctData");
  const sequLenght = document.getElementById("lengthSequ");

  if (!output || !pathLength || !longestPath || !combined || !sequLenght) {
    return;
  }

  pathLength.textContent = findLongest.length.toString();
  sequLenght.textContent = lengthSequ.toString();

  longestPath.innerHTML = findLongest
    .map((num) => `<span class="path-number">${num}</span>`)
    .join('<span class="path-arrow">-</span>');

  combined.innerHTML = correctData.replace(
    /\((\d{2})\)/g,
    '<span class="overlap">$1</span>',
  );

  output.hidden = false;
}
