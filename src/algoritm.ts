import type { GraphData, Graph, Edge, PathResult } from "./types.js";

export function algoritn(data: string[]): GraphData[] {
  const graphData = data.map((num) => {
    const start = num.slice(0, 2);
    const end = num.slice(-2);
    return {
      value: num,
      start: start,
      end: end,
    };
  });

  return graphData;
}

export function buildGraph(graphData: GraphData[]): Graph {
  const graphStart = graphData.reduce<Graph>((acc, data) => {
    if (!acc[data.start]) {
      acc[data.start] = [];
    }

    acc[data.start].push({ value: data.value, end: data.end });

    return acc;
  }, {});

  return graphStart;
}

export function getNextEdge(graph: Graph, vortex: string): Edge[] {
  return graph[vortex] ?? [];
}

export function depthFirstEdge(
  newGraph: Graph,
  newVortex: string,
  usedEdges = new Set<Edge>(),
  currentPath: string[] = [],
  result: PathResult = { bestPath: [] },
): string[] {
  const nextEdge = getNextEdge(newGraph, newVortex);

  for (const child of nextEdge) {
    if (usedEdges.has(child)) {
      continue;
    }
    usedEdges.add(child);
    currentPath.push(child.value);

    if (currentPath.length > result.bestPath.length) {
      result.bestPath = [...currentPath];
    }

    depthFirstEdge(newGraph, child.end, usedEdges, currentPath, result);

    usedEdges.delete(child);
    currentPath.pop();
  }

  return result.bestPath;
}

export function findLongestPath(graph: Graph): string[] {
  const result = Object.keys(graph);

  let longestPath: string[] = [];

  for (const element of result) {
    const path = depthFirstEdge(graph, element);

    if (path.length > longestPath.length) {
      longestPath = [...path];
    }
  }
  return longestPath;
}
