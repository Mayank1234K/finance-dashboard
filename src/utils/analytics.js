import { monthKeyToLabel } from "./formatters";

export const getSummary = (transactions) => {
  const income = transactions
    .filter((item) => item.type === "income")
    .reduce((sum, item) => sum + item.amount, 0);

  const expenses = transactions
    .filter((item) => item.type === "expense")
    .reduce((sum, item) => sum + item.amount, 0);

  return {
    income,
    expenses,
    balance: income - expenses
  };
};

export const getCategoryBreakdown = (transactions) => {
  const expenses = transactions.filter((item) => item.type === "expense");
  const grouped = expenses.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + item.amount;
    return acc;
  }, {});

  return Object.entries(grouped)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);
};

export const getMonthlyTrend = (transactions) => {
  const grouped = transactions.reduce((acc, item) => {
    const monthKey = item.date.slice(0, 7);
    if (!acc[monthKey]) {
      acc[monthKey] = { income: 0, expenses: 0 };
    }

    if (item.type === "income") {
      acc[monthKey].income += item.amount;
    } else {
      acc[monthKey].expenses += item.amount;
    }

    return acc;
  }, {});

  return Object.entries(grouped)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([month, values]) => ({
      month,
      label: monthKeyToLabel(month),
      income: values.income,
      expenses: values.expenses,
      balance: values.income - values.expenses
    }));
};

export const getInsights = (transactions) => {
  const categoryBreakdown = getCategoryBreakdown(transactions);
  const monthlyTrend = getMonthlyTrend(transactions);
  const topCategory = categoryBreakdown[0];

  const latestMonth = monthlyTrend[monthlyTrend.length - 1];
  const previousMonth = monthlyTrend[monthlyTrend.length - 2];

  const highestExpenseTransaction = transactions
    .filter((item) => item.type === "expense")
    .sort((a, b) => b.amount - a.amount)[0];

  const monthlyComparison =
    latestMonth && previousMonth
      ? latestMonth.expenses - previousMonth.expenses
      : 0;

  return {
    topCategory: topCategory
      ? `${topCategory.name} (${topCategory.value})`
      : "No expense data",
    monthlyComparison,
    highestExpenseTransaction,
    latestMonth
  };
};