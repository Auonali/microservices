const express = require("express");
const app = express();

app.use(express.json());

let products = [];

app.get("/", (req, res) => {
  res.json(products);
});

app.post("/", (req, res) => {
  const product = { id: Date.now(), name: req.body.name };
  products.push(product);
  res.json(product);
});

app.listen(3002, () => {
  console.log("Product service running");
});
