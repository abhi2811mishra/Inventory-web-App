// server.js
const express = require("express");
const app = express();

app.use(express.json());

let onlineProducts = [];

app.post("/products", (req, res) => {
  onlineProducts.push(req.body);
  res.json({ message: "Synced Successfully" });
});

app.get("/products", (req, res) => {
  res.json(onlineProducts);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});