import { Router } from "express";

export const mindmapRouter = Router();

// POST /api/mindmap/generate
// TODO: Implement file upload, text extraction, and AI generation
mindmapRouter.post("/generate", (_req, res) => {
  res.status(501).json({
    error: {
      code: "NOT_IMPLEMENTED",
      message: "Mindmap generation is not yet implemented",
    },
  });
});
