import {
  AreaChart,
  Area,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";
import { useFinance } from "../../context/FinanceContext";
import SectionHeader from "../common/SectionHeader";
import { formatCurrency } from "../../utils/formatters";

export default function BalanceTrendChart() {
  const { monthlyTrend } = useFinance();

  return (
    <article className="panel chart-panel">
      <SectionHeader
        title="Balance Trend"
        subtitle="Monthly income, expense, and net balance"
      />
      <div className="chart-wrapper">
        <ResponsiveContainer width="100%" height={320}>
          <AreaChart data={monthlyTrend}>
            <defs>
              <linearGradient id="balanceFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.35} />
                <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.04} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="label" />
            <YAxis />
            <Tooltip formatter={(value) => formatCurrency(value)} />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#2563eb"
              fill="url(#balanceFill)"
              strokeWidth={3}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </article>
  );
}