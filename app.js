const express = require("express");
const cors = require("cors");

const promptRoutes = require("./routes/promptRoutes");
const codeRoutes = require("./routes/codeGeneratorRoutes");
const answerRoutes = require("./routes/codeAnswerRoutes");
const translateRoutes = require("./routes/translateRoutes");
const apiTesterRoutes = require("./routes/apiTesterRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/prompt", promptRoutes);
app.use("/api/code", codeRoutes);
app.use("/api/answer", answerRoutes);
app.use("/api/translate", translateRoutes);
app.use("/api/test", apiTesterRoutes);

app.get("/", (req, res) => {
  res.send("AI Backend Running...");
});

module.exports = app;