export default function Challenges() {
  const points = [
    "Visibility Issues: Being a standout in the crowd is tough without a solid online presence.",
    "Brand Recognition: Building brand awareness proves to be a formidable task.",
    "Untapped Customer Base: Failing to maintain an email list and send promotions leaves sales on the table.",
    "Ignoring Negative Feedback: Not responding to negative reviews negatively impacts future business prospects.",
    "Mobile Missed Opportunities: With poor web design and mobile compatibility, businesses miss out on half their potential traffic.",
    "Outdated Advertising: Avoiding ad spending or using ancient advertising methods like Yellow Pages hinders growth."
  ];

  return (
    <section className="challenges-wrapper">
      <div className="challenges-container">
        {/* Content Side (Left) */}
        <div className="content-side">
          <h2 className="title">Unlock Your Car Rental Potential with Caryaati, a Leading Software and Car Rental Solution</h2>
          <p className="subtitle">At Caryaati, we know the challenges car rental businesses face. Our software car rental solution simplifies workflows, streamlines bookings, and scales operations.</p>
          
          <div className="points-list">
            {points.map((p, i) => (
              <div key={i} className="point-row">
                <span className="tick">✓</span>
                <p><strong>{p.split(":")}:</strong>{p.split(":")}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Image Side (Right) */}
        <div className="image-side">
          <div className="box-mockup">
            <img src="/04.png" alt="Caryaati ERP" />
            
          </div>
        </div>
      </div>
      <p className="footer-note">That's where Caryaati ERP III steps in. Our comprehensive car rental solution is designed to address these challenges and empower your car rental business to thrive.</p>
    </section>
  );
}