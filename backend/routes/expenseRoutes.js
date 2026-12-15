
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  createExpense,
  getExpenses,
  updateExpense,
  deleteExpense,
} = require("../controllers/expenseController");

// All expense routes require login
router.use(protect);

// Create expense
router.post("/", createExpense);

// Get all expenses
router.get("/", getExpenses);

// Update expense
router.put("/:id", updateExpense);

// Delete expense
router.delete("/:id", deleteExpense);

module.exports = router;
