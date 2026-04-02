export default function LoadingState() {
  return (
    <div className="loading-state">
      <div className="loader" />
      <h4>Loading dashboard data...</h4>
      <p>Fetching transactions from mock API.</p>
    </div>
  );
}