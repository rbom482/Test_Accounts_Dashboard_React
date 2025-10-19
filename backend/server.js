// Import packages
const express = require('express');   // Express framework
const cors = require('cors');         // Cross-Origin Resource Sharing

// Create the Express app
const app = express();

// Middleware
app.use(cors());            // Allow requests from frontend
app.use(express.json());    // Parse JSON request bodies

// Temporary in-memory data
let accounts = [
  { id: 1, name: "Checking", balance: 1200 },
  { id: 2, name: "Savings", balance: 5500 }
];

// Route 1: Get all accounts
app.get('/accounts', (req, res) => {
  res.json(accounts);
});

// Route 2: Add a new account
app.post('/accounts', (req, res) => {
  const newAccount = {
    id: Date.now(),
    name: req.body.name,
    balance: req.body.balance
  };
  accounts.push(newAccount);
  res.status(201).json(newAccount);
});

// Route 3: Delete an account
app.delete('/accounts/:id', (req, res) => {
  const id = parseInt(req.params.id);
  accounts = accounts.filter(acc => acc.id !== id);
  res.status(204).end();
});

// Start the server
app.listen(5000, () => {
  console.log('✅ Server running on http://localhost:5000');
});
