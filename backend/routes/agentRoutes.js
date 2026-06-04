const router = require("express").Router();
const { addAgent, getAgents } = require("../controllers/agentController");

router.post("/", addAgent);
router.get("/", getAgents);

module.exports = router;