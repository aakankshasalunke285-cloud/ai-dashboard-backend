const { askGroq } = require("../services/groqService");

const explainCode = async (req, res) => {
  try {
    const { text } = req.body;

    const prompt = `Explain this code simply:\n${text}`;
    const result = await askGroq(prompt);

    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ success: false });
  }
};

module.exports = { explainCode };