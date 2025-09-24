import express from "express";
import {
  registerUser,
  loginUser,
  getUserProfile
} from "../controllers/authcontrollers.js"; // 👈 ตรงนี้แก้แล้ว

const router = express.Router();

// สมัครสมาชิก
router.post("/register", registerUser);

// ล็อกอิน
router.post("/login", loginUser);

// ดูโปรไฟล์ (กรณีต้องมี token ตรวจสอบก่อน)
// router.get("/profile", authMiddleware, getUserProfile);

export default router;
