import { useEffect, useState } from "react";
import { useFinance } from "../../context/FinanceContext";
import { categoryOptions } from "../../data/mockTransactions";

const initialForm = {
  date: "",
  description: "",
  amount: "",
  category: "Groceries",
  type: "expense"
};

export default function TransactionFormModal() {
  const {
    isModalOpen,
    setIsModalOpen,
    editingTransaction,
    setEditingTransaction,
    dispatch,
    state
  } = useFinance();

  const [form, setForm] = useState(initialForm);

  useEffect(() => {
    if (editingTransaction) {
      setForm({
        ...editingTransaction,
        amount: String(editingTransaction.amount)
      });
    } else {
      setForm(initialForm);
    }
  }, [editingTransaction]);

  if (!isModalOpen || state.role !== "admin") return null;

  const closeModal = () => {
    setIsModalOpen(false);
    setEditingTransaction(null);
    setForm(initialForm);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const payload = {
      ...form,
      amount: Number(form.amount)
    };

    if (editingTransaction) {
      dispatch({ type: "UPDATE_TRANSACTION", payload });
    } else {
      dispatch({ type: "ADD_TRANSACTION", payload });
    }

    closeModal();
  };

  return (
    <div className="modal-backdrop" onClick={closeModal}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>{editingTransaction ? "Edit Transaction" : "Add Transaction"}</h3>
          <button className="icon-btn" onClick={closeModal}>✕</button>
        </div>

        <form className="transaction-form" onSubmit={handleSubmit}>
          <label>
            Date
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              required
            />
          </label>

          <label>
            Description
            <input
              type="text"
              placeholder="Enter description"
              value={form.description}
              onChange={(e) => setForm({ ...form, description: e.target.value })}
              required
            />
          </label>

          <label>
            Amount
            <input
              type="number"
              placeholder="Enter amount"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              required
              min="1"
            />
          </label>

          <label>
            Category
            <select
              value={form.category}
              onChange={(e) => setForm({ ...form, category: e.target.value })}
            >
              {categoryOptions
                .filter((item) => item !== "All")
                .map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
            </select>
          </label>

          <label>
            Type
            <select
              value={form.type}
              onChange={(e) => setForm({ ...form, type: e.target.value })}
            >
              <option value="income">Income</option>
              <option value="expense">Expense</option>
            </select>
          </label>

          <div className="form-actions">
            <button type="button" className="secondary-btn" onClick={closeModal}>
              Cancel
            </button>
            <button type="submit" className="primary-btn">
              {editingTransaction ? "Save Changes" : "Add Entry"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}