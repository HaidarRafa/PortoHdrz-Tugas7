import { useState } from 'react'

const emptyForm = {
  title: '',
  platform: 'PC',
  genre: 'FPS',
  description: '',
  image: '',
}

export default function GameForm({ genres, platforms, onSubmit, onCancel }) {
  const [form, setForm] = useState(emptyForm)

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    onSubmit({
      ...form,
      title: form.title.trim(),
      description: form.description.trim(),
      image: form.image.trim(),
    })
    setForm(emptyForm)
  }

  return (
    <form className="game-form" onSubmit={handleSubmit} aria-labelledby="judul-form-game">
      <div className="form-heading">
        <div>
          <p className="eyebrow">Formulir baru</p>
          <h3 id="judul-form-game">Tambah game baru</h3>
        </div>
        <button type="button" className="text-button" onClick={onCancel}>Batal</button>
      </div>
      <div className="form-grid">
        <label className="field">
          <span>Judul game</span>
          <input
            name="title"
            type="text"
            value={form.title}
            placeholder="Nama game"
            maxLength={60}
            required
            onChange={handleChange}
          />
        </label>
        <label className="field">
          <span>Platform</span>
          <select name="platform" value={form.platform} onChange={handleChange}>
            {platforms.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Genre</span>
          <select name="genre" value={form.genre} onChange={handleChange}>
            {genres.map((item) => (
              <option key={item} value={item}>{item}</option>
            ))}
          </select>
        </label>
        <label className="field">
          <span>Path gambar (opsional)</span>
          <input
            name="image"
            type="text"
            value={form.image}
            placeholder="/games/nama-game.jpg"
            maxLength={120}
            onChange={handleChange}
          />
        </label>
        <label className="field field-full">
          <span>Deskripsi singkat</span>
          <textarea
            name="description"
            value={form.description}
            placeholder="Ceritakan singkat tentang game ini"
            rows={3}
            maxLength={200}
            required
            onChange={handleChange}
          />
        </label>
      </div>
      <button type="submit" className="primary-button">Simpan Game</button>
    </form>
  )
}
