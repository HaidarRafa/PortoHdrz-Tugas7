export default function PlatformFilter({ value, onChange, options, counts }) {
  return (
    <div className="platform-filter" role="group" aria-label="Filter platform">
      {options.map((option) => {
        const count = option === 'Semua' ? counts.total : counts[option] ?? 0
        return (
          <button
            key={option}
            type="button"
            className={value === option ? 'platform-button active' : 'platform-button'}
            aria-pressed={value === option}
            onClick={() => onChange(option)}
          >
            {option} ({count})
          </button>
        )
      })}
    </div>
  )
}
