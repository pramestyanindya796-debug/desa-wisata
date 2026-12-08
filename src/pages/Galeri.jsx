
import { useState } from "react";
import "./Galeri.css";

function Galeri() {
  const [selectedPhoto, setSelectedPhoto] = useState(null);

  const photos = [
    { image: import.meta.env.BASE_URL + "images/prambanan1.jpg", title: "Keindahan Candi Prambanan" },
    { image: import.meta.env.BASE_URL + "images/prambanan2.jpg", title: "Kompleks Candi Prambanan" },
    { image: import.meta.env.BASE_URL + "images/prambanan3.jpg", title: "Arsitektur Candi Prambanan" },
    { image: import.meta.env.BASE_URL + "images/prambanan4.jpg", title: "Candi dari Sudut Berbeda" },
    { image: import.meta.env.BASE_URL + "images/prambanan5.jpg", title: "Pesona Candi Prambanan" },
    { image: import.meta.env.BASE_URL + "images/prambanan6.jpg", title: "Warisan Budaya Indonesia" },
  ];

  return (
    <main className="galeri-page">

      {/* PAGE HEADING */}
      <section className="galeri-page-heading">
        <div className="galeri-page-heading-content">
          <p className="galeri-label">GALERI WISATA</p>
          <h1>
            Pesona Candi
            <span>Prambanan</span>
          </h1>
          <p>
            Mengabadikan keindahan arsitektur dan pesona
            warisan budaya Candi Prambanan melalui
            berbagai sudut pandang.
          </p>
        </div>
      </section>

      {/* GALERI FOTO */}
      <section id="galeri" className="galeri-section">
        <div className="galeri-container">
          <div className="galeri-grid">
            {photos.map((photo, index) => (
              <div
                className="galeri-card"
                key={index}
                onClick={() => setSelectedPhoto(photo)}
                role="button"
                tabIndex={0}
                aria-label={`Perbesar foto ${photo.title}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedPhoto(photo);
                  }
                }}
              >
                <img src={photo.image} alt={photo.title} />

                <div className="galeri-overlay">
                  <h3>{photo.title}</h3>
                  <span>Perbesar Foto ↗</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* LIGHTBOX */}
        {selectedPhoto && (
          <div
            className="lightbox"
            onClick={() => setSelectedPhoto(null)}
          >
            <button
              className="lightbox-close"
              onClick={() => setSelectedPhoto(null)}
              aria-label="Tutup foto"
            >
              ×
            </button>

            <div
              className="lightbox-content"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedPhoto.image}
                alt={selectedPhoto.title}
              />
              <h3>{selectedPhoto.title}</h3>
            </div>
          </div>
        )}
      </section>

    </main>
  );
}

export default Galeri;
