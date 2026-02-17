const express = require("express");
const cors = require("cors");

require("./config/db");  // Just require

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/device", require("./routes/deviceRoutes"));

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
