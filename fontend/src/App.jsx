import { useState, useEffect } from "react";
import "./App.css";
import api from "./utils/api";

function App() {
  let [budget, setBudget] = useState(10000);
  let [isEdit, setIsEdit] = useState(false);
  let [saveIndex, setEditIndex] = useState(null);

  let [expense, setExpense] = useState({
    name: "",
    amount: 0,
    category: "",
  });

  let [records, setRecords] = useState([]);

  // ✅ FETCH + CALCULATE BUDGET
  async function fetchExpenses() {
    let data = await api.getExpenses();
    setRecords(data || []);

    // 🔥 calculate total spent
    let totalSpent = (data || []).reduce(
      (sum, item) => sum + Number(item.amount),
      0
    );

    // 🔥 update remaining budget
    setBudget(10000 - totalSpent);
  }

  useEffect(() => {
    fetchExpenses();
  }, []);

  // ✅ INPUT CHANGE
  let handleChange = (e) => {
    let n = e.target.name;
    let v = e.target.value;
    setExpense({ ...expense, [n]: v });
  };

  // ✅ ADD EXPENSE
  let handleSubmit = async () => {
    if (!expense.name || !expense.amount || !expense.category) return;

    await api.postExpense(expense);

    fetchExpenses();

    setExpense({
      name: "",
      amount: 0,
      category: "",
    });
  };

  // ✅ DELETE
  let handleDelete = async (id) => {
    await api.deleteExpense(id);
    fetchExpenses();
  };

  // ✅ EDIT
  let handleEdit = (item) => {
    setExpense(item);
    setIsEdit(true);
    setEditIndex(item.id);
  };

  // ✅ UPDATE
  let handleUpdate = async () => {
    await api.updateExpense(saveIndex, expense);

    fetchExpenses();

    setExpense({
      name: "",
      amount: 0,
      category: "",
    });

    setIsEdit(false);
    setEditIndex(null);
  };

  return (
    <div className="app">
      <section className="budget-form">
        <div className="budget-header">
          <h1>Total Budget: ₹{budget}</h1>
        </div>

        <label>
          Name{" "}
          <input
            type="text"
            name="name"
            value={expense.name}
            onChange={handleChange}
          />
        </label>

        <br /><br />

        <label>
          Category
          <select
            name="category"
            value={expense.category}
            onChange={handleChange}
          >
            <option value="">Select Category</option>
            <option value="food">Food</option>
            <option value="transportation">Transportation</option>
            <option value="entertainment">Entertainment</option>
            <option value="utilities">Utilities</option>
            <option value="healthcare">Healthcare</option>
          </select>
        </label>

        <br /><br />

        <label>
          Expense{" "}
          <input
            type="number"
            name="amount"
            value={expense.amount}
            onChange={handleChange}
          />
        </label>

        <br /><br />

        {!isEdit && (
          <button className="btn" onClick={handleSubmit}>
            Submit
          </button>
        )}

        {isEdit && (
          <button className="btn" onClick={handleUpdate}>
            Update
          </button>
        )}
      </section>

      <section className="records-list">
        {records.length === 0 && (
          <p className="empty">No expenses logged yet.</p>
        )}

        {records.map((v, i) => {
          return (
            <article key={i} className="record-card">
              <h3>{v.name}</h3>
              <p>Category: {v.category}</p>
              <p>Spent: ₹{v.amount}</p>

              <div className="actions">
                <button onClick={() => handleEdit(v)}>Edit</button>
                <button onClick={() => handleDelete(v.id)}>Delete</button>
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}

export default App;