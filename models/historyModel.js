const mongoose = require("mongoose");

const historySchema = new mongoose.Schema(
  {
    type: String,
    input: String,
    output: String
  },
  { timestamps: true }
);

module.exports = mongoose.model("History", historySchema);