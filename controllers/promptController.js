const { askGroq } = require("../services/groqService");

const improvePrompt = async (req, res) => {
  try {
    const { text, type } = req.body;

    let prompt = "";

    if (type === "improve") {
      prompt = `Improve this prompt: ${text}`;
    }

    if (type === "seo") {
      prompt = `Create SEO optimized prompt: ${text}`;
    }

    if (type === "creative") {
      prompt = `Make this prompt creative: ${text}`;
    }

    if (type === "professional") {
      prompt = `Make this prompt professional: ${text}`;
    }

    const result = await askGroq(prompt);

    res.json({
      success: true,
      result
    });

  } catch (error) {
    res.status(500).json({
      success: false
    });
  }
};

module.exports = { improvePrompt };