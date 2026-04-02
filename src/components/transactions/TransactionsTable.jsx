import { useFinance } from "../../context/FinanceContext";
import { formatCurrency, formatDate } from "../../utils/formatters";
import EmptyState from "../common/EmptyState";

function TransactionRows({ items, isAdmin, onEdit, onDelete }) {
  return items.map((txn) => (
    <tr key={txn.id}>
      <td>{formatDate(txn.date)}</td>
      <td>
        <div className="description-cell">
          <strong>{txn.description}</strong>
          <span>{txn.id}</span>
        </div>
      </td>
      <td>{txn.category}</td>
      <td>
        <span className={`type-badge ${txn.type}`}>{txn.type}</span>
      </td>
      <td className={txn.type === "income" ? "income-text" : "expense-text"}>
        {txn.type === "income" ? "+" : "-"} {formatCurrency(txn.amount)}
      </td>
      {isAdmin && (
        <td>
          <div className="action-buttons">
            <button className="link-btn" onClick={() => onEdit(txn)}>
              Edit
            </button>
            <button className="link-btn danger" onClick={() => onDelete(txn.id)}>
              Delete
            </button>
          </div>
        </td>
      )}
    </tr>
  ));
}

export default function TransactionsTable() {
  const {
    state,
    filteredTransactions,
    groupedTransactions,
    dispatch,
    setEditingTransaction,
    setIsModalOpen
  } = useFinance();

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    dispatch({ type: "DELETE_TRANSACTION", payload: id });
  };

  if (!filteredTransactions.length) {
    return (
      <EmptyState
        title="No matching transactions"
        message="Try changing the filters, date range, or amount range."
      />
    );
  }

  return (
    <div className="table-wrap">
      <table className="transactions-table">
        <thead>
          <tr>
            <th>Date</th>
            <th>Description</th>
            <th>Category</th>
            <th>Type</th>
            <th>Amount</th>
            {state.role === "admin" && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {groupedTransactions
            ? groupedTransactions.map((groupBlock) => (
                <>
                  <tr key={`group-${groupBlock.group}`} className="group-row">
                    <td colSpan={state.role === "admin" ? 6 : 5}>
                      {groupBlock.group}
                    </td>
                  </tr>
                  {TransactionRows({
                    items: groupBlock.items,
                    isAdmin: state.role === "admin",
                    onEdit: handleEdit,
                    onDelete: handleDelete
                  })}
                </>
              ))
            : TransactionRows({
                items: filteredTransactions,
                isAdmin: state.role === "admin",
                onEdit: handleEdit,
                onDelete: handleDelete
              })}
        </tbody>
      </table>
    </div>
  );
}