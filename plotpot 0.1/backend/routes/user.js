import express from "express";
import User from "../models/user.js";  // path ไปที่ model User ของคุณ

const router = express.Router();

// POST /api/users  -> สร้าง user ใหม่
router.post("/", async (req, res) => {
  try {
    const newUser = new User(req.body);   // ดึงข้อมูลจาก body
    const savedUser = await newUser.save(); // บันทึกลง MongoDB
    res.status(201).json(savedUser);      // ส่งกลับไปให้ Postman
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET /api/users -> แสดง user ทั้งหมด
router.get("/", async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
