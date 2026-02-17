const Device = require("../models/Device");

exports.getStatus = async (req, res) => {
  const device = await Device.findOne({ tid: req.query.deviceSno });

  if (!device)
    return res.json({ message: "Device not found" });

  res.json({
    tid: device.tid,
    status: device.status,
    signal_strength: device.signal_strength,
    battery_percentage: device.battery_percentage
  });
};

exports.updateStatus = async (req, res) => {
  const { tid, status, signal_strength, battery_percentage } = req.body;

  await Device.findOneAndUpdate(
    { tid },
    { status, signal_strength, battery_percentage }
  );

  res.json({ status_code: 1, status_desc: "SUCCESS" });
};
