# SpendWise

## 1. Team

[We will complete the four team members' information.]

## 2. The idea

SpendWise is a personal expense tracking web application that helps users manage and monitor their daily expenses. Users can register and log in securely, add expenses, edit or delete their expenses, and manage their spending categories. The application stores user data in MongoDB and provides a simple dashboard to help users keep track of their spending.

## 3.1 The full product

SpendWise is a personal finance management application that allows users to track their expenses and manage their spending.

The complete product includes the following features:

- User registration and login.
- Adding, viewing, editing, and deleting expenses.
- Creating, viewing, renaming, and deleting expense categories.
- A dashboard displaying total expenses and recent transactions.
- Monthly spending reports and expense summaries.
- Setting monthly budgets for different categories.
- Tracking spending against budgets.
- Searching and filtering expenses by date and category.
- Viewing spending history and financial trends.

## 3.2 Use cases

### Use Case 1: User Registration and Login

**What the user does:**
- Creates an account by entering their name, email, and password.
- Logs in using their email and password.

**What the user sees:**
- A registration page and a login page.
- A success message after registration.
- Access to the dashboard after successful login.

**What is stored in the database:**
- A new User document containing the user's name, email, and hashed password.
- Passwords are hashed using bcrypt.
- A JWT token is generated after successful login.

### Use Case 2: Add Expense

**What the user does:**
- Opens the Expenses page.
- Enters the expense amount, date, note, and category.
- Submits the expense.

**What the user sees:**
- The newly added expense in the expenses list.
- The updated expense total on the dashboard.

**What is stored in the database:**
- A new Expense document containing the amount, date, note, category reference, and user reference.

### Use Case 3: Edit and Delete Expense

**What the user does:**
- Views their existing expenses.
- Selects an expense to edit its information or delete it.

**What the user sees:**
- The updated expense after editing.
- The expense disappears from the list after deletion.
- The dashboard total is updated accordingly.

**What is stored in the database:**
- The selected Expense document is updated or deleted.
- Only expenses belonging to the logged-in user can be modified or deleted.

### Use Case 4: Manage Categories

**What the user does:**
- Creates a new expense category.
- Views their existing categories.
- Renames or deletes a category.

**What the user sees:**
- The updated category list after each operation.
- Categories available for selection when adding or editing expenses.

**What is stored in the database:**
- Category documents containing the category name and the user reference.
- Category documents are created, updated, or deleted according to the user's actions.

## 4. Who owns what

| Use Case | Responsible Member |
| User Registration and Login | [ganna ali] |
| Add Expense | [habiba hany] |
| Edit and Delete Expense | [farida sherif] |
| Manage Categories | [shams shady] |

## 5. Data model


### User Model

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
```

### Expense Model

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
```

### Category Model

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
```


## 6. Run it locally

### Prerequisites

- Node.js and npm installed.
- A MongoDB Atlas account and database connection string.

### Backend Setup

1. Open a terminal in the backend folder.
2. Install dependencies:

```bash
npm install
```

3. Create a `.env` file inside the backend folder with the following variables:

```env
PORT=3000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

4. Start the backend:

```bash
npm start
```

The backend runs on port 3000.

### Frontend Setup

1. Open another terminal in the frontend folder.
2. Install dependencies:

```bash
npm install
```

3. Start the frontend:

```bash
npm run dev
```

4. Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

### Environment Variables

- `PORT`: The backend server port.
- `MONGODB_URI`: MongoDB Atlas connection string.
- `JWT_SECRET`: Secret key used to sign and verify JWT tokens.

The `.env` file must not be committed to GitHub. Use `.env.example` as a reference.