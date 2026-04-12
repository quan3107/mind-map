import { z } from "zod";

export const sourceSpanSchema = z.object({
  sectionTitle: z.string().optional(),
  excerpt: z.string(),
});

export const mindmapFlatNodeSchema: z.ZodType<{
  id: string;
  label: string;
  summary?: string;
  children: { id: string; label: string; summary?: string; children: unknown[]; sourceSpans?: { sectionTitle?: string; excerpt: string }[] }[];
  sourceSpans?: { sectionTitle?: string; excerpt: string }[];
}> = z.object({
  id: z.string(),
  label: z.string().max(60),
  summary: z.string().optional(),
  children: z.lazy(() => mindmapFlatNodeSchema.array()),
  sourceSpans: sourceSpanSchema.array().optional(),
});

export const mindmapDocumentSchema = z.object({
  title: z.string(),
  sourceFileName: z.string(),
  sourceFileType: z.enum(["pdf", "docx", "txt", "md"]),
  createdAt: z.string(),
  root: mindmapFlatNodeSchema,
});

export const generateMindmapResponseSchema = mindmapDocumentSchema;

export const supportedFileTypes = ["pdf", "docx", "txt", "md"] as const;
export const supportedMimeTypes: Record<string, string> = {
  "application/pdf": "pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document":
    "docx",
  "text/plain": "txt",
  "text/markdown": "md",
};
