const express = require("express");
const router = express.Router();

const { testApi } = require("../controllers/apiTesterController");

router.post("/", testApi);

module.exports = router;