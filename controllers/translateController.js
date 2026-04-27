const { askGroq } = require("../services/groqService");

const translateText = async (req, res) => {
  try {
    const { text, language } = req.body;

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Text required"
      });
    }

    const prompt = `Translate this text into ${language}: ${text}`;

    const result = await askGroq(prompt);

    res.json({
      success: true,
      result
    });

  } catch (error) {
    console.log("Translate Error:", error.message);

    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { translateText };