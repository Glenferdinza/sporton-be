import express, { Request, Response } from "express";
import cors from "cors";
import path from "path";
import authRoutes from "./routes/auth.routes";
import categoryRoutes from "./routes/category.routes";
import productRoutes from "./routes/product.routes";
import bankRoutes from "./routes/bank.routes";
import transactionRoutes from "./routes/transaction.routes";
import { authenticate } from "./middlewares/auth.middleware";

const app = express();

// Middleware
app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ limit: "10mb", extended: true }));

// Serve static files untuk uploads
app.use("/uploads", express.static(path.join(__dirname, "../uploads")));

// Routes
app.use("/api/auth", authRoutes);
app.use("/api/categories", categoryRoutes);
app.use("/api/products", productRoutes);
app.use("/api/banks", bankRoutes);
app.use("/api/transactions", transactionRoutes);

// Health check endpoint
app.get("/", (_req: Request, res: Response) => {
  res.json({ message: "Sporton API is running", status: "ok" });
});

// Protected route for testing auth
app.get("/api/protected", authenticate, (_req: Request, res: Response) => {
  res.json({ message: "You have access to protected route!" });
});

export default app;
