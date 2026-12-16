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

## 3.1 The Full Product
SpendWise is a full-stack web application that allows users to manage their personal expenses.
The application provides the following features:
- **User Registration:** Users can create a new account by entering their name, email, and password.
- **User Login:** Registered users can securely log in to access their accounts.
- **Expense Management:** Users can add, view, edit, and delete their expenses.
- **Category Management:** Users can create, view, edit, and delete expense categories.
- **Dashboard:** Users can view their total expenses and recent transactions.
- **User-Specific Data:** Each user can access and manage their own expenses and categories.

## 3.2 Use Cases

### Use Case 1: User Registration and Login
- The user creates a new account using their name, email, and password.
- The system securely hashes the password before storing it.
- The user can log in using their email and password.
- The system generates a JWT token for authentication.

### Use Case 2: Add Expense
- The user opens the Expenses page.
- The user enters the expense amount, date, note, and category.
- The system saves the expense in the database.
- The new expense appears in the user's expense list.

### Use Case 3: Edit and Delete Expense
- The user views their existing expenses.
- The user can edit an expense's information.
- The user can delete an expense.
- The system updates the database and displays the changes.

### Use Case 4: Manage Categories
- The user can create a new expense category.
- The user can view their existing categories.
- The user can edit a category name.
- The user can delete a category.

  ## 4. Who Owns What

| Team Member | Responsibilities |
|---|---|
| Habiba Hany | Frontend Development using React.js, UI design, and application pages. |
| Farida Sherif | Backend Development using Node.js, Express.js, and API routes. |
| Ganna Ali | Database design and management using MongoDB and Mongoose models. |
| Shams Shady | Authentication, frontend-backend integration, and application testing. |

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

  ## 6. Data Model

SpendWise uses MongoDB with Mongoose to manage three main collections: User, Expense, and Category.

### 1. User Model

The User model stores the registered users' information.

```javascript
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);
```

### 2. Expense Model

The Expense model stores each user's expenses, including the amount, date, note, and category.

```javascript
const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    amount: {
      type: Number,
      required: true,
      min: 0.01,
    },
    date: {
      type: Date,
      required: true,
      default: Date.now,
    },
    note: {
      type: String,
      trim: true,
      default: "",
    },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Expense", expenseSchema);
```

### 3. Category Model

The Category model stores the categories created by each user.

```javascript
const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true }
);

categorySchema.index({ user: 1, name: 1 }, { unique: true });

module.exports = mongoose.model("Category", categorySchema);
```
## 7. Run It Locally

### Prerequisites
- Node.js and npm installed.
- MongoDB connection string.

### 1. Clone the Repository

```bash
git clone https://github.com/gannaelnabtity/spendwise.git
cd spendwise
```

### 2. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend:

```bash
npm run dev
```

### 3. Set Up the Frontend

Open a second terminal:

```bash
cd frontend
npm install
npm run dev
```

Open the frontend at:

http://localhost:5173

The backend runs at:

http://localhost:3000

### Relationships

- Each user can have multiple expenses.
- Each user can have multiple categories.
- Each expense belongs to one user and one category.
- MongoDB ObjectIds are used to reference related documents.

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

## 9. Deployed Application URLs

- **Frontend:** https://spendwise-ten-puce.vercel.app
- **Backend:** https://spendwisee-26b7.onrender.com
- **API Health Check:** https://spendwisee-26b7.onrender.com/api/health

## 10. Team Project
SpendWise was developed as a team project using the MERN stack.
