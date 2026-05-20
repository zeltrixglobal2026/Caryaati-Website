export default function CaryaatiOffer() {
  return (
    <section className="caryaati-section">
      <div className="container">
        
        {/* Top Card */}
        <div className="top-card">
          <div className="overlay" />
          <div className="content">
            <h1>"Pioneering AI-Driven Transformation in the Rent-a-Car Industry with Caryaati ERP III"</h1>
            <p>Caryaati ERP III is not just software; it's a revolution. Our AI-driven solution is set to change how you do business, setting new standards for efficiency, customer service, and profitability.</p>
          </div>
        </div>

        {/* Bottom Card */}
        <div className="bottom-card">
          <div className="mockup-placeholder">
            [Device Mockup Image]
          </div>
          
          <div className="pricing-side">
            <span className="badge">24% OFF BEST DEAL</span>
            <p className="old-price">Normal Price: $1500/Yearly</p>
            <h2 className="new-price">ONLY $1,140</h2>
            <button className="subscribe-btn">SUBSCRIBE NOW</button>
            <p className="powered-by">Powered by Stripe</p>
          </div>
        </div>

      </div>
    </section>
  );
}