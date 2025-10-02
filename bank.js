const express = require('express');
const app = express();
app.use(express.json());

let balance = 100;

app.get('/balance', (req, res) => {
  res.send({ message: "Your balance is $" + balance });
});

app.post('/deposit', (req, res) => {
  const amount = req.body.amount;

  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).send({ error: "Invalid deposit amount" });
  }

  balance += amount;
  res.send({ message: `Deposited $${amount}. New balance is $${balance}` });
});

app.post('/withdraw', (req, res) => {
  const amount = req.body.amount;

  if (typeof amount !== 'number' || amount <= 0) {
    return res.status(400).send({ error: "Invalid withdrawal amount" });
  }

  if (amount > balance) {
    return res.status(400).send({ error: "Insufficient funds" });
  }

  balance -= amount;
  res.send({ message: `Withdrew $${amount}. New balance is $${balance}` });
});

app.listen(3000, () => {
  console.log("ResilientBank is open on port 3000");
});