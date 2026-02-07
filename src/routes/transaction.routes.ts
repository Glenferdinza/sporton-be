import { Router } from "express";
import {
  createCheckout,
  getAllTransactions,
  getTransactionById,
  updateTransactionStatus,
} from "../controllers/transaction.controller";
import { upload } from "../middlewares/upload.middleware";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

// Public route untuk checkout
router.post("/checkout", upload.single("image"), createCheckout);

// Public route untuk cek status transaksi
router.get("/:id", getTransactionById);

// Protected routes (admin only)
router.get("/", authenticate, getAllTransactions);
router.put("/:id", authenticate, upload.none(), updateTransactionStatus);

export default router;
