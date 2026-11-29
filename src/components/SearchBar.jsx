export default function SearchBar({ query, onQueryChange, genre, onGenreChange, genres }) {
  return (
    <div className="search-bar">
      <label className="field">
        <span>Cari game</span>
        <input
          type="search"
          value={query}
          placeholder="Contoh: valorant, MOBA..."
          onChange={(event) => onQueryChange(event.target.value)}
        />
      </label>
      <label className="field">
        <span>Genre</span>
        <select value={genre} onChange={(event) => onGenreChange(event.target.value)}>
          <option value="Semua">Semua genre</option>
          {genres.map((item) => (
            <option key={item} value={item}>{item}</option>
          ))}
        </select>
      </label>
    </div>
  )
}
