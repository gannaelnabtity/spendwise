
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function Expenses() {
  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);

  const [amount, setAmount] = useState("");
  const [date, setDate] = useState(
    new Date().toISOString().split("T")[0]
  );
  const [note, setNote] = useState("");
  const [category, setCategory] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState(null);

  const fetchData = async () => {
    try {
      const [expenseResponse, categoryResponse] = await Promise.all([
        API.get("/expenses"),
        API.get("/categories"),
      ]);

      setExpenses(expenseResponse.data);
      setCategories(categoryResponse.data);
    } catch (err) {
      setError("Could not load expenses or categories.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const resetForm = () => {
    setAmount("");
    setDate(new Date().toISOString().split("T")[0]);
    setNote("");
    setCategory("");
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const expenseData = {
        amount: Number(amount),
        date,
        note,
        category,
      };

      if (editingId) {
        await API.put(`/expenses/${editingId}`, expenseData);
      } else {
        await API.post("/expenses", expenseData);
      }

      resetForm();
      await fetchData();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not save expense."
      );
    }
  };

  const handleEdit = (expense) => {
    setEditingId(expense._id);
    setAmount(expense.amount);
    setDate(new Date(expense.date).toISOString().split("T")[0]);
    setNote(expense.note || "");
    setCategory(expense.category?._id || expense.category);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this expense?")) {
      return;
    }

    try {
      await API.delete(`/expenses/${id}`);
      await fetchData();
    } catch (err) {
      setError("Could not delete expense.");
    }
  };

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  return (
    <div className="page-container">
      <h1>Manage Expenses</h1>

      <p>
        <Link to="/dashboard">Back to Dashboard</Link>
      </p>

      <h2>Total Expenses: {totalExpenses.toFixed(2)} EGP</h2>

      <form className="expense-form" onSubmit={handleSubmit}>
        <h2>{editingId ? "Edit Expense" : "Add New Expense"}</h2>

        <label>Amount (EGP)</label>
        <input
          type="number"
          min="0.01"
          step="0.01"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
          required
        />

        <label>Date</label>
        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />

        <label>Category</label>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Select a category</option>
          {categories.map((item) => (
            <option key={item._id} value={item._id}>
              {item.name}
            </option>
          ))}
        </select>

        <label>Note</label>
        <input
          type="text"
          placeholder="What did you spend on?"
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <button type="submit">
          {editingId ? "Update Expense" : "Add Expense"}
        </button>

        {editingId && (
          <button type="button" onClick={resetForm}>
            Cancel Edit
          </button>
        )}
      </form>

      {error && <p className="error-message">{error}</p>}

      <h2>Expense History</h2>

      {loading ? (
        <p>Loading expenses...</p>
      ) : expenses.length === 0 ? (
        <p>No expenses yet. Add your first expense!</p>
      ) : (
        <div className="expense-list">
          {expenses.map((expense) => (
            <div className="expense-item" key={expense._id}>
              <div>
                <h3>{expense.category?.name || "Category"}</h3>
                <p>{expense.note || "No note"}</p>
                <p>{new Date(expense.date).toLocaleDateString()}</p>
                <strong>{Number(expense.amount).toFixed(2)} EGP</strong>
              </div>

              <div>
                <button onClick={() => handleEdit(expense)}>
                  Edit
                </button>
                <button onClick={() => handleDelete(expense._id)}>
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Expenses;
