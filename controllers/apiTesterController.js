const axios = require("axios");

const testApi = async (req, res) => {
  try {
    const { url } = req.body;

    if (!url || url.trim() === "") {
      return res.status(400).json({
        success: false,
        message: "URL required"
      });
    }

    const response = await axios.get(url);

    res.json({
      success: true,
      data: response.data
    });

  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      success: false,
      message: "API request failed"
    });
  }
};

module.exports = { testApi };