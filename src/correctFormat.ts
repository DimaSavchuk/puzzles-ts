export function correctFormatData(graph: string[]): string {
  if (graph.length === 0) {
    return "";
  }
  let correctFormatGraph = graph[0];
  for (let i = 1; i < graph.length; i++) {
    const result = graph[i].slice(0, 2);

    correctFormatGraph = correctFormatGraph.slice(0, -2);
    correctFormatGraph += `(${result})${graph[i].slice(2)}`;
  }
  return correctFormatGraph;
}

export function sequLenght(correctData: string): number {
  return correctData.replace(/[()]/g, "").length;
}
