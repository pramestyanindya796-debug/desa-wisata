
import { Link } from "react-router-dom";
import "./Kontak.css";

function Kontak() {
  return (
    <main className="kontak-page">

      {/* SECTION KONTAK */}
      <section id="kontak" className="kontak-section">
        <div className="kontak-container">

          <div className="kontak-heading">
            <span className="kontak-section-label">
              GET IN TOUCH
            </span>

            <h2>
              Mari Terhubung
              <span>Bersama Kami</span>
            </h2>

            <p>
              Temukan informasi dan hubungi kami melalui
              berbagai saluran komunikasi berikut untuk
              mendapatkan informasi lebih lanjut mengenai
              kawasan wisata Prambanan.
            </p>
          </div>

          <div className="kontak-content">

            {/* INFORMASI KONTAK */}
            <div className="kontak-info">

              {/* LOKASI */}
              <a
                href="https://www.google.com/maps/search/?api=1&query=Candi+Prambanan+Yogyakarta"
                target="_blank"
                rel="noopener noreferrer"
                className="kontak-item kontak-item-link"
              >
                <div className="kontak-icon">📍</div>
                <div>
                  <h3>Lokasi</h3>
                  <p>Candi Prambanan, Yogyakarta</p>
                  <span>Buka Google Maps ↗</span>
                </div>
              </a>

              {/* WHATSAPP */}
              <a
                href="https://wa.me/628112688000"
                target="_blank"
                rel="noopener noreferrer"
                className="kontak-item kontak-item-link"
              >
                <div className="kontak-icon">💬</div>
                <div>
                  <h3>Telepon / WhatsApp</h3>
                  <p>+62 811-2688-000</p>
                  <span>Hubungi melalui WhatsApp ↗</span>
                </div>
              </a>

              {/* EMAIL */}
              <a
                href="mailto:info@injourneydestination.id"
                className="kontak-item kontak-item-link"
              >
                <div className="kontak-icon">✉️</div>
                <div>
                  <h3>Email</h3>
                  <p>info@injourneydestination.id</p>
                  <span>Kirim email ↗</span>
                </div>
              </a>

              {/* INSTAGRAM */}
              <a
                href="https://www.instagram.com/prambananpark/"
                target="_blank"
                rel="noopener noreferrer"
                className="kontak-item kontak-item-link"
              >
                <div className="kontak-icon">📸</div>
                <div>
                  <h3>Instagram</h3>
                  <p>@prambananpark</p>
                  <span>Kunjungi Instagram ↗</span>
                </div>
              </a>

              {/* MEDIA SOSIAL */}
              <a
                href="https://linktr.ee/prambananpark"
                target="_blank"
                rel="noopener noreferrer"
                className="kontak-item kontak-item-link"
              >
                <div className="kontak-icon">🌐</div>
                <div>
                  <h3>Media Sosial Lainnya</h3>
                  <p>Prambanan Park Official</p>
                  <span>Lihat media sosial lainnya ↗</span>
                </div>
              </a>

            </div>

            {/* HIGHLIGHT */}
            <div className="kontak-highlight">
              <span>EXPLORE • EXPERIENCE • ENJOY</span>

              <h2>
                Temukan Cerita
                <span>di Setiap Perjalanan</span>
              </h2>

              <p>
                Nikmati keindahan sejarah, budaya, dan
                keramahan masyarakat Prambanan. Jadikan
                setiap kunjungan sebagai pengalaman
                wisata yang berkesan.
              </p>

              <Link to="/galeri" className="kontak-button">
                Lihat Galeri ↗
              </Link>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

export default Kontak;
