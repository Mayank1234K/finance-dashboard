import { useFinance } from "../../context/FinanceContext";
import { formatCurrency } from "../../utils/formatters";
import SectionHeader from "../common/SectionHeader";

export default function InsightsPanel() {
  const { insights } = useFinance();

  const comparisonText =
    insights.monthlyComparison > 0
      ? `${formatCurrency(insights.monthlyComparison)} higher than last month`
      : `${formatCurrency(Math.abs(insights.monthlyComparison))} lower than last month`;

  return (
    <article className="panel">
      <SectionHeader
        title="Smart Insights"
        subtitle="Quick observations from current financial activity"
      />

      <div className="insights-grid">
        <div className="insight-card">
          <p>Highest spending category</p>
          <h4>{insights.topCategory}</h4>
        </div>

        <div className="insight-card">
          <p>Monthly comparison</p>
          <h4>{comparisonText}</h4>
        </div>

        <div className="insight-card">
          <p>Largest expense</p>
          <h4>
            {insights.highestExpenseTransaction
              ? `${insights.highestExpenseTransaction.category} • ${formatCurrency(
                  insights.highestExpenseTransaction.amount
                )}`
              : "No data"}
          </h4>
        </div>
      </div>
    </article>
  );
}