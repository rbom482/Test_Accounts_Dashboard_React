import React, { useState, useEffect } from "react";
import "./App.css";


function App() {
  const [accounts, setAccounts] = useState([]);
  const [name, setName] = useState("");
  const [balance, setBalance] = useState("");
  const totalBalance = accounts.reduce((sum, acc) => sum + acc.balance, 0);


  // Fetch accounts from backend
  useEffect(() => {
    fetch("http://localhost:5000/accounts")
      .then((res) => res.json())
      .then((data) => setAccounts(data))
      .catch((err) => console.error("Error fetching accounts:", err));
  }, []);

  // Add new account
  const addAccount = (e) => {
    e.preventDefault();
    fetch("http://localhost:5000/accounts", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, balance: Number(balance) }),
    })
      .then((res) => res.json())
      .then((newAccount) => {
        setAccounts([...accounts, newAccount]);
        setName("");
        setBalance("");
      });
  };

  // Delete account
  const deleteAccount = (id) => {
    fetch(`http://localhost:5000/accounts/${id}`, { method: "DELETE" })
      .then(() => setAccounts(accounts.filter((acc) => acc.id !== id)));
  };

return (
  <div className="container">
    <h1>💳 Clerky Accounts Dashboard</h1>
    <h3 style={{ textAlign: "center", color: "#333" }}>
  Total Balance: <span style={{ color: "#007bff" }}>${totalBalance.toLocaleString()}</span>
</h3>


    <form onSubmit={addAccount}>
      <input
        type="text"
        placeholder="Account Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <input
        type="number"
        placeholder="Balance"
        value={balance}
        onChange={(e) => setBalance(e.target.value)}
        required
      />
      <button type="submit">Add Account</button>
    </form>

    <ul>
      {accounts.map((acc) => (
        <li key={acc.id}>
          <span>
            {acc.name}: ${acc.balance}
          </span>
          <button
            className="delete-btn"
            onClick={() => deleteAccount(acc.id)}
          >
            ❌ Delete
          </button>
        </li>
      ))}
    </ul>
  </div>
);

}

export default App;
