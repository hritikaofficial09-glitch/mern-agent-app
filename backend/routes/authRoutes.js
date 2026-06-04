const router = require("express").Router();
const { login } = require("../controllers/authController");
const User = require("../models/User");
const bcrypt = require("bcrypt");

// ✅ REGISTER ROUTE (ADD THIS)
router.post("/register", async (req, res) => {
  try {
    const { email, password } = req.body;

    const hashedPassword = await bcrypt.hash(password, 10);

    const user = await User.create({
      email,
      password: hashedPassword,
    });

    res.json(user);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// ✅ LOGIN ROUTE
router.post("/login", login);

module.exports = router;