import { useFinance } from "../../context/FinanceContext";
import { exportToCSV, exportToJSON } from "../../utils/export";

export default function ExportActions() {
  const { filteredTransactions } = useFinance();

  return (
    <div className="export-actions">
      <button
        className="secondary-btn"
        onClick={() => exportToCSV(filteredTransactions, "zorvyn-transactions.csv")}
      >
        Export CSV
      </button>
      <button
        className="secondary-btn"
        onClick={() => exportToJSON(filteredTransactions, "zorvyn-transactions.json")}
      >
        Export JSON
      </button>
    </div>
  );
}