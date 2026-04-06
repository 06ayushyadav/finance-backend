import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";
import { getSummary } from "../controllers/dashboard.controller.js";

const router = Router();

router.get("/summary", protect, authorize("ADMIN", "ANALYST"), getSummary);

export default router;