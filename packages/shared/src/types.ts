export interface MindmapNode {
  id: string;
  label: string;
  summary: string;
  excerpt: string;
  children: string[];
  parentId: string | null;
  collapsed: boolean;
}

export interface MindmapDocument {
  title: string;
  sourceFileName: string;
  sourceFileType: "pdf" | "docx" | "txt" | "md";
  createdAt: string;
  root: MindmapFlatNode;
}

export interface MindmapFlatNode {
  id: string;
  label: string;
  summary?: string;
  children: MindmapFlatNode[];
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

export type AppStatus =
  | "idle"
  | "validating"
  | "extracting"
  | "generating"
  | "ready"
  | "error";

export interface AppError {
  code: string;
  message: string;
}

export type SupportedFileType = "pdf" | "docx" | "txt" | "md";

export interface SourceSpan {
  sectionTitle?: string;
  excerpt: string;
}
