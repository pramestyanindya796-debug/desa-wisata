
import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">

        <div className="footer-brand">
          <span className="footer-brand-label">
            DISCOVER THE BEAUTY OF
          </span>

          <h2>
            Desa Wisata
            <span>Prambanan</span>
          </h2>

          <p>
            Sebuah perjalanan untuk mengenal
            sejarah, budaya, dan keindahan
            kehidupan lokal Prambanan.
          </p>
        </div>

        <div className="footer-navigation">
          <span className="footer-nav-label">
            EXPLORE
          </span>

          <Link to="/">Beranda</Link>
          <Link to="/tentang">Tentang Kami</Link>
          <Link to="/budaya">Budaya</Link>
          <Link to="/galeri">Galeri</Link>
          <Link to="/kontak">Kontak</Link>
        </div>

        <div className="footer-connect">
          <span className="footer-nav-label">
            GET IN TOUCH
          </span>

          <p>
            Temukan cerita dan pengalaman
            menarik dari kawasan Prambanan.
          </p>

          <Link to="/kontak" className="footer-contact-link">
            Hubungi Kami ↗
          </Link>
        </div>

      </div>

      <div className="footer-bottom">
        <p>© 2026 Desa Wisata Prambanan</p>

        <span>
          EXPLORE · EXPERIENCE · PRESERVE
        </span>
      </div>
    </footer>
  );
}

export default Footer;
