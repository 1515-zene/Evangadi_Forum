const express = require("express");
const router = express.Router();

// authentication authMiddleware
const authMiddleware = require("../middleware/authMiddleware");

router.get("/all-questions", authMiddleware, (req, res) => {
  res.send("all question");
});

module.exports = router;
