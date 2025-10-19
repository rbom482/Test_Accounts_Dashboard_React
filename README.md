# 💳 Test Accounts Dashboard React

A full-stack web application for managing financial accounts. Built with React frontend and Express.js backend, this application allows users to view, add, and delete accounts while tracking the total balance across all accounts.

## 🚀 Features

- **Account Management**: Add and delete financial accounts
- **Balance Tracking**: View individual account balances and total portfolio balance
- **Real-time Updates**: Instant UI updates when accounts are modified
- **Responsive Design**: Clean, user-friendly interface
- **RESTful API**: Well-structured backend API endpoints

## 🛠️ Technology Stack

### Frontend
- **React** (v19.2.0) - UI framework
- **React Scripts** - Build tooling and development server
- **CSS3** - Styling

### Backend
- **Node.js** - Runtime environment
- **Express.js** (v5.1.0) - Web framework
- **CORS** - Cross-origin resource sharing middleware

## 📋 Prerequisites

Before running this application, make sure you have the following installed:
- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)

## 🔧 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Test Accounts Dashboard React"
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

## 🚦 Running the Application

### Start the Backend Server
```bash
cd backend
node server.js
```
The backend server will run on `http://localhost:5000`

### Start the Frontend Development Server
```bash
cd frontend
npm start
```
The frontend will run on `http://localhost:3000` and automatically open in your browser.

## 📡 API Endpoints

The backend provides the following REST API endpoints:

| Method | Endpoint | Description |
|--------|----------|-------------|
| `GET` | `/accounts` | Retrieve all accounts |
| `POST` | `/accounts` | Create a new account |
| `DELETE` | `/accounts/:id` | Delete an account by ID |

### Example API Usage

**Get all accounts:**
```bash
GET http://localhost:5000/accounts
```

**Add a new account:**
```bash
POST http://localhost:5000/accounts
Content-Type: application/json

{
  "name": "Investment Account",
  "balance": 10000
}
```

**Delete an account:**
```bash
DELETE http://localhost:5000/accounts/1
```

## 🎯 Usage

1. **View Accounts**: All accounts are displayed in a list with their names and balances
2. **Add Account**: Fill in the account name and balance, then click "Add Account"
3. **Delete Account**: Click the "❌ Delete" button next to any account to remove it
4. **Total Balance**: The total balance across all accounts is displayed at the top

## 📁 Project Structure

```
Test Accounts Dashboard React/
├── backend/
│   ├── package.json
│   └── server.js
├── frontend/
│   ├── package.json
│   ├── public/
│   │   ├── index.html
│   │   ├── manifest.json
│   │   └── robots.txt
│   └── src/
│       ├── App.css
│       ├── App.js
│       └── index.js
└── README.md
```

## 🔄 Development Workflow

1. Start both servers (backend on :5000, frontend on :3000)
2. Make changes to the code
3. Frontend changes will hot-reload automatically
4. Backend changes require server restart

## 🧪 Testing

### Frontend Testing
```bash
cd frontend
npm test
```

### Manual Testing
- Test account creation with various names and balances
- Verify account deletion functionality
- Check total balance calculation accuracy
- Test error handling for network issues

## 🚀 Deployment Considerations

- **Environment Variables**: Consider using environment variables for API URLs in production
- **Database**: Currently uses in-memory storage; consider integrating a database for persistence
- **Authentication**: Add user authentication for multi-user support
- **Validation**: Implement server-side validation for account data

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 🐛 Known Issues

- Account data is stored in memory and will be lost when the server restarts
- No input validation on the frontend for negative balances
- No confirmation dialog for account deletion

## 🔮 Future Enhancements

- [ ] Add data persistence with a database
- [ ] Implement user authentication
- [ ] Add account categories and filtering
- [ ] Include transaction history
- [ ] Add data visualization charts
- [ ] Implement account editing functionality
- [ ] Add export functionality for account data

---

**Happy Coding!** 🎉