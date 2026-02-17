const express = require("express");
const router = express.Router();

router.get("/test", (req, res) => {
  res.send("Device route working");
});

module.exports = router;
