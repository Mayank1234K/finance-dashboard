import { useFinance } from "../../context/FinanceContext";
import { formatCurrency } from "../../utils/formatters";

export default function SummaryCards() {
  const { summary } = useFinance();

  const cards = [
    {
      label: "Total Balance",
      value: formatCurrency(summary.balance),
      tone: "neutral"
    },
    {
      label: "Total Income",
      value: formatCurrency(summary.income),
      tone: "success"
    },
    {
      label: "Total Expenses",
      value: formatCurrency(summary.expenses),
      tone: "danger"
    }
  ];

  return (
    <div className="summary-grid">
      {cards.map((card) => (
        <article key={card.label} className={`summary-card ${card.tone}`}>
          <p>{card.label}</p>
          <h3>{card.value}</h3>
        </article>
      ))}
    </div>
  );
}