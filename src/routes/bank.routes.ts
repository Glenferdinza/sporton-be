import { Router } from "express";
import {
  addBank,
  getAllBanks,
  updateBank,
  deleteBank,
} from "../controllers/bank.controller";
import { authenticate } from "../middlewares/auth.middleware";

const router = Router();

// Public route (customer bisa lihat info bank untuk transfer)
router.get("/", getAllBanks);

// Protected routes (admin only)
router.post("/", authenticate, addBank);
router.put("/:id", authenticate, updateBank);
router.delete("/:id", authenticate, deleteBank);

export default router;
