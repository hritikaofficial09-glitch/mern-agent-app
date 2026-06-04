const Agent = require("../models/Agent");
const bcrypt = require("bcrypt");

exports.addAgent = async (req, res) => {
  const { name, email, mobile, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const agent = await Agent.create({
    name,
    email,
    mobile,
    password: hashedPassword,
  });

  res.json(agent);
};

exports.getAgents = async (req, res) => {
  const agents = await Agent.find();
  res.json(agents);
};