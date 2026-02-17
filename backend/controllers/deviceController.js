const db = require("../config/db");

exports.addInventory = (req, res) => {
  const { tid, model, manufacture, mqtt_name, bank_code } = req.body;

  const sql = `
    INSERT INTO devices (tid, model, manufacture, mqtt_name, bank_code, language, status)
    VALUES (?, ?, ?, ?, ?, 'english', 'OFFLINE')
  `;

  db.query(sql, [tid, model, manufacture, mqtt_name, bank_code], (err, result) => {
    if (err) {
      return res.status(400).json({ status: "FAILED", error: err.message });
    }
    res.json({ status: "SUCCESS" });
  });
};

exports.fetchInventory = (req, res) => {
  db.query("SELECT * FROM devices", (err, results) => {
    if (err) return res.status(500).json(err);
    res.json(results);
  });
};
