const express = require("express");
const router = express.Router();

const {
  getStatus,
  updateStatus
} = require("../controllers/statusController");

router.get("/get", getStatus);
router.post("/update", updateStatus);

module.exports = router;
