const express = require("express");
const router = express.Router();

const { improvePrompt } = require("../controllers/promptController");

router.post("/", improvePrompt);

module.exports = router;