const express = require("express");

const {
  registerUser,
} = require("../controllers/authController");

const router = express.Router();

router.post("/register", registerUser);

module.exports = router;

router.post("/login", loginUser);

const {
  registerUser,
  loginUser,
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

router.get("/me", protect, (req, res) => {
  res.json(req.user);
});