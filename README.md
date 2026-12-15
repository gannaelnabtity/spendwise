# SpendWise – Personal Budget Tracker

## 1. Project Overview
SpendWise is a personal budget tracking web application that helps users manage and organize their daily expenses. Users can create an account, log in securely, manage expense records, and organize their spending through categories.

## 2. Problem Statement
Many people find it difficult to track their daily spending and understand where their money goes. SpendWise provides a simple digital solution to record and manage expenses in one place.

## 3. Main Features
- User registration and login.
- Secure password hashing.
- JWT-based authentication.
- Add, view, edit, and delete expenses.
- Create, view, edit, and delete expense categories.
- View total expenses and recent transactions.
- User-specific data management.

## 4. Technologies Used

### Frontend
- React.js
- Vite
- React Router
- Axios
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcryptjs

## 5. System Architecture
SpendWise follows the MERN stack architecture:

- React provides the user interface.
- Axios sends HTTP requests to the backend.
- Express.js handles API requests and routes.
- Node.js runs the backend application.
- MongoDB stores users, expenses, and categories.

## 6. Database Models
- **User:** Stores user information and hashed passwords.
- **Expense:** Stores expense amount, date, note, category, and associated user.
- **Category:** Stores category names and their associated users.

## 7. Installation and Setup

### Backend
```bash
cd backend
npm install
npm run dev
```

### Frontend
Open another terminal:
```bash
cd frontend
npm install
npm run dev
```

Create a `.env` file inside the backend folder and configure:
```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## 8. Application URLs
- Frontend: http://localhost:5173
- Backend: http://localhost:3000
- API Health Check: http://localhost:3000/api/health

## 9. Team Project
SpendWise was developed as a team project using the MERN stack.