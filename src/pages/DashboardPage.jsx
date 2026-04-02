import { useFinance } from "../context/FinanceContext";
import RoleSwitcher from "../components/role/RoleSwitcher";
import SummaryCards from "../components/dashboard/SummaryCards";
import BalanceTrendChart from "../components/dashboard/BalanceTrendChart";
import CategoryBreakdownChart from "../components/dashboard/CategoryBreakdownChart";
import InsightsPanel from "../components/insights/InsightsPanel";
import TransactionsSection from "../components/transactions/TransactionsSection";
import TransactionFormModal from "../components/transactions/TransactionFormModal";
import ThemeToggle from "../components/common/ThemeToggle";
import LoadingState from "../components/common/LoadingState";

export default function DashboardPage() {
  const { state } = useFinance();

  if (state.loading) {
    return <LoadingState />;
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div>
          <div className="brand">
            <div className="brand-logo">NP</div>
            <div>
              <h1>Zorvyn</h1>
              <p>Personal finance dashboard</p>
            </div>
          </div>

          <nav className="side-nav">
            <a href="#overview">Overview</a>
            <a href="#insights">Insights</a>
            <a href="#transactions">Transactions</a>
          </nav>
        </div>

        <div className="sidebar-footer">
          <span className={`role-pill ${state.role}`}>{state.role}</span>
          <p></p>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Finance Dashboard UI Assignment</p>
            <h2>Zorvyn finance overview</h2>
          </div>

          <div className="topbar-actions">
            <ThemeToggle />
            <RoleSwitcher />
          </div>
        </header>

        <section id="overview" className="section-block reveal">
          <SummaryCards />
        </section>

        <section className="charts-grid reveal">
          <BalanceTrendChart />
          <CategoryBreakdownChart />
        </section>

        <section id="insights" className="section-block reveal">
          <InsightsPanel />
        </section>

        <section id="transactions" className="section-block reveal">
          <TransactionsSection />
        </section>
      </main>

      <TransactionFormModal />
    </div>
  );
}