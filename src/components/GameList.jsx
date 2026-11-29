import EmptyState from './EmptyState'
import GameCard from './GameCard'

export default function GameList({ title, games, onDelete, onToggleFavorite, onSelect, onReset }) {
  const headingId = `daftar-${title.toLowerCase()}`

  return (
    <section className="game-section" aria-labelledby={headingId}>
      <div className="section-heading">
        <h3 id={headingId}>{title}</h3>
        <span>{games.length} game</span>
      </div>
      {games.length > 0 ? (
        <div className="game-grid">
          {games.map((game) => (
            <GameCard
              key={game.id}
              game={game}
              onDelete={onDelete}
              onToggleFavorite={onToggleFavorite}
              onSelect={onSelect}
            />
          ))}
        </div>
      ) : (
        <EmptyState
          title={`Belum ada game ${title} yang cocok`}
          message="Coba kata kunci atau filter lain, atau tambahkan game baru."
          onReset={onReset}
        />
      )}
    </section>
  )
}
