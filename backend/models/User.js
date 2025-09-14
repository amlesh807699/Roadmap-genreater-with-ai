const mongoose = require("mongoose");

// Define schema
const UserSchema = new mongoose.Schema({
  names: { type: String, required: true },
  email: { type: String, required: true, unique: true }, // unique email
  password: { type: String, required: true },
  isVerified: { type: Boolean, default: false }, // corrected typo
  roadmaps: [{ type: mongoose.Schema.Types.ObjectId, ref: "Roadmap" }] // reference to Roadmap
});

// Export model
module.exports = mongoose.model("User", UserSchema);
