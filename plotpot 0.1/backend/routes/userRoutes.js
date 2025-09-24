import express from "express";
import {
  getUsers,
  getUserById,
  updateUser,
  deleteUser
} from "../controllers/userController.js"; // 👈 ต้องสร้างไฟล์นี้

const router = express.Router();

// ดึงผู้ใช้ทั้งหมด
router.get("/", getUsers);

// ดึงผู้ใช้ตาม id
router.get("/:id", getUserById);

// อัปเดตข้อมูลผู้ใช้
router.put("/:id", updateUser);

// ลบผู้ใช้
router.delete("/:id", deleteUser);

export default router;
