import express from "express";
import {
  signup,
  login,
  getUser,
  forgotPassword,
  resetPassword,
} from "../controller/authCondidate.js";
import jwt from "jsonwebtoken";
const router = express.Router();
const auth = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (!token) return res.status(401).json({ message: "Unauthorized" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (err) {
    console.error("JWT Error:", err.message);
    res.status(401).json({ message: "Invalid token" });
  }
};
router.post("/signup", signup);
router.post("/login", login);
router.get("/me", auth, getUser);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);
export default router;
