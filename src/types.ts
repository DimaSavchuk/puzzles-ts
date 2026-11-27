export interface GraphData {
  value: string;
  start: string;
  end: string;
}

export interface Edge {
  value: string;
  end: string;
}

export type Graph = Record<string, Edge[]>;

export interface PathResult {
  bestPath: string[];
}
