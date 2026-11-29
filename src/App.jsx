import { useEffect, useMemo, useState } from 'react'
import EmptyState from './components/EmptyState'
import Footer from './components/Footer'
import GameDetail from './components/GameDetail'
import GameForm from './components/GameForm'
import GameList from './components/GameList'
import Header from './components/Header'
import PlatformFilter from './components/PlatformFilter'
import SearchBar from './components/SearchBar'
import { genres, initialGames, platforms } from './data/games'

const studentName = 'Haidar Rafa Radinka'
const studentNim = '1247050010'
const storageKey = 'hirafa-katalog-game'

function loadGames() {
  try {
    const saved = localStorage.getItem(storageKey)
    if (!saved) return initialGames
    const parsed = JSON.parse(saved)
    return Array.isArray(parsed) ? parsed : initialGames
  } catch {
    return initialGames
  }
}

export default function App() {
  const [games, setGames] = useState(loadGames)
  const [query, setQuery] = useState('')
  const [platform, setPlatform] = useState('Semua')
  const [genre, setGenre] = useState('Semua')
  const [selectedId, setSelectedId] = useState(null)
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(games))
    } catch {
      return undefined
    }
  }, [games])

  const filteredGames = useMemo(() => {
    const keyword = query.trim().toLowerCase()
    return games.filter((game) => {
      const matchesQuery = !keyword
        || game.title.toLowerCase().includes(keyword)
        || game.description.toLowerCase().includes(keyword)
        || game.genre.toLowerCase().includes(keyword)
      const matchesPlatform = platform === 'Semua' || game.platform === platform
      const matchesGenre = genre === 'Semua' || game.genre === genre
      return matchesQuery && matchesPlatform && matchesGenre
    })
  }, [games, query, platform, genre])

  const counts = useMemo(() => ({
    total: games.length,
    PC: games.filter((game) => game.platform === 'PC').length,
    Mobile: games.filter((game) => game.platform === 'Mobile').length,
  }), [games])

  const selectedGame = games.find((game) => game.id === selectedId) ?? null
  const favoriteCount = games.filter((game) => game.favorite).length
  const hasFilter = query !== '' || platform !== 'Semua' || genre !== 'Semua'

  function addGame(newGame) {
    const game = {
      ...newGame,
      id: `game-${Date.now()}`,
      favorite: false,
    }
    setGames((current) => [game, ...current])
    setSelectedId(game.id)
    setShowForm(false)
  }

  function deleteGame(id) {
    setGames((current) => current.filter((game) => game.id !== id))
    setSelectedId((current) => (current === id ? null : current))
  }

  function toggleFavorite(id) {
    setGames((current) => current.map((game) => (
      game.id === id ? { ...game, favorite: !game.favorite } : game
    )))
  }

  function resetFilters() {
    setQuery('')
    setPlatform('Semua')
    setGenre('Semua')
  }

  function resetCatalog() {
    setGames(initialGames.map((game) => ({ ...game })))
    setSelectedId(null)
    setShowForm(false)
    setQuery('')
    setPlatform('Semua')
    setGenre('Semua')
  }

  function toggleForm() {
    setShowForm((current) => !current)
  }

  return (
    <>
      <Header
        name={studentName}
        nim={studentNim}
        total={games.length}
        favoriteCount={favoriteCount}
        onAddClick={toggleForm}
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
            value={platform}
            onChange={setPlatform}
            options={['Semua', ...platforms]}
            counts={counts}
          />
          <SearchBar
            query={query}
            onQueryChange={setQuery}
            genre={genre}
            onGenreChange={setGenre}
            genres={genres}
          />
          <div className="control-actions">
            <button type="button" className="primary-button" onClick={toggleForm}>
              {showForm ? 'Tutup Form' : '+ Tambah Game'}
            </button>
            <button type="button" className="secondary-button" onClick={resetFilters} disabled={!hasFilter}>
              Reset Filter
            </button>
            <button type="button" className="secondary-button" onClick={resetCatalog}>
              Reset Data Awal
            </button>
          </div>
        </section>

        {showForm && (
          <GameForm
            genres={genres}
            platforms={platforms}
            onSubmit={addGame}
            onCancel={() => setShowForm(false)}
          />
        )}

        {selectedGame && (
          <GameDetail
            game={selectedGame}
            onClose={() => setSelectedId(null)}
            onToggleFavorite={toggleFavorite}
          />
        )}

        {filteredGames.length === 0 ? (
          <EmptyState
            title="Tidak ada game yang cocok"
            message="Coba kata kunci lain, pilih platform atau genre berbeda, atau tambahkan game baru."
            onReset={resetFilters}
          />
        ) : (
          <>
            <GameList
              title="PC"
              games={filteredGames.filter((game) => game.platform === 'PC')}
              onDelete={deleteGame}
              onToggleFavorite={toggleFavorite}
              onSelect={setSelectedId}
              onReset={resetFilters}
            />
            <GameList
              title="Mobile"
              games={filteredGames.filter((game) => game.platform === 'Mobile')}
              onDelete={deleteGame}
              onToggleFavorite={toggleFavorite}
              onSelect={setSelectedId}
              onReset={resetFilters}
            />
          </>
        )}
      </main>

      <Footer name={studentName} nim={studentNim} />
    </>
  )
}
