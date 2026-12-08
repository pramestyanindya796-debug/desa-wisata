
import { useState } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  const [selectedCulture, setSelectedCulture] = useState(null);

  const cultureItems = [
    {
      number: "01",
      category: "HISTORY & HERITAGE",
      title: "Warisan Sejarah",
      image: import.meta.env.BASE_URL + "images/prambanan2.jpg",
      description:
        "Prambanan menyimpan peninggalan sejarah yang menjadi bukti perkembangan peradaban masa lampau. Salah satu yang paling dikenal adalah kompleks Candi Prambanan dengan arsitektur megah dan relief yang memiliki nilai sejarah serta budaya.",
    },
    {
      number: "02",
      category: "ART & PERFORMANCE",
      title: "Seni Pertunjukan",
      image: import.meta.env.BASE_URL + "images/budaya-tari.jpg",
      description:
        "Seni pertunjukan menjadi salah satu cara untuk mengenalkan dan menjaga warisan budaya. Salah satu pertunjukan yang terkenal di kawasan Prambanan adalah Sendratari Ramayana, yang memadukan seni tari, musik, dan kisah Ramayana.",
    },
    {
      number: "03",
      category: "LOCAL TRADITIONS",
      title: "Tradisi Masyarakat",
      image: import.meta.env.BASE_URL + "images/budaya-tradisi.jpg",
      description:
        "Kehidupan masyarakat di kawasan Prambanan memiliki hubungan erat dengan nilai-nilai budaya Jawa. Kebiasaan, kegiatan sosial, dan tradisi lokal menjadi bagian dari identitas masyarakat yang menarik untuk dikenal.",
    },
    {
      number: "04",
      category: "LOCAL CREATIVITY",
      title: "Kreativitas Lokal",
      image: import.meta.env.BASE_URL + "images/budaya-kerajinan.jpg",
      description:
        "Kreativitas lokal terlihat melalui kerajinan, produk, dan karya yang dikembangkan masyarakat. Potensi tersebut dapat menjadi bagian dari pengalaman wisata sekaligus mendukung perkembangan ekonomi lokal.",
    },
  ];

  return (
    <>
      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="hero-label">
            CULTURE • NATURE • EXPERIENCE
          </p>

          <h1>
            Menemukan Pesona
            <br />
            <span>Desa Wisata Prambanan</span>
          </h1>

          <p className="hero-description">
            Jelajahi keindahan alam, warisan budaya,
            dan keramahan masyarakat dalam satu
            perjalanan yang penuh makna.
          </p>

          <div className="hero-buttons">
            <Link to="/galeri" className="btn-primary">
              Jelajahi Wisata ↗
            </Link>

            <Link to="/tentang" className="btn-outline">
              Tentang Kami
            </Link>
          </div>
        </div>

        <div className="hero-bottom">
          <span>YOGYAKARTA, INDONESIA</span>
        </div>
      </section>

      {/* DISCOVER PRAMBANAN */}
      <section className="discover-section">
        <div className="discover-container">

          <div className="discover-image">
            <img
              src={import.meta.env.BASE_URL + "images/prambanan-discover.jpg"}
              alt="Kompleks Candi Prambanan"
            />

            <div className="discover-image-label">
              <span>DISCOVER</span>
              <h3>Pesona Prambanan</h3>
            </div>
          </div>

          <div className="discover-content">
            <p className="section-label">
              DISCOVER PRAMBANAN
            </p>

            <h2>
              Lebih Dekat dengan
              <span> Keindahan Prambanan</span>
            </h2>

            <p>
              Prambanan menyimpan kekayaan sejarah,
              budaya, dan keindahan yang menjadi bagian
              dari pesona Yogyakarta.
            </p>

            <p>
              Melalui website Desa Wisata Prambanan,
              kamu dapat mengenal lebih dekat potensi
              wisata, kehidupan masyarakat, serta
              kekayaan lokal yang menarik untuk dijelajahi.
            </p>

            <Link to="/tentang" className="section-button">
              Kenali Kami ↗
            </Link>
          </div>

        </div>
      </section>

      {/* EXPLORE OUR CULTURE */}
      <section className="culture-section">
        <div className="culture-container">

          <div className="section-heading">
            <p className="section-label">
              EXPLORE OUR CULTURE
            </p>

            <h2>
              Mengenal Kekayaan
              <span> Budaya Prambanan</span>
            </h2>

            <p>
              Temukan cerita sejarah, seni, tradisi,
              dan kehidupan lokal yang menjadi bagian
              dari identitas kawasan Prambanan.
            </p>
          </div>

          {/* CULTURE CARDS */}
          <div className="culture-grid">
            {cultureItems.map((item) => (
              <button
                type="button"
                className="culture-card"
                key={item.number}
                onClick={() => setSelectedCulture(item)}
              >
                <div className="culture-card-image">
                  <img src={item.image} alt={item.title} />

                  <span className="culture-number">
                    {item.number}
                  </span>

                  <span className="culture-card-overlay">
                    Discover More ↗
                  </span>
                </div>

                <div className="culture-card-content">
                  <span>{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </button>
            ))}
          </div>

          <div className="culture-button">
            <Link to="/budaya" className="section-button">
              Jelajahi Semua Budaya ↗
            </Link>
          </div>

        </div>

        {/* CULTURE POP-UP */}
        {selectedCulture && (
          <div
            className="culture-modal-backdrop"
            onClick={() => setSelectedCulture(null)}
          >
            <div
              className="culture-modal"
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="culture-modal-close"
                onClick={() => setSelectedCulture(null)}
                aria-label="Tutup pop-up"
              >
                ×
              </button>

              <div className="culture-modal-image">
                <img
                  src={selectedCulture.image}
                  alt={selectedCulture.title}
                />
              </div>

              <div className="culture-modal-content">
                <span>{selectedCulture.category}</span>

                <h2>{selectedCulture.title}</h2>

                <p>{selectedCulture.description}</p>

                <Link
                  to="/budaya"
                  className="culture-modal-button"
                  onClick={() => setSelectedCulture(null)}
                >
                  Baca Selengkapnya ↗
                </Link>
              </div>
            </div>
          </div>
        )}

      </section>

      {/* GALLERY PREVIEW */}
      <section className="gallery-preview-section">
        <div className="gallery-preview-container">

          <div className="section-heading">
            <p className="section-label">
              GALLERY OF MEMORIES
            </p>

            <h2>
              Pesona dalam
              <span> Setiap Sudut</span>
            </h2>

            <p>
              Abadikan keindahan arsitektur dan
              suasana Candi Prambanan melalui
              berbagai sudut pandang.
            </p>
          </div>

          <div className="gallery-preview-grid">

            <div className="gallery-preview-item gallery-large">
              <img
                src={import.meta.env.BASE_URL + "images/prambanan1.jpg"}
                alt="Keindahan Candi Prambanan"
              />
            </div>

            <div className="gallery-preview-item">
              <img
                src={import.meta.env.BASE_URL + "images/prambanan2.jpg"}
                alt="Kompleks Candi Prambanan"
              />
            </div>

            <div className="gallery-preview-item">
              <img
                src={import.meta.env.BASE_URL + "images/prambanan3.jpg"}
                alt="Arsitektur Candi Prambanan"
              />
            </div>

          </div>

          <div className="gallery-preview-button">
            <Link to="/galeri" className="section-button">
              Lihat Semua Galeri ↗
            </Link>
          </div>

        </div>
      </section>

      {/* PLAN YOUR VISIT */}
      <section className="visit-section">
        <div className="visit-content">
          <p className="section-label">
            PLAN YOUR VISIT
          </p>

          <h2>
            Mari Jelajahi
            <span> Prambanan Bersama</span>
          </h2>

          <p>
            Temukan informasi lebih lanjut mengenai
            Desa Wisata Prambanan dan rencanakan
            perjalanan penuh pengalaman berkesan.
          </p>

          <Link to="/kontak" className="visit-button">
            Hubungi Kami ↗
          </Link>
        </div>
      </section>
    </>
  );
}

export default Home;
