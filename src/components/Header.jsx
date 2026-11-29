export default function Header({ onAddClick }) {
  return (
    <header className="site-header">
      <div className="header-inner">
        <nav aria-label="Navigasi utama">
          <a href="#katalog">Katalog</a>
          <a href="#tentang">Tentang</a>
          <button type="button" className="nav-button" onClick={onAddClick}>Tambah Game</button>
        </nav>
      </div>
    </header>
  )
}
