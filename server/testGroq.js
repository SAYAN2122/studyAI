import "dotenv/config";
import groq from "./config/groq.js";

async function test() {
  try {
    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",

      messages: [
        {
          role: "user",
          content: "Say Hello",
        },
      ],
    });

    console.log(completion.choices[0].message.content);
  } catch (error) {
    console.error(error);
  }
}

test();
