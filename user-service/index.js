const express = require("express");
const app = express();

app.use(express.json());

let users = [];

app.get("/", (req, res) => {
  res.json(users);
});

app.post("/", (req, res) => {
  const user = { id: Date.now(), name: req.body.name };
  users.push(user);
  res.json(user);
});

app.listen(3001, () => {
  console.log("User service running");
});
