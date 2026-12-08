
import { Link } from "react-router-dom";
import "./Budaya.css";

function Budaya() {
  return (
    <main className="culture-page">

      {/* INTRO */}
      <section className="culture-detail-intro">
        <p className="culture-label">DISCOVER THE HERITAGE</p>
        <h2>
          Mengenal Kekayaan
          <span>Budaya Prambanan</span>
        </h2>
        <p>
          Prambanan memiliki kekayaan budaya yang terbentuk
          melalui perjalanan sejarah dan kehidupan masyarakat.
          Tidak hanya dikenal karena peninggalan candinya,
          kawasan ini juga memiliki seni pertunjukan, nilai
          tradisi, dan kreativitas lokal yang menarik untuk
          dikenal lebih dekat.
        </p>
      </section>

      {/* 01 WARISAN SEJARAH */}
      <section className="culture-detail-section">
        <div className="culture-detail-image">
          <img
            src={import.meta.env.BASE_URL + "images/prambanan2.jpg"}
            alt="Candi Prambanan"
          />
        </div>

        <div className="culture-detail-text">
          <p className="culture-label">01 — HISTORY & HERITAGE</p>
          <h2>Warisan <span>Sejarah</span></h2>

          <p>
            Prambanan merupakan kawasan yang memiliki
            peninggalan sejarah penting dari masa Kerajaan
            Mataram Kuno. Salah satu peninggalan paling
            terkenal adalah Candi Prambanan, kompleks
            percandian Hindu yang dibangun pada abad ke-9.
          </p>

          <p>
            Candi Prambanan dikenal melalui bangunannya
            yang menjulang tinggi, susunan arsitektur yang
            megah, serta relief yang menghiasi dinding candi.
            Relief tersebut menggambarkan berbagai kisah,
            termasuk cerita Ramayana yang dikenal dalam
            tradisi Hindu.
          </p>

          <p>
            Kompleks Candi Prambanan juga menjadi bagian
            dari Warisan Dunia UNESCO sejak tahun 1991.
            Keberadaannya menunjukkan kemampuan arsitektur
            dan perkembangan kebudayaan masyarakat pada
            masa lampau.
          </p>

          <p>
            Warisan sejarah ini bukan hanya menjadi daya
            tarik wisata, tetapi juga sumber pembelajaran
            tentang perjalanan peradaban, seni bangunan,
            dan nilai budaya yang perlu dijaga.
          </p>
        </div>
      </section>

      {/* 02 SENI PERTUNJUKAN */}
      <section className="culture-detail-section reverse">
        <div className="culture-detail-image">
          <img
            src={import.meta.env.BASE_URL + "images/budaya-tari.jpg"}
            alt="Pertunjukan seni tari Ramayana"
          />
        </div>

        <div className="culture-detail-text">
          <p className="culture-label">02 — ART & PERFORMANCE</p>
          <h2>Seni <span>Pertunjukan</span></h2>

          <p>
            Seni pertunjukan merupakan salah satu bentuk
            ekspresi budaya yang memadukan gerak, musik,
            cerita, dan keindahan visual. Di kawasan
            Prambanan, salah satu pertunjukan yang dikenal
            luas adalah Sendratari Ramayana.
          </p>

          <p>
            Sendratari Ramayana mengangkat kisah Ramayana
            melalui perpaduan tari dan drama tanpa dialog
            lisan. Ceritanya menggambarkan perjalanan
            Rama, Sinta, dan berbagai tokoh lainnya.
          </p>

          <p>
            Pertunjukan ini menghadirkan keindahan gerakan
            tari, iringan musik tradisional, tata busana,
            serta tata panggung yang mendukung suasana
            cerita.
          </p>

          <p>
            Melalui seni pertunjukan, cerita dan nilai
            budaya dapat diperkenalkan kepada berbagai
            generasi. Seni juga menjadi salah satu cara
            untuk menjaga keberlanjutan warisan budaya
            sekaligus memperkaya pengalaman wisatawan.
          </p>
        </div>
      </section>

      {/* 03 TRADISI MASYARAKAT */}
      <section className="culture-detail-section">
        <div className="culture-detail-image">
          <img
            src={import.meta.env.BASE_URL + "images/budaya-tradisi.jpg"}
            alt="Suasana kawasan Prambanan"
          />
        </div>

        <div className="culture-detail-text">
          <p className="culture-label">03 — LOCAL TRADITIONS</p>
          <h2>Tradisi <span>Masyarakat</span></h2>

          <p>
            Kehidupan masyarakat di kawasan Prambanan
            tidak terlepas dari nilai dan kebudayaan Jawa.
            Nilai-nilai tersebut dapat dijumpai dalam
            kehidupan sehari-hari, hubungan sosial,
            kegiatan kemasyarakatan, serta berbagai
            kebiasaan yang diwariskan antargenerasi.
          </p>

          <p>
            Tradisi masyarakat menjadi bagian penting
            dalam membentuk identitas suatu kawasan.
            Di dalamnya terdapat nilai kebersamaan,
            gotong royong, penghormatan kepada sesama,
            dan kepedulian terhadap lingkungan sekitar.
          </p>

          <p>
            Kehidupan budaya juga dapat terlihat melalui
            kegiatan masyarakat, perayaan tertentu,
            serta berbagai aktivitas yang masih
            mempertahankan unsur budaya setempat.
          </p>

          <p>
            Mengenal tradisi masyarakat berarti memahami
            bahwa budaya tidak hanya berasal dari
            peninggalan masa lampau, tetapi juga tumbuh
            dan berkembang melalui kehidupan masyarakat
            hingga saat ini.
          </p>
        </div>
      </section>

      {/* 04 KREATIVITAS LOKAL */}
      <section className="culture-detail-section reverse">
        <div className="culture-detail-image">
          <img
            src={import.meta.env.BASE_URL + "images/budaya-kerajinan.jpg"}
            alt="Kerajinan dan kreativitas lokal"
          />
        </div>

        <div className="culture-detail-text">
          <p className="culture-label">04 — LOCAL CREATIVITY</p>
          <h2>Kreativitas <span>Lokal</span></h2>

          <p>
            Kreativitas lokal merupakan bentuk kemampuan
            masyarakat dalam menghasilkan karya dan
            mengembangkan potensi yang dimiliki daerahnya.
            Hal tersebut dapat diwujudkan melalui
            kerajinan, produk lokal, kuliner, hingga
            berbagai bentuk usaha kreatif.
          </p>

          <p>
            Berbagai karya lokal dapat menjadi bagian
            dari pengalaman wisata karena memberikan
            kesempatan kepada pengunjung untuk mengenal
            karakter dan potensi masyarakat setempat.
          </p>

          <p>
            Kreativitas juga dapat membuka peluang
            ekonomi bagi masyarakat. Melalui pengembangan
            produk dan usaha lokal, kegiatan pariwisata
            dapat memberikan manfaat yang lebih luas
            bagi lingkungan sekitarnya.
          </p>

          <p>
            Oleh karena itu, mendukung kreativitas lokal
            merupakan salah satu cara untuk menghargai
            karya masyarakat sekaligus menjaga
            keberagaman budaya Prambanan.
          </p>
        </div>
      </section>

      {/* CLOSING */}
      <section className="culture-closing">
        <p className="culture-label">PRESERVE THE HERITAGE</p>

        <h2>
          Culture is Our
          <span>Living Heritage</span>
        </h2>

        <p>
          Mari mengenal, menghargai, dan menjaga kekayaan
          budaya Prambanan sebagai warisan yang memiliki
          makna bagi generasi sekarang dan mendatang.
        </p>

        <Link to="/galeri" className="culture-button">
          Explore The Gallery ↗
        </Link>
      </section>

    </main>
  );
}

export default Budaya;
