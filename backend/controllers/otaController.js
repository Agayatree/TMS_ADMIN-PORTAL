const Ota = require("../models/Ota");
const OtaSchedule = require("../models/OtaSchedule");
const OtaLedger = require("../models/OtaLedger");

exports.createOta = async (req, res) => {
  const ota = await Ota.create(req.body);
  res.json({ Status: "1", ota });
};

exports.fetchOta = async (req, res) => {
  const data = await Ota.find();
  res.json({ Data: data });
};

exports.scheduleOta = async (req, res) => {
  const schedule = await OtaSchedule.create(req.body);
  res.json({ Status: "1", schedule });
};

exports.updateLedger = async (req, res) => {
  const ledger = await OtaLedger.create(req.body);
  res.json({ Status: "1", ledger });
};
