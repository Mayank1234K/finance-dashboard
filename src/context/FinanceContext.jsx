import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useReducer,
  useState
} from "react";
import { fetchMockTransactions } from "../services/mockApi";
import {
  filterTransactions,
  sortTransactions,
  groupTransactions
} from "../utils/filters";
import {
  getSummary,
  getCategoryBreakdown,
  getMonthlyTrend,
  getInsights
} from "../utils/analytics";

const FinanceContext = createContext(null);

const defaultFilters = {
  search: "",
  type: "all",
  category: "all",
  sortBy: "date-desc",
  startDate: "",
  endDate: "",
  minAmount: "",
  maxAmount: "",
  groupBy: "none"
};

const initialState = {
  role: "viewer",
  theme: "dark",
  transactions: [],
  filters: defaultFilters,
  loading: true
};

function loadPersistedState() {
  try {
    const saved = localStorage.getItem("finance_dashboard_state");
    if (!saved) return initialState;
    const parsed = JSON.parse(saved);

    return {
      ...initialState,
      ...parsed,
      filters: {
        ...defaultFilters,
        ...(parsed.filters || {})
      },
      loading: true
    };
  } catch {
    return initialState;
  }
}

function financeReducer(state, action) {
  switch (action.type) {
    case "SET_ROLE":
      return { ...state, role: action.payload };

    case "SET_THEME":
      return { ...state, theme: action.payload };

    case "SET_LOADING":
      return { ...state, loading: action.payload };

    case "LOAD_TRANSACTIONS":
      return { ...state, transactions: action.payload, loading: false };

    case "SET_FILTER":
      return {
        ...state,
        filters: {
          ...state.filters,
          [action.payload.name]: action.payload.value
        }
      };

    case "RESET_FILTERS":
      return {
        ...state,
        filters: defaultFilters
      };

    case "ADD_TRANSACTION":
      return {
        ...state,
        transactions: [
          { ...action.payload, id: `TXN-${Date.now()}` },
          ...state.transactions
        ]
      };

    case "UPDATE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.map((txn) =>
          txn.id === action.payload.id ? action.payload : txn
        )
      };

    case "DELETE_TRANSACTION":
      return {
        ...state,
        transactions: state.transactions.filter((txn) => txn.id !== action.payload)
      };

    default:
      return state;
  }
}

export function FinanceProvider({ children }) {
  const [state, dispatch] = useReducer(financeReducer, initialState, loadPersistedState);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", state.theme);
  }, [state.theme]);

  useEffect(() => {
    const loadData = async () => {
      dispatch({ type: "SET_LOADING", payload: true });
      const data = await fetchMockTransactions();
      const existingSaved = JSON.parse(
        localStorage.getItem("finance_dashboard_state") || "{}"
      );

      dispatch({
        type: "LOAD_TRANSACTIONS",
        payload:
          existingSaved.transactions && existingSaved.transactions.length
            ? existingSaved.transactions
            : data
      });
    };

    loadData();
  }, []);

  useEffect(() => {
    if (!state.loading) {
      localStorage.setItem(
        "finance_dashboard_state",
        JSON.stringify({
          role: state.role,
          theme: state.theme,
          transactions: state.transactions,
          filters: state.filters
        })
      );
    }
  }, [state]);

  const filteredTransactions = useMemo(() => {
    const filtered = filterTransactions(state.transactions, state.filters);
    return sortTransactions(filtered, state.filters.sortBy);
  }, [state.transactions, state.filters]);

  const groupedTransactions = useMemo(() => {
    return groupTransactions(filteredTransactions, state.filters.groupBy);
  }, [filteredTransactions, state.filters.groupBy]);

  const summary = useMemo(() => getSummary(state.transactions), [state.transactions]);
  const categoryBreakdown = useMemo(
    () => getCategoryBreakdown(filteredTransactions),
    [filteredTransactions]
  );
  const monthlyTrend = useMemo(
    () => getMonthlyTrend(filteredTransactions),
    [filteredTransactions]
  );
  const insights = useMemo(
    () => getInsights(filteredTransactions),
    [filteredTransactions]
  );

  const value = {
    state,
    dispatch,
    filteredTransactions,
    groupedTransactions,
    summary,
    categoryBreakdown,
    monthlyTrend,
    insights,
    editingTransaction,
    isModalOpen,
    setEditingTransaction,
    setIsModalOpen
  };

  return <FinanceContext.Provider value={value}>{children}</FinanceContext.Provider>;
}

export function useFinance() {
  const context = useContext(FinanceContext);
  if (!context) {
    throw new Error("useFinance must be used within FinanceProvider");
  }
  return context;
}