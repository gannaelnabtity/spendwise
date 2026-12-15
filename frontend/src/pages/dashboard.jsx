
import { useContext, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";
import API from "../services/api";

function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const [expenses, setExpenses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const [expenseResponse, categoryResponse] = await Promise.all([
          API.get("/expenses"),
          API.get("/categories"),
        ]);

        setExpenses(expenseResponse.data);
        setCategories(categoryResponse.data);
      } catch (error) {
        console.error("Could not load dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const totalExpenses = expenses.reduce(
    (total, expense) => total + Number(expense.amount),
    0
  );

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="dashboard">
      <header>
        <h1>SpendWise</h1>

        <div className="dashboard-actions">
          <Link to="/expenses" className="nav-link">Expenses</Link>
          <Link to="/categories" className="nav-link">Categories</Link>
          <button onClick={handleLogout}>Logout</button>
        </div>
      </header>

      <main>
        <h2>Welcome, {user?.name || "Student"}!</h2>
        <p>Manage your money smarter with SpendWise.</p>

        {loading ? (
          <p>Loading dashboard...</p>
        ) : (
          <>
            <div className="dashboard-cards">
              <div className="card">
                <h3>Total Expenses</h3>
                <p>{totalExpenses.toFixed(2)} EGP</p>
              </div>

              <div className="card">
                <h3>Categories</h3>
                <p>{categories.length}</p>
              </div>

              <div className="card">
                <h3>Recent Activity</h3>
                <p>{expenses.length} Expenses</p>
              </div>
            </div>

            <h2>Recent Expenses</h2>

            {expenses.length === 0 ? (
              <p>No expenses yet.</p>
            ) : (
              expenses.slice(0, 5).map((expense) => (
                <div className="card" key={expense._id}>
                  <h3>{expense.category?.name || "Category"}</h3>
                  <p>{expense.note || "No note"}</p>
                  <p>{Number(expense.amount).toFixed(2)} EGP</p>
                </div>
              ))
            )}
          </>
        )}
      </main>
    </div>
  );
}

export default Dashboard;
