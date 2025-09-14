// backend/config/openai.js
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY, // apna API key .env me rakho
});

module.exports = openai;
