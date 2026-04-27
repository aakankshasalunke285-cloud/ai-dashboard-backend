const express = require("express");
const router = express.Router();

const { explainCode } = require("../controllers/codeAnswerController");

router.post("/", explainCode);

module.exports = router;