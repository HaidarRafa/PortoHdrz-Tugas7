export default function EmptyState({ title, message, onReset }) {
  return (
    <div className="empty-state">
      <p className="empty-title">{title}</p>
      <p>{message}</p>
      {onReset && (
        <button type="button" className="secondary-button" onClick={onReset}>Reset Filter</button>
      )}
    </div>
  )
}
