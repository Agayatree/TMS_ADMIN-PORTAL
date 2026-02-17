const db = require("../config/db");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

exports.register = (req, res) => {
  const { name, email, password } = req.body;

  const hashed = bcrypt.hashSync(password, 10);

  const sql = "INSERT INTO admins (name, email, password, role) VALUES (?, ?, ?, 'ADMIN')";

  db.query(sql, [name, email, hashed], (err, result) => {
    if (err) return res.status(400).json(err);

    res.json({ message: "Admin Registered" });
  });
};

exports.login = (req, res) => {
  const { email, password } = req.body;

  db.query("SELECT * FROM admins WHERE email = ?", [email], (err, results) => {
    if (err) return res.status(500).json(err);

    if (results.length === 0)
      return res.status(400).json({ message: "Invalid credentials" });

    const admin = results[0];

    const isMatch = bcrypt.compareSync(password, admin.password);

    if (!isMatch)
      return res.status(400).json({ message: "Invalid credentials" });

    const token = jwt.sign({ id: admin.id }, "supersecretkey", {
      expiresIn: "1d",
    });

    res.json({ token });
  });
};
