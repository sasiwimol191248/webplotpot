// controllers/authcontrollers.js

export const registerUser = async (req, res) => {
  try {
    // logic สมัครสมาชิก
    res.status(201).json({ message: "User registered successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    // logic ล็อกอิน
    res.status(200).json({ message: "Login successful" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

export const getUserProfile = async (req, res) => {
  try {
    // logic ดึงข้อมูล user
    res.status(200).json({ message: "User profile data" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
