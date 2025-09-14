const express = require("express");
const Roadmap = require("../models/Roadmap");
const openai = require("../config/openai");
const verifyToken = require("../middleware/auth");
const generatePdf = require("../utils/generatePdf");
const path = require("path");
const fs = require("fs");
const { find } = require("../models/User");

const router = express.Router();

// Helper: Extract clean JSON from AI response
function extractJSON(str) {
  const match = str.match(/\{[\s\S]*\}/);
  if (!match) return null;
  try {
    return JSON.parse(match[0]);
  } catch (err) {
    return null;
  }
}

// ✅ Generate AI Roadmap
router.post("/ai", verifyToken, async (req, res) => {
  try {
    const { name, duration, roadmapData } = req.body;
    const userId = req.user.userId; // ✅ Corrected from req.user.userid to req.user.userId

    // Validation
    if (!name || !duration || !roadmapData) {
      return res.status(400).json({ message: "All fields are required" });
    }

    console.log("📥 Request Body:", req.body);
    console.log("👤 User ID:", userId);

    // AI Prompt
    const prompt = `
      Create a detailed roadmap for this goal: ${name}
      Duration: ${duration}
      Details: ${roadmapData}
      Please provide output in JSON format with steps, skills, and resources.
      Return only valid JSON in this structure:
      {
        "steps": [
          { "month": "Month 1", "goal": "Learn HTML, CSS" },
          { "month": "Month 2", "goal": "Learn JavaScript Basics" }
        ]
      }
    `;

    // Call OpenAI API
    let aiResponse;
    try {
      aiResponse = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [{ role: "user", content: prompt }],
        temperature: 0.7,
      });
    } catch (err) {
      console.error("❌ OpenAI API Error:", err.message);
      return res.status(500).json({ message: "OpenAI API request failed" });
    }

    const aiText = aiResponse?.choices?.[0]?.message?.content || "";
    console.log("🤖 OpenAI Raw Response:", aiText);

    // Parse AI response safely
    const aiData = extractJSON(aiText);
    if (!aiData) {
      return res.status(500).json({ message: "AI returned invalid JSON" });
    }

    // Save roadmap to DB
    const newRoadmap = new Roadmap({
      userId,
      name, // ✅ Match schema field
      duration,
      roadmapData: aiData,
    });

    await newRoadmap.save();

    res.json({ message: "Roadmap generated successfully", roadmap: newRoadmap });
  } catch (error) {
    console.error("❌ Server Error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// ✅ Download roadmap as PDF
router.get("/download/:id", verifyToken, async (req, res) => {
  try {
    const roadmap = await Roadmap.findById(req.params.id);
    if (!roadmap) return res.status(404).json({ message: "Roadmap not found" });

    const filePath = path.join(__dirname, "..", "pdfs", `${roadmap._id}.pdf`);

    // Wait for PDF generation to complete
    await generatePdf(roadmap, filePath);

    // Send PDF to client
    res.download(filePath, `${roadmap.name}.pdf`);
  } catch (error) {
    console.error("❌ PDF Download Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/all", verifyToken, async (req, res) => {
  try {
    const userId = req.user.userId;

    // Fetch all roadmaps for this user
    const roadmaps = await Roadmap.find({ userId });

    res.json(roadmaps);
  } catch (error) {
    console.error("❌ Fetch All Roadmaps Error:", error);
    res.status(500).json({ message: "Server error" });
  }
});
module.exports = router;
