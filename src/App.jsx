import Card from "./components/Card.jsx";
import ConditionalDemo from "./components/ConditionalDemo.jsx";
import CounterDemo from "./components/CounterDemo.jsx";
import EventDemo from "./components/EventDemo.jsx";
import Greeting from "./components/Greeting.jsx";
import StudentCard from "./components/StudentCard.jsx";
import StudentList from "./components/StudentList.jsx";
import TemperatureConverter from "./components/TemperatureConverter.jsx";
import UserStateDemo from "./components/UserStateDemo.jsx";
import ButtonDemo from "./components/ButtonDemo.jsx";

const topics = [
  { id: "components", number: "01", label: "Komponen & Props" },
  { id: "state", number: "02", label: "State & Event" },
  { id: "rendering", number: "03", label: "Rendering" },
  { id: "lifting", number: "04", label: "Lifting State" },
];

function SectionHeading({ number, title, description }) {
  return (
    <div className="section-heading">
      <span className="section-number">{number}</span>
      <div>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="#" aria-label="React Studio, ke atas">
          <span className="brand-mark" aria-hidden="true">
            R
          </span>
          <span>react<span className="brand-light">studio</span></span>
        </a>
        <span className="topbar-tag">
          <span className="status-dot" />
          MODUL 11 · REACT DASAR
        </span>
      </header>

      <main>
        <section className="hero">
          <div className="hero-copy">
            <p className="hero-kicker">BELAJAR DENGAN MEMBUAT</p>
            <h1>
              React dasar,
              <br />
              <span>langsung terasa.</span>
            </h1>
            <p className="hero-description">
              Eksplorasi komponen, props, state, dan pola penting React lewat
              contoh kecil yang bisa kamu coba sendiri.
            </p>
            <a className="hero-link" href="#components">
              Mulai eksplorasi <span aria-hidden="true">↓</span>
            </a>
          </div>
          <div className="hero-art" aria-hidden="true">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="react-atom">
              <span />
            </div>
            <span className="float-chip chip-js">JSX</span>
            <span className="float-chip chip-state">useState()</span>
            <span className="float-spark spark-one">✦</span>
            <span className="float-spark spark-two">✳</span>
          </div>
        </section>

        <nav className="topic-nav" aria-label="Navigasi materi">
          {topics.map((topic) => (
            <a key={topic.id} href={`#${topic.id}`}>
              <span>{topic.number}</span>
              {topic.label}
              <span className="nav-arrow" aria-hidden="true">↗</span>
            </a>
          ))}
        </nav>

        <section className="lesson-section" id="components">
          <SectionHeading
            number="01"
            title="Functional Components & Props"
            description="Pecah UI menjadi komponen kecil dan kirim data dari parent ke child."
          />
          <div className="demo-grid three-columns">
            <Card title="Functional Component" tag="KOMPONEN">
              <Greeting nama="Selamat datang, mahasiswa!" />
              <p className="supporting-copy">
                Greeting adalah fungsi yang menerima props dan mengembalikan JSX.
              </p>
            </Card>

            <Card title="Props & Destructuring" tag="DATA SATU ARAH">
              <div className="student-stack">
                <StudentCard
                  nama="Andi Pratama"
                  nim="2024001"
                  jurusan="Sistem Informasi"
                />
                <StudentCard
                  nama="Budi Santoso"
                  nim="2024002"
                  jurusan="Teknik Informatika"
                />
              </div>
            </Card>

            <Card title="Default & Children Props" tag="FLEKSIBEL">
              <ButtonDemo />
              <div className="children-example">
                <div className="children-mark" aria-hidden="true">{"</>"}</div>
                <p>
                  Komponen <code>Card</code> ini menerima konten melalui{" "}
                  <code>children</code>.
                </p>
              </div>
            </Card>
          </div>
        </section>

        <section className="lesson-section" id="state">
          <SectionHeading
            number="02"
            title="State & Event Handling"
            description="Ubah data lewat setter dan responsif terhadap interaksi pengguna."
          />
          <div className="demo-grid two-columns">
            <Card title="Counter dengan useState" tag="STATE UPDATE">
              <CounterDemo />
            </Card>
            <Card title="State dengan Berbagai Tipe" tag="OBJECT · ARRAY">
              <UserStateDemo />
            </Card>
            <Card title="Event Handling" tag="ONCHANGE · ONSUBMIT">
              <EventDemo />
            </Card>
            <Card title="Conditional Rendering" tag="TERNARY · &&">
              <ConditionalDemo />
            </Card>
          </div>
        </section>

        <section className="lesson-section" id="rendering">
          <SectionHeading
            number="03"
            title="List Rendering"
            description="Render data dengan map() dan gunakan key yang unik untuk setiap item."
          />
          <Card title="Daftar Mahasiswa" tag="MAP + KEY">
            <StudentList />
          </Card>
        </section>

        <section className="lesson-section" id="lifting">
          <SectionHeading
            number="04"
            title="Lifting State Up"
            description="Satu state di parent menyinkronkan input dan hasil di dua child."
          />
          <Card title="Konverter Suhu" tag="STATE BERSAMA">
            <TemperatureConverter />
          </Card>
        </section>
      </main>

      <footer className="page-footer">
        <span className="footer-mark" aria-hidden="true">R</span>
        <span>Belajar React, satu komponen pada satu waktu.</span>
        <a href="#top" onClick={(event) => {
          event.preventDefault();
          window.scrollTo({ top: 0, behavior: "smooth" });
        }}>
          Kembali ke atas ↑
        </a>
      </footer>
    </div>
  );
}

export default App;
