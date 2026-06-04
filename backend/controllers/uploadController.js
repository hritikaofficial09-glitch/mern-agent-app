const csv = require("csv-parser");
const fs = require("fs");
const Agent = require("../models/Agent");
const Task = require("../models/Task");
const { distributeTasks } = require("../utils/distribute");

exports.uploadFile = async (req, res) => {
  const agents = await Agent.find().limit(5);

  if (agents.length === 0) {
    return res.status(400).json({ message: "No agents found" });
  }

  const items = [];

  fs.createReadStream(req.file.path)
    .pipe(csv())
    .on("data", (row) => items.push(row))
    .on("end", async () => {
      const distributed = distributeTasks(items, agents);

      for (let agentId in distributed) {
        await Task.create({
          agent: agentId,
          items: distributed[agentId],
        });
      }

      res.json({ message: "Distributed successfully", distributed });
    });
};