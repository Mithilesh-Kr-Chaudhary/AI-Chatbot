const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Chatbot server is running!");
});

app.post("/chat", async (req, res) => {

  const userMessage = req.body.message;

  try {

    const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": "Bearer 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",
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "google/gemma-3n-e2b-it",
        messages: [
          { role: "user", content: userMessage }
        ],
        max_tokens: 512
      })
    });

    const data = await response.json();

    res.json(data);

  } catch (error) {

    res.status(500).json({ error: "API request failed" });

  }

});

app.listen(3000, () => {
  console.log("Server running at http://localhost:3000");
});