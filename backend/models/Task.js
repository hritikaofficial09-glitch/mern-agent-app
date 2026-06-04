const mongoose = require("mongoose");

const taskSchema = new mongoose.Schema({
  agent: { type: mongoose.Schema.Types.ObjectId, ref: "Agent" },
  items: Array,
});

module.exports = mongoose.model("Task", taskSchema);