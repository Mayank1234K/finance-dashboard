import {
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip
} from "recharts";
import { useFinance } from "../../context/FinanceContext";
import SectionHeader from "../common/SectionHeader";
import { formatCurrency } from "../../utils/formatters";

const COLORS = ["#2563eb", "#14b8a6", "#f59e0b", "#ef4444", "#8b5cf6", "#06b6d4", "#84cc16"];

export default function CategoryBreakdownChart() {
  const { categoryBreakdown } = useFinance();

  return (
    <article className="panel chart-panel">
      <SectionHeader
        title="Spending Breakdown"
        subtitle="Category-wise expense distribution"
      />
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={320}>
          <PieChart>
            <Pie
              data={categoryBreakdown}
              dataKey="value"
              nameKey="name"
              innerRadius={70}
              outerRadius={105}
              paddingAngle={4}
            >
              {categoryBreakdown.map((entry, index) => (
                <Cell
                  key={entry.name}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip formatter={(value) => formatCurrency(value)} />
          </PieChart>
        </ResponsiveContainer>
      </div>

      <div className="legend-list">
        {categoryBreakdown.slice(0, 5).map((item, index) => (
          <div key={item.name} className="legend-item">
            <span
              className="legend-color"
              style={{ backgroundColor: COLORS[index % COLORS.length] }}
            />
            <span>{item.name}</span>
            <strong>{formatCurrency(item.value)}</strong>
          </div>
        ))}
      </div>
    </article>
  );
}