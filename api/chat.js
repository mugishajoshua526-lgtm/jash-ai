

import OpenAI from "openai";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  try {
    const { message } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Please enter a message." });
    }

    const client = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY
    });

    const response = await client.responses.create({
      model: "gpt-4.1-mini",
      input: message
    });

    return res.status(200).json({
      reply: response.output_text
    });
  } catch (error) {
    console.error("JASH AI error:", error);
    return res.status(500).json({
      error: "JASH AI is temporarily unavailable."
    });
  }
}
