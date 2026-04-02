export const filterTransactions = (transactions, filters) => {
  const searchValue = filters.search.trim().toLowerCase();

  return transactions.filter((txn) => {
    const matchesSearch =
      txn.description.toLowerCase().includes(searchValue) ||
      txn.category.toLowerCase().includes(searchValue) ||
      txn.id.toLowerCase().includes(searchValue);

    const matchesType = filters.type === "all" || txn.type === filters.type;
    const matchesCategory =
      filters.category === "all" ||
      txn.category.toLowerCase() === filters.category.toLowerCase();

    const matchesStartDate =
      !filters.startDate || new Date(txn.date) >= new Date(filters.startDate);

    const matchesEndDate =
      !filters.endDate || new Date(txn.date) <= new Date(filters.endDate);

    const matchesMinAmount =
      !filters.minAmount || txn.amount >= Number(filters.minAmount);

    const matchesMaxAmount =
      !filters.maxAmount || txn.amount <= Number(filters.maxAmount);

    return (
      matchesSearch &&
      matchesType &&
      matchesCategory &&
      matchesStartDate &&
      matchesEndDate &&
      matchesMinAmount &&
      matchesMaxAmount
    );
  });
};

export const sortTransactions = (transactions, sortBy) => {
  const sorted = [...transactions];

  switch (sortBy) {
    case "date-asc":
      return sorted.sort((a, b) => new Date(a.date) - new Date(b.date));
    case "amount-high":
      return sorted.sort((a, b) => b.amount - a.amount);
    case "amount-low":
      return sorted.sort((a, b) => a.amount - b.amount);
    case "date-desc":
    default:
      return sorted.sort((a, b) => new Date(b.date) - new Date(a.date));
  }
};

export const groupTransactions = (transactions, groupBy) => {
  if (groupBy === "none") return null;

  const grouped = transactions.reduce((acc, txn) => {
    let key = "";

    if (groupBy === "category") key = txn.category;
    if (groupBy === "type") key = txn.type;
    if (groupBy === "month") key = txn.date.slice(0, 7);

    if (!acc[key]) acc[key] = [];
    acc[key].push(txn);

    return acc;
  }, {});

  return Object.entries(grouped).map(([group, items]) => ({
    group,
    items
  }));
};