import { useFinance } from "../../context/FinanceContext";
import { categoryOptions } from "../../data/mockTransactions";
import SectionHeader from "../common/SectionHeader";
import TransactionsTable from "./TransactionsTable";
import ExportActions from "./ExportActions";

export default function TransactionsSection() {
  const { state, dispatch, setEditingTransaction, setIsModalOpen } = useFinance();

  const openAddModal = () => {
    setEditingTransaction(null);
    setIsModalOpen(true);
  };

  return (
    <article className="panel">
      <SectionHeader
        title="Transactions"
        subtitle="Search, filter, sort, export, and group records"
        action={
          <div className="header-actions">
            <ExportActions />
            {state.role === "admin" && (
              <button className="primary-btn" onClick={openAddModal}>
                + Add Transaction
              </button>
            )}
          </div>
        }
      />

      <div className="toolbar advanced-toolbar">
        <input
          type="text"
          placeholder="Search by description, category, or ID"
          value={state.filters.search}
          onChange={(e) =>
            dispatch({
              type: "SET_FILTER",
              payload: { name: "search", value: e.target.value }
            })
          }
        />

        <select
          value={state.filters.type}
          onChange={(e) =>
            dispatch({
              type: "SET_FILTER",
              payload: { name: "type", value: e.target.value }
            })
          }
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          value={state.filters.category}
          onChange={(e) =>
            dispatch({
              type: "SET_FILTER",
              payload: { name: "category", value: e.target.value.toLowerCase() }
            })
          }
        >
          {categoryOptions.map((category) => (
            <option
              key={category}
              value={category === "All" ? "all" : category.toLowerCase()}
            >
              {category}
            </option>
          ))}
        </select>

        <input
          type="date"
          value={state.filters.startDate}
          onChange={(e) =>
            dispatch({
              type: "SET_FILTER",
              payload: { name: "startDate", value: e.target.value }
            })
          }
        />

        <input
          type="date"
          value={state.filters.endDate}
          onChange={(e) =>
            dispatch({
              type: "SET_FILTER",
              payload: { name: "endDate", value: e.target.value }
            })
          }
        />

        <input
          type="number"
          placeholder="Min amount"
          value={state.filters.minAmount}
          onChange={(e) =>
            dispatch({
              type: "SET_FILTER",
              payload: { name: "minAmount", value: e.target.value }
            })
          }
        />

        <input
          type="number"
          placeholder="Max amount"
          value={state.filters.maxAmount}
          onChange={(e) =>
            dispatch({
              type: "SET_FILTER",
              payload: { name: "maxAmount", value: e.target.value }
            })
          }
        />

        <select
          value={state.filters.groupBy}
          onChange={(e) =>
            dispatch({
              type: "SET_FILTER",
              payload: { name: "groupBy", value: e.target.value }
            })
          }
        >
          <option value="none">No Grouping</option>
          <option value="category">Group by Category</option>
          <option value="type">Group by Type</option>
          <option value="month">Group by Month</option>
        </select>

        <select
          value={state.filters.sortBy}
          onChange={(e) =>
            dispatch({
              type: "SET_FILTER",
              payload: { name: "sortBy", value: e.target.value }
            })
          }
        >
          <option value="date-desc">Newest First</option>
          <option value="date-asc">Oldest First</option>
          <option value="amount-high">Amount High to Low</option>
          <option value="amount-low">Amount Low to High</option>
        </select>

        <button
          className="secondary-btn"
          onClick={() => dispatch({ type: "RESET_FILTERS" })}
        >
          Reset
        </button>
      </div>

      <TransactionsTable />
    </article>
  );
}