import express, { Request, Response } from "express";
import cors from "cors";
import authRoutes from "./routes/auth.routes";
import { authenticate } from "./middlewares/auth.middleware";

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", authRoutes);

// Health check endpoint
app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "Sporton API is running", status: "ok" });
});

// Protected route for testing auth
app.get("/api/protected", authenticate, (_req: Request, res: Response) => {
  res.json({ message: "You have access to protected route!" });
});

export default app;
