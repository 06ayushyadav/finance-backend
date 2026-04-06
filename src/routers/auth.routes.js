import express from "express";
import {
  register,
  login,
  logout,
  updateUser,
  deleteUser,
  getAllUsers,
  changeRole,
  toggleStatus
} from "../controllers/auth.controller.js";

import { protect } from "../middleware/auth.middleware.js";
import { authorize } from "../middleware/role.middleware.js";

const router = express.Router();

// PUBLIC
router.post("/register", register);
router.post("/login", login);
router.put("/me", protect, updateUser);
router.post("/logout", protect, logout);
router.post("/delete/:id", protect, deleteUser);

// ADMIN ONLY
router.get("/users", protect, authorize("ADMIN"), getAllUsers);
router.delete("/users/:id", protect, authorize("ADMIN"), deleteUser);
router.put("/users/:id/role", protect, authorize("ADMIN"), changeRole);
router.put("/users/:id/status", protect, authorize("ADMIN"), toggleStatus);

export default router;