export default function EmptyState({ title, message }) {
  return (
    <div className="empty-state">
      <div className="empty-state-icon">◎</div>
      <h4>{title}</h4>
      <p>{message}</p>
    </div>
  );
}