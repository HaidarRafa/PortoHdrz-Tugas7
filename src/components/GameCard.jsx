const fallbackImage = '/games/placeholder.svg'

function handleImageError(event) {
  if (!event.currentTarget.src.includes('placeholder.svg')) {
    event.currentTarget.src = fallbackImage
  }
}

export default function GameCard({ game, onDelete, onToggleFavorite, onSelect }) {
  return (
    <article className="game-card">
      <img
        className="game-image"
        src={game.image || fallbackImage}
        alt={`Cover game ${game.title}`}
        loading="lazy"
        onError={handleImageError}
      />
      <div className="game-card-body">
        <div className="badges">
          <span className="badge platform">{game.platform}</span>
          <span className="badge genre">{game.genre}</span>
          {game.favorite && <span className="badge favorite">Favorit</span>}
        </div>
        <h4>{game.title}</h4>
        <p>{game.description}</p>
        <div className="card-actions">
          <button type="button" className="small-button" onClick={() => onSelect(game.id)}>Detail</button>
          <button
            type="button"
            className={game.favorite ? 'small-button active' : 'small-button'}
            aria-pressed={game.favorite}
            onClick={() => onToggleFavorite(game.id)}
          >
            {game.favorite ? 'Hapus Favorit' : 'Tambah Favorit'}
          </button>
          <button type="button" className="small-button danger" onClick={() => onDelete(game.id)}>Hapus</button>
        </div>
      </div>
    </article>
  )
}
