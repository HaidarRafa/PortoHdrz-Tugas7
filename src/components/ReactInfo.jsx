const topics = [
  {
    title: 'Komponen',
    text: 'Aplikasi dipecah menjadi 10 komponen fungsi, antara lain Header, PlatformFilter, SearchBar, GameForm, GameCard, GameList, GameDetail, EmptyState, Footer, dan ReactInfo.',
    example: 'Contoh: GameList merender banyak GameCard sehingga tampilan katalog dapat dipakai ulang.',
  },
  {
    title: 'Props',
    text: 'App mengirim data dan handler ke komponen anak melalui props, misalnya game, onDelete, onToggleFavorite, dan onSelect ke GameCard.',
    example: 'Contoh: GameCard hanya menampilkan data dan memanggil handler yang diterima dari App.',
  },
  {
    title: 'State',
    text: 'useState menyimpan games, query, platform, genre, selectedId, dan showForm di App, serta form di GameForm.',
    example: 'Contoh: mengubah query langsung memfilter katalog tanpa reload halaman.',
  },
  {
    title: 'Event Handling',
    text: 'Event submit formulir, input pencarian, dan klik tombol dihubungkan ke addGame, deleteGame, toggleFavorite, dan toggleForm.',
    example: 'Contoh: tombol Hapus memanggil deleteGame(id), lalu state games diperbarui.',
  },
]

export default function ReactInfo() {
  return (
    <section className="react-info" id="implementasi-react" aria-labelledby="judul-react-info">
      <div className="react-info-head">
        <div>
          <p className="eyebrow">Catatan belajar</p>
          <h2 id="judul-react-info">Implementasi React</h2>
        </div>
        <p className="react-info-lead">
          Empat konsep utama yang dipakai untuk membangun katalog interaktif ini.
        </p>
      </div>
      <div className="react-info-list">
        {topics.map((topic) => (
          <details key={topic.title}>
            <summary>{topic.title}</summary>
            <p>{topic.text}</p>
            <p>{topic.example}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
