const express = require("express");
const router = express.Router();

const { mapDevice } = require("../controllers/mappingController");

router.post("/map", mapDevice);

module.exports = router;
