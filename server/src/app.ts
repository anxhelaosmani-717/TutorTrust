import express from "express";
import cors from "cors";
import authRoutes from "./modules/identity/routes";
import { requireAuth, requireRole } from "./middleware/auth";

export const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/health", (_req, res) => res.json({ ok: true }));
app.use("/api/auth", authRoutes);

app.get("/api/admin/ping", requireAuth, requireRole("admin"), (_req, res) => {
  res.json({ ok: true });
});

app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error(err);
  res.status(500).json({ error: "Something went wrong" });
});
