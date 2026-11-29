const fallbackImage = '/games/placeholder.svg'

function handleImageError(event) {
  if (!event.currentTarget.src.includes('placeholder.svg')) {
    event.currentTarget.src = fallbackImage
  }
}

export default function GameDetail({ game, onClose, onToggleFavorite }) {
  return (
    <section className="detail-panel" aria-label={`Detail game ${game.title}`}>
      <button type="button" className="detail-close" aria-label="Tutup detail" onClick={onClose}>&times;</button>
      <div className="detail-content">
        <img
          className="detail-image"
          src={game.image || fallbackImage}
          alt={`Cover game ${game.title}`}
          onError={handleImageError}
        />
        <div>
          <p className="detail-label">Detail game</p>
          <h3>{game.title}</h3>
          <div className="badges">
            <span className="badge platform">{game.platform}</span>
            <span className="badge genre">{game.genre}</span>
            {game.favorite && <span className="badge favorite">Favorit</span>}
          </div>
          <p className="detail-description">{game.description}</p>
          <button type="button" className="primary-button" onClick={() => onToggleFavorite(game.id)}>
            {game.favorite ? 'Hapus dari Favorit' : 'Tambah ke Favorit'}
          </button>
        </div>
      </div>
    </section>
  )
}
