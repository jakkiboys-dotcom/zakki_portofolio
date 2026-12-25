export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p>© {new Date().getFullYear()} Zakki. Semua hak dilindungi.</p>
        <p>Dibuat dengan React &amp; Vite.</p>
        <a href="#top">Kembali ke atas ↑</a>
      </div>
    </footer>
  )
}