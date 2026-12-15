
import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

function Categories() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchCategories = async () => {
    try {
      const response = await API.get("/categories");
      setCategories(response.data);
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not load categories."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let isMounted = true;

    const loadCategories = async () => {
      try {
        const response = await API.get("/categories");

        if (isMounted) {
          setCategories(response.data);
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message || "Could not load categories."
          );
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    loadCategories();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleAdd = async (e) => {
    e.preventDefault();
    setError("");

    try {
      await API.post("/categories", { name });
      setName("");
      await fetchCategories();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not add category."
      );
    }
  };

  const handleEdit = async (category) => {
    const newName = prompt("Enter the new category name:", category.name);

    if (!newName || !newName.trim()) return;

    try {
      await API.put(`/categories/${category._id}`, {
        name: newName.trim(),
      });
      await fetchCategories();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not update category."
      );
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this category?")) {
      return;
    }

    try {
      await API.delete(`/categories/${id}`);
      await fetchCategories();
    } catch (err) {
      setError(
        err.response?.data?.message || "Could not delete category."
      );
    }
  };

  return (
    <div className="page-container">
      <h1>Manage Categories</h1>
      <Link to="/dashboard">Back to Dashboard</Link>

      <form onSubmit={handleAdd} className="category-form">
        <input
          type="text"
          placeholder="Enter category name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <button type="submit">Add Category</button>
      </form>

      {error && <p className="error-message">{error}</p>}

      {loading ? (
        <p>Loading categories...</p>
      ) : categories.length === 0 ? (
        <p>No categories yet. Add your first category!</p>
      ) : (
        <div className="category-list">
          {categories.map((category) => (
            <div className="category-item" key={category._id}>
              <span>{category.name}</span>

              <div>
                <button onClick={() => handleEdit(category)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(category._id)}>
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

export default Categories;
