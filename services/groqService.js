const axios = require("axios");
const aiConfig = require("../config/aiConfig");

const askGroq = async (message) => {
  try {
    const response = await axios.post(
      "https://api.groq.com/openai/v1/chat/completions",
      {
        model: aiConfig.model,
        messages: [
          {
            role: "user",
            content: message
          }
        ],
        temperature: aiConfig.temperature,
        max_tokens: aiConfig.max_tokens
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    return response.data.choices[0].message.content;

  } catch (error) {
    console.log("Groq Error:", error.response?.data || error.message);
    throw new Error("AI request failed");
  }
};

module.exports = { askGroq };