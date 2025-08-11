
import express from "express";
import jwt from "jsonwebtoken";

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || "supersecretkey";

const ADMIN_EMAIL = "admin@library.com";
const ADMIN_PASSWORD = "admin123";

router.post("/login", (req, res) => {
  console.log("📩 Admin login request received");
  console.log("Request body:", req.body);

  const { email, password } = req.body;

  if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
    const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "1h" });
    return res.status(200).json({
      success: true,
      message: "Login successful",
      token,
      admin: { email },
    });
  } else {
    return res
      .status(401)
      .json({ success: false, message: "Invalid email or password" });
  }
});

export default router;
