const mongoose = require("mongoose");

const RoadmapSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true },          // Career goal name
  duration: { type: String, required: true },      // e.g., "6 months"
  roadmapData: { type: mongoose.Schema.Types.Mixed, required: true },  // AI-generated roadmap
}, { timestamps: true }); // Auto-adds createdAt & updatedAt

module.exports = mongoose.model("Roadmap", RoadmapSchema);
