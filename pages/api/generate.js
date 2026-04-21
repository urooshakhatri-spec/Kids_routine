
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
});

export default async function handler(req, res) {
  const { age, interests, items } = req.body;

  const prompt = `You are an assistant that designs fun, safe, home-based activities for kids.

Constraints:
- Activities must match the child’s age
- Use only the provided materials
- Keep instructions simple
- Ensure safety

Input:
Age: ${age}
Interests: ${interests}
Available items: ${items}

Output:
Routine Plan (1–2 hours total)

1. Activity Name
Time: X mins
Materials: ...
Description: ...

(3–5 activities total)

Safety Tip: ...`;

  try {
    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [{ role: "user", content: prompt }],
    });

    res.status(200).json({ result: completion.choices[0].message.content });

  } catch (e) {
    res.status(500).json({ error: "failed" });
  }
}
