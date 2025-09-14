const express = require("express");
const User = require("../models/User"); // User model
const Otp = require("../models/Otp");   // OTP model
const bcrypt = require("bcrypt");
const sendMail = require("../utils/mail"); // Nodemailer utility
const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const router = express.Router();

// Generate 6-digit OTP
const generateOtp = () => Math.floor(100000 + Math.random() * 900000);

// -------------------- REGISTER --------------------
router.post("/register", async (req, res) => {
  try {
    const { names, email, password } = req.body;

    // Validation
    if (!names || !email || !password)
      return res.status(400).json({ message: "All fields are required" });

    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser)
      return res.status(400).json({ message: "User already exists" });

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = new User({
      names,
      email,
      password: hashedPassword,
      isVerified: false,
    });
    await newUser.save();

    // Generate OTP
    const otp = generateOtp();

    // Hash OTP before saving
    const otpHash = crypto.createHash("sha256").update(otp.toString()).digest("hex");
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 min expiry

    // Save OTP in DB
    await Otp.create({ userId: newUser._id, otpHash, expiresAt });

    // Send OTP to user's email
    await sendMail(
      email,
      "Your OTP for Career Roadmap Registration",
      `Hello ${names},\n\nYour OTP for registration is: ${otp}\nIt will expire in 10 minutes.`
    );

    res.status(201).json({ message: "User registered. OTP sent to email!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- VERIFY OTP --------------------
router.post("/verify-otp", async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp)
      return res.status(400).json({ message: "Email and OTP are required" });

    // Find user
    const user = await User.findOne({ email });
    if (!user)
      return res.status(404).json({ message: "User not found" });

    // Find OTP
    const otpDoc = await Otp.findOne({ userId: user._id });
    if (!otpDoc)
      return res.status(400).json({ message: "No OTP found for this user" });

    // Check expiry
    if (otpDoc.expiresAt < new Date())
      return res.status(400).json({ message: "OTP expired" });

    // Hash entered OTP and compare
    const otpHash = crypto.createHash("sha256").update(otp.toString()).digest("hex");
    if (otpDoc.otpHash !== otpHash)
      return res.status(400).json({ message: "Invalid OTP" });

    // Mark user as verified
    user.isVerified = true;
    await user.save();

    // Delete OTP after verification
    await Otp.deleteMany({ userId: user._id });

    res.json({ message: "Account verified successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
});

// -------------------- LOGIN --------------------
router.post("/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json({ message: "User not found" });

    if (!user.isVerified) return res.status(403).json({ message: "Account not verified" });

    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid password" });

    // Generate JWT token
    const token = jwt.sign(
      { userid: user._id, names: user.names, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    res.json({
      message: "Login successful",
      token,
      userId: user._id
    });
    console.log(decoded);

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});



module.exports = router;
