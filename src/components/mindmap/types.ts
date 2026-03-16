export interface MindmapNode {
  id: string;
  label: string;
  summary: string;
  excerpt: string;
  children: string[];
  parentId: string | null;
  collapsed: boolean;
}

export interface AppState {
  fileName: string;
  fileType: string;
  fileSize: number;
  uploadTimestamp: Date | null;
  nodes: Record<string, MindmapNode>;
  rootId: string;
  selectedNodeId: string | null;
}
