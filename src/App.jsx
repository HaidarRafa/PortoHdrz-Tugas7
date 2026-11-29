import EmptyState from './components/EmptyState'
import Footer from './components/Footer'
import GameList from './components/GameList'
import Header from './components/Header'
import PlatformFilter from './components/PlatformFilter'
import SearchBar from './components/SearchBar'
import { genres, initialGames, platforms } from './data/games'

const studentName = 'Haidar Rafa Radinka'
const studentNim = '1247050010'
const temporaryHandler = () => {}

export default function App() {
  const counts = {
    total: initialGames.length,
    PC: initialGames.filter((game) => game.platform === 'PC').length,
    Mobile: initialGames.filter((game) => game.platform === 'Mobile').length,
  }

  return (
    <>
      <Header
        name={studentName}
        nim={studentNim}
        total={counts.total}
        favoriteCount={0}
        onAddClick={temporaryHandler}
      />

      <main className="container">
        <section className="intro" id="tentang">
          <p className="eyebrow">Pengembangan Aplikasi Web - Tugas 7</p>
          <h1>Katalog Game PC dan Mobile</h1>
          <p>
            Kumpulan game favorit dengan informasi platform, genre, dan deskripsi singkat.
            Data disusun menggunakan komponen React yang dapat digunakan kembali.
          </p>
          <p className="identity">Oleh {studentName} - NIM {studentNim}</p>
        </section>

        <section className="controls" id="katalog" aria-label="Kontrol katalog">
          <PlatformFilter
            value="Semua"
            onChange={temporaryHandler}
            options={['Semua', ...platforms]}
            counts={counts}
          />
          <SearchBar
            query=""
            onQueryChange={temporaryHandler}
            genre="Semua"
            onGenreChange={temporaryHandler}
            genres={genres}
          />
          <div className="control-actions">
            <button type="button" className="primary-button" onClick={temporaryHandler}>+ Tambah Game</button>
            <button type="button" className="secondary-button" onClick={temporaryHandler} disabled>Reset Filter</button>
          </div>
        </section>

        <GameList
          title="PC"
          games={initialGames.filter((game) => game.platform === 'PC')}
          onDelete={temporaryHandler}
          onToggleFavorite={temporaryHandler}
          onSelect={temporaryHandler}
          onReset={temporaryHandler}
        />
        <GameList
          title="Mobile"
          games={initialGames.filter((game) => game.platform === 'Mobile')}
          onDelete={temporaryHandler}
          onToggleFavorite={temporaryHandler}
          onSelect={temporaryHandler}
          onReset={temporaryHandler}
        />
      </main>

      <Footer name={studentName} nim={studentNim} />
    </>
  )
}
