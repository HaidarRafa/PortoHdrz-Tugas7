# Katalog Game PC dan Mobile

Aplikasi web katalog game PC dan Mobile berbasis React + Vite untuk Tugas 7 Pengembangan Aplikasi Web.

## Penjelasan Implementasi React

### Komponen

Aplikasi dipecah menjadi 10 komponen fungsi, antara lain Header, PlatformFilter, SearchBar, GameForm, GameCard, GameList, GameDetail, EmptyState, Footer, dan ReactInfo. Contoh: GameList merender banyak GameCard sehingga tampilan katalog dapat dipakai ulang.

### Props

App mengirim data dan handler ke komponen anak melalui props, misalnya `game`, `onDelete`, `onToggleFavorite`, dan `onSelect` ke GameCard. Contoh: GameCard hanya menampilkan data dan memanggil handler yang diterima dari App.

### State

`useState` menyimpan `games`, `query`, `platform`, `genre`, `selectedId`, dan `showForm` di App, serta form di GameForm. Contoh: mengubah `query` langsung memfilter katalog tanpa reload halaman.

### Event Handling

Event submit formulir, input pencarian, dan klik tombol dihubungkan ke `addGame`, `deleteGame`, `toggleFavorite`, dan `toggleForm`. Contoh: tombol Hapus memanggil `deleteGame(id)`, lalu state `games` diperbarui.

## Bukti Tampilan Aplikasi

![Header dan hero katalog](docs/screenshots/image.png)
![Daftar game PC](docs/screenshots/image-1.png)
![Daftar game Mobile](docs/screenshots/image-2.png)
![Penjelasan implementasi React](docs/screenshots/image-3.png)
