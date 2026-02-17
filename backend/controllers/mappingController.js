const DeviceMapping = require("../models/DeviceMapping");

exports.mapDevice = async (req, res) => {
  const mapping = await DeviceMapping.create(req.body);
  res.json({ status: "SUCCESS", mapping });
};
