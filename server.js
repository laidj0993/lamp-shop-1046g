const express = require("express");
const app = express();
app.get("/lamp", (req, res) => {
  res.json({ lamp: "desk" });
});
