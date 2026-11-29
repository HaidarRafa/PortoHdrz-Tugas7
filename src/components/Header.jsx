export default function Header({ name, nim, total, favoriteCount, onAddClick }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <div>
          <p className="brand-name">{name}</p>
          <p className="brand-meta">NIM {nim} - Teknik Informatika</p>
        </div>
        <nav aria-label="Navigasi utama">
          <a href="#katalog">Katalog</a>
          <a href="#tentang">Tentang</a>
          <button type="button" className="nav-button" onClick={onAddClick}>Tambah Game</button>
        </nav>
      </div>
      <p className="header-stats">{total} game - {favoriteCount} favorit</p>
    </header>
  )
}
