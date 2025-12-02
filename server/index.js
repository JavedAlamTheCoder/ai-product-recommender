import dotenv from "dotenv";
// dotenv.config();

import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env") });

import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();
app.use(cors());
app.use(express.json());

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

app.post("/recommend", async (req, res) => {
  const { query, products } = req.body;

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are a product recommendation engine. Return ONLY product IDs in an array."
        },
        {
          role: "user",
          content: `Here is the product list: ${JSON.stringify(
            products
          )}. User query: ${query}.`
        }
      ]
    });

    const aiText = completion.choices[0].message.content;
    const ids = JSON.parse(aiText); // AI returns ["p1", "p2"]

    const filtered = products.filter((p) => ids.includes(p.id));

    res.json({ recommendations: filtered });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI request failed." });
  }
});

app.listen(5000, () => console.log("Server running on http://localhost:5000"));
