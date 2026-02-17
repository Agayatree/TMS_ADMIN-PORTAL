const express = require("express");
const router = express.Router();

const {
  createOta,
  fetchOta,
  scheduleOta,
  updateLedger
} = require("../controllers/otaController");

router.post("/create", createOta);
router.get("/fetch", fetchOta);
router.post("/schedule", scheduleOta);
router.post("/ledger", updateLedger);

module.exports = router;
