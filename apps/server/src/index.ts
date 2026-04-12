import "dotenv/config";
import cors from "cors";
import express from "express";
import { mindmapRouter } from "./routes/mindmap";
import { errorHandler } from "./middleware/error-handler";
import { SERVER_PORT } from "@mindmap/shared";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/mindmap", mindmapRouter);

app.use(errorHandler);

app.listen(SERVER_PORT, () => {
  console.log(`Server running on http://localhost:${SERVER_PORT}`);
});
