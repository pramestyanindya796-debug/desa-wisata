
import { Link } from "react-router-dom";
import "./About.css";

function About() {
  return (
    <main className="about-page">

      {/* PAGE HEADING */}
      <section className="about-page-heading">
        <div className="about-page-heading-content">
          <p className="about-label">ABOUT PRAMBANAN</p>
          <h1>
            Mengenal Lebih Dekat
            <span>Kawasan Prambanan</span>
          </h1>
          <p>
            Menelusuri jejak sejarah, memahami kekayaan alam,
            dan mengenal perjalanan sebuah kawasan yang
            menyimpan warisan peradaban Nusantara.
          </p>
        </div>
      </section>

      {/* 01 - MENGENAL PRAMBANAN */}
      <section className="about-section about-intro">
        <div className="about-container">

          <div className="about-image">
            <img
              src={import.meta.env.BASE_URL + "images/prambanan-discover.jpg"}
              alt="Panorama kawasan Candi Prambanan"
            />
            <span className="image-caption">
              THE BEAUTY OF PRAMBANAN
            </span>
          </div>

          <div className="about-content">
            <p className="about-section-label">
              01 — INTRODUCTION
            </p>

            <h2>
              Mengenal Kawasan
              <span> Prambanan</span>
            </h2>

            <p>
              Prambanan merupakan kawasan yang dikenal
              luas karena kekayaan sejarah, peninggalan
              arkeologi, dan nilai budaya yang dimilikinya.
              Berada di perbatasan Daerah Istimewa
              Yogyakarta dan Jawa Tengah, kawasan ini
              menjadi salah satu bagian penting dari
              perjalanan sejarah dan perkembangan
              peradaban di Pulau Jawa.
            </p>

            <p>
              Nama Prambanan sering kali identik dengan
              kemegahan Candi Prambanan, sebuah kompleks
              percandian Hindu yang menjadi salah satu
              warisan sejarah paling berharga di Indonesia.
              Namun, daya tarik kawasan ini tidak hanya
              berhenti pada satu bangunan bersejarah.
              Di sekitarnya terdapat berbagai peninggalan
              masa lampau yang memperlihatkan kekayaan
              arsitektur, kehidupan, dan perkembangan
              kebudayaan pada zamannya.
            </p>

            <p>
              Keberadaan situs-situs bersejarah,
              lingkungan alam, serta kehidupan masyarakat
              menjadikan Prambanan memiliki karakter
              kawasan yang khas. Perpaduan antara warisan
              masa lalu dan kehidupan masa kini membentuk
              identitas Prambanan sebagai kawasan yang
              menarik untuk dikenal, dipelajari, dan
              dijelajahi.
            </p>

            <p>
              Melalui halaman ini, pengunjung diajak
              mengenal Prambanan lebih dekat, mulai dari
              sejarah pembentukannya hingga perkembangannya
              sebagai kawasan yang memiliki nilai penting
              bagi sejarah dan pariwisata Indonesia.
            </p>
          </div>

        </div>
      </section>

      {/* 02 - SEJARAH PRAMBANAN */}
      <section className="about-section about-history">
        <div className="about-container reverse-layout">

          <div className="about-content">
            <p className="about-section-label">
              02 — HISTORY & HERITAGE
            </p>

            <h2>
              Sejarah dan Perjalanan
              <span> Prambanan</span>
            </h2>

            <p>
              Prambanan memiliki hubungan erat dengan
              perkembangan Kerajaan Mataram Kuno yang
              berkembang di Jawa pada abad ke-8 hingga
              abad ke-10. Pada masa tersebut, kawasan
              ini menjadi salah satu wilayah penting
              yang meninggalkan banyak bukti sejarah
              berupa bangunan candi dan peninggalan
              arkeologi lainnya.
            </p>

            <p>
              Salah satu peninggalan paling terkenal
              adalah Candi Prambanan, yang pembangunannya
              dimulai sekitar tahun 850 Masehi pada masa
              pemerintahan Rakai Pikatan. Kompleks candi
              ini dibangun untuk memuliakan Trimurti,
              yaitu tiga dewa utama dalam agama Hindu:
              Brahma, Wisnu, dan Siwa.
            </p>

            <p>
              Keistimewaan Candi Prambanan terlihat dari
              arsitekturnya yang menjulang tinggi,
              susunan bangunan yang megah, serta relief
              yang menghiasi dinding candi. Salah satu
              relief yang terkenal menggambarkan kisah
              Ramayana, sebuah epos yang memiliki
              pengaruh besar dalam perkembangan seni
              dan kebudayaan di Indonesia.
            </p>

            <p>
              Seiring perjalanan waktu, pusat kekuasaan
              Kerajaan Mataram Kuno berpindah ke Jawa
              Timur. Kawasan percandian kemudian
              mengalami masa penelantaran dan sebagian
              bangunannya runtuh. Meskipun demikian,
              keberadaan peninggalan tersebut tetap
              menjadi bagian dari ingatan dan sejarah
              masyarakat sekitar.
            </p>

            <p>
              Kini, peninggalan sejarah Prambanan
              menjadi sumber pengetahuan sekaligus
              pengingat akan kemajuan peradaban masa
              lampau. Pada tahun 1991, kompleks
              percandian Prambanan ditetapkan sebagai
              Warisan Dunia UNESCO, sehingga nilai
              sejarah dan budayanya semakin dikenal
              di tingkat internasional.
            </p>
          </div>

          <div className="about-image history-image">
            <img
              src={import.meta.env.BASE_URL + "images/prambanan2.jpg"}
              alt="Arsitektur dan relief Candi Prambanan"
            />
            <span className="image-caption">
              A LEGACY OF ANCIENT JAVA
            </span>
          </div>

        </div>
      </section>

      {/* 03 - GEOGRAFIS */}
      <section className="about-section about-geography">
        <div className="about-container">

          <div className="about-image">
            <img
              src={import.meta.env.BASE_URL + "images/prambanan3.jpg"}
              alt="Pemandangan kawasan Prambanan"
            />
            <span className="image-caption">
              THE LANDSCAPE OF PRAMBANAN
            </span>
          </div>

          <div className="about-content">
            <p className="about-section-label">
              03 — GEOGRAPHICAL LOCATION
            </p>

            <h2>
              Letak dan Keadaan
              <span> Geografis</span>
            </h2>

            <p>
              Kawasan Prambanan berada di wilayah
              perbatasan antara Daerah Istimewa Yogyakarta
              dan Provinsi Jawa Tengah. Secara administratif,
              nama Kecamatan Prambanan terdapat di
              Kabupaten Sleman, Daerah Istimewa Yogyakarta,
              maupun Kabupaten Klaten, Jawa Tengah.
              Karena itu, pembahasan mengenai kawasan
              Prambanan mencakup wilayah yang lebih luas
              daripada satu batas administrasi saja.
            </p>

            <p>
              Candi Prambanan sendiri berada di Desa
              Bokoharjo, Kecamatan Prambanan, Kabupaten
              Sleman. Sementara itu, pintu masuk kompleks
              wisata candi berada di wilayah Desa Tlogo,
              Kecamatan Prambanan, Kabupaten Klaten.
              Letak ini memperlihatkan hubungan geografis
              yang erat antara kedua wilayah tersebut.
            </p>

            <p>
              Dari sisi bentang alam, kawasan Prambanan
              memiliki karakter geografis yang beragam.
              Terdapat dataran rendah, kawasan persawahan,
              aliran sungai, serta perbukitan yang menjadi
              bagian dari lanskap wilayah sekitarnya.
              Di bagian utara, Gunung Merapi menjadi
              salah satu unsur penting dalam bentang
              alam kawasan ini.
            </p>

            <p>
              Salah satu sungai yang memiliki peranan
              penting dalam lanskap Prambanan adalah
              Sungai Opak. Keberadaan sungai dan lahan
              pertanian turut membentuk karakter
              lingkungan kawasan, berdampingan dengan
              permukiman serta berbagai peninggalan
              sejarah yang tersebar di sekitarnya.
            </p>

            <p>
              Perpaduan kondisi geografis tersebut
              menjadikan Prambanan memiliki lanskap
              yang khas, yaitu pertemuan antara alam,
              kehidupan masyarakat, dan warisan
              peradaban masa lampau.
            </p>
          </div>

        </div>
      </section>

      {/* 06 - PRAMBANAN MASA KINI */}
      <section className="about-today">
        <div className="about-today-overlay">
          <div className="about-today-content">

            <p className="about-section-label">
              06 — PRAMBANAN TODAY
            </p>

            <h2>
              Prambanan Masa Kini:
              <span> Warisan yang Terus Hidup</span>
            </h2>

            <p>
              Saat ini, Prambanan dikenal sebagai salah
              satu kawasan wisata sejarah dan budaya
              yang memiliki daya tarik penting di
              Indonesia. Keberadaan Candi Prambanan
              sebagai Warisan Dunia UNESCO menjadikan
              kawasan ini tidak hanya dikunjungi
              wisatawan nusantara, tetapi juga
              menarik perhatian pengunjung dari
              berbagai negara.
            </p>

            <p>
              Perkembangan Prambanan sebagai kawasan
              wisata turut membuka peluang bagi
              pertumbuhan kegiatan ekonomi, jasa,
              perdagangan, dan berbagai aktivitas
              masyarakat di sekitarnya. Kawasan ini
              terus berkembang dengan tetap memiliki
              hubungan yang erat dengan peninggalan
              sejarah dan lingkungan budayanya.
            </p>

            <p>
              Di tengah perkembangan tersebut,
              pelestarian warisan sejarah menjadi
              hal yang sangat penting. Peninggalan
              masa lampau bukan hanya menjadi daya
              tarik wisata, tetapi juga sumber
              pengetahuan dan identitas yang perlu
              dijaga untuk generasi mendatang.
            </p>

            <p>
              Prambanan mengajarkan bahwa kemajuan
              sebuah kawasan tidak harus membuatnya
              kehilangan jati diri. Sejarah, alam,
              dan kehidupan masyarakat merupakan
              bagian yang saling melengkapi dalam
              membangun masa depan kawasan ini.
            </p>

            <div className="about-today-button">
              <Link to="/budaya" className="about-button">
                Jelajahi Kekayaan Budaya ↗
              </Link>
            </div>

          </div>
        </div>
      </section>

    </main>
  );
}

export default About;
