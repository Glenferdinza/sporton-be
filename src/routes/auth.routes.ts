import { Router } from "express";
import { signin, initiateAdmin } from "../controllers/auth.controller";

const router = Router();

// POST /api/auth/signin - Login
router.post("/signin", signin);

// POST /api/auth/init-admin - Create first admin user
router.post("/init-admin", initiateAdmin);

export default router;
