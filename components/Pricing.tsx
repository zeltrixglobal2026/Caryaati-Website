export default function Pricing() {
  return (
    <section className="pricing-section">
      <div className="main-glass-card-outer">
        <div className="glass-card-inner-content">
          <div className="pricing-layout">
            
            {/* Left: Mockup Image */}
            <div className="pricing-mockup-wrapper">
              <div className="deal-badge">24% OFF</div>
              <img src="/02.png" alt="Caryaati ERP" className="devices-img" />
            </div>

            {/* Right: Text Content */}
            <div className="pricing-text-wrapper">
              <p className="erp-label">CARYAATI ERP III</p>
              <h2 className="price-heading">Normal Price: <span className="strike-through">$1500</span>/Yearly</h2>
              <p className="discount-tag">24% DISCOUNT - Upto 50 Cars</p>
              <h1 className="final-price-text">ONLY $1,140</h1>
              
              <p className="description-text">
                Streamlined, Integrated apps Trusted by <b>Thousands of Delighted Users.</b>
              </p>

              <button className="premium-subscribe-btn">
                <span className="cart-icon">🛒</span> SUBSCRIBE NOW
              </button>

              <div className="pricing-footer">
                <span className="stripe-label">Powered by Stripe</span>
                <div className="payment-icons">
                  <div className="card-box">VISA</div>
                  <div className="card-box">MASTERCARD</div>
                </div>
              </div>
              
              <div className="os-labels">
                <span className="os-tag">Available on macOS</span>
                <span className="os-tag">Available on Windows</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}