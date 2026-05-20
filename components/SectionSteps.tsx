export default function SectionStep() {
  const modules = [
    { title: "RESERVE", img: "https://caryaati.ai/webp/WhatsApp%20Image%202023-10-31%20at%2010.42.31%20PM.webp", bgColor: "#fef3c7" },
    { title: "SCHEDULE", img: "https://caryaati.ai/webp/WhatsApp%20Image%202023-10-31%20at%2010.42.31%20PM.webp", bgColor: "#ede9fe" },
    { title: "FINALIZE", img: "https://caryaati.ai/webp/WhatsApp%20Image%202023-10-31%20at%2010.42.31%20PM.webp", bgColor: "#f3f4f6" }
  ];

  return (
    <section className="section-step-wrapper">
      {/* Top Header Part */}
      <div className="section-step-intro">
        <img src="/03.png" alt="ERP Box" className="erp-box-img" />
        <div className="erp-intro-text">
          <h1>ERP iii</h1>
          <p>The Ultimate Rent a Car Software designed exclusively for you.</p>
          <span className="highlight-tag">INTRODUCING CARYAATI</span>
        </div>
      </div>

      {/* Main Title */}
      <div className="section-step-header">
        <h2>BOOK</h2>
        <h3>EFFORTLESS BOOKING MODULE</h3>
      </div>

      {/* 3 Cards Section */}
      <div className="section-step-grid">
        {modules.map((mod, i) => (
          <div key={i} className="step-card" style={{ backgroundColor: mod.bgColor }}>
            <h4>{mod.title}</h4>
            <div className="card-image-box">
              <img src={mod.img} alt={mod.title} />
            </div>
          </div>
        ))}
      </div>

      {/* Video Section */}
      <div className="section-step-video">
        <h3>DEMO VIDEO - Watch Us Find Profitable Leads</h3>
        <div className="video-holder">
          <video controls>
            <source src="/03.mp4" type="video/mp4" />
          </video>
        </div>
      </div>
    </section>
  );
}