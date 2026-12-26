const express = require("express");
const path = require("path");
const app = express();
app.get("/shade", (req, res) => {
  res.sendFile(path.join(__dirname, "pictures", req.query.name));
});
