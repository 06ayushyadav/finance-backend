import { Router } from "express";
import { protect } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";
import { createTransaction, deleteTransaction, getTransactions, updateTransaction } from "../controllers/transaction.controller.js";

const router = Router();
createTransaction
router.post("/", protect,authorize("ADMIN"),createTransaction );
router.get("/", protect, authorize("ADMIN", "ANALYST", "VIEWER"), getTransactions);
router.put("/:id", protect, authorize("ADMIN"), updateTransaction);
router.delete("/:id", protect, authorize("ADMIN"), deleteTransaction);

export default router;