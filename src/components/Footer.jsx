export default function Footer({ name, nim }) {
  return (
    <footer className="site-footer">
      <div className="footer-inner container">
        <p className="footer-identity">
          <span className="footer-name">{name}</span>
          <span className="footer-sep" aria-hidden="true">/</span>
          <span className="footer-meta">NIM {nim}</span>
        </p>
        <p className="footer-meta footer-course">Tugas 7 · Pengembangan Aplikasi Web</p>
        <a className="footer-top" href="#tentang">
          Kembali ke atas <span aria-hidden="true">↑</span>
        </a>
      </div>
    </footer>
  )
}
