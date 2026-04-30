const express = require("express");
const cors = require("cors");
require("dotenv").config();

const { rewriteMessage } = require("./rewrite");

const app = express();

app.use(cors());
app.use(express.json());

app.post("/ai/rewrite", async (req, res) => {
  const { message, tone } = req.body;

  // 📌 LOOP (validation)
  const tones = ["professional", "friendly", "apologetic"];

  let valid = false;
  for (let t of tones) {
    if (t === tone) valid = true;
  }

  // ❗ ERROR HANDLING
  if (!message) return res.status(400).json({ error: "Empty message" });
  if (!valid) return res.status(400).json({ error: "Invalid tone" });
  if (message.length > 1000) return res.status(400).json({ error: "Too long" });

  try {
    const result = await rewriteMessage(message, tone);
    res.json({ rewritten: result });
    console.log(result);
  } catch (err) {
    console.error("OpenAI API error:", err);
    res.status(500).json({ error: "Internal server error", details: err.message || err.toString() });
  }
});

app.listen(5000, () => console.log("Server running"));