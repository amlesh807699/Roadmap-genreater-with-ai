const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db"); // your db.js file
require("dotenv").config(); // load .env variables

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors()); // allow cross-origin requests
app.use(express.json()); // parse JSON bodies

// Routes
app.use("/api/auth", require("./routes/Auths")); // auth routes (signup/login)
 app.use("/api/roadmap", require("./routes/road")); // roadmap routes

// Base route
app.get("/", (req, res) => {
  res.send("Career Roadmap Generator API is running...");
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
