export const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB
export const MAX_FILE_SIZE_LABEL = "10 MB";

export const MAX_ROOT_CHILDREN = 8;
export const MAX_DEPTH = 3;
export const MAX_CHILDREN_PER_BRANCH = 5;
export const MAX_LABEL_LENGTH = 60;

export const SUPPORTED_FILE_EXTENSIONS = [
  "pdf",
  "docx",
  "txt",
  "md",
] as const;

export const SERVER_PORT = 3001;
export const API_PREFIX = "/api";
