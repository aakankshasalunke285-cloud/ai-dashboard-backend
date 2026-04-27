const { askGroq } = require("../services/groqService");

const generateCode = async (req, res) => {
  try {
    const { text } = req.body;

    const prompt = `Generate clean code for:\n${text}`;
    const result = await askGroq(prompt);

    res.json({ success: true, result });
  } catch (error) {
    res.status(500).json({ success: false });
  }
};

module.exports = { generateCode };