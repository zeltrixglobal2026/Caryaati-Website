export default function PricingCard() {
  return (
    <section className="pricing-wrapper">
      <div className="pricing-container">
        {/* Left Side: Mockups */}
        <div className="pricing-mockups">
          <div className="best-deal-badge">24% OFF BEST DEAL</div>
          <img src="/02.png" alt="Devices" />
        </div>

        {/* Right Side: Pricing Content */}
        <div className="pricing-content">
          <h2 className="price-title">START TODAY</h2>
          <p className="normal-price">Normal Price: <del>$1500/Yearly</del></p>
          <p className="discount-text">24% DISCOUNT - Upto 50 Cars</p>
          <h1 className="final-price">ONLY $1,140</h1>
          
          <p className="trusted-text">Streamlined, Integrated apps Trusted by <strong>Thousands of Delighted Users.</strong></p>
          
          <button className="subscribe-btn">SUBSCRIBE NOW</button>
          
          <div className="payment-gateways">
            <p>Powered by Stripe</p>
            <div className="cards-icons">
               {/* Replace with your actual icon images */}
               <span>VISA</span> <span>MASTERCARD</span>
            </div>
          </div>

          <div className="compatibility">
            <span>Apple/MacOS</span>
            <span>Windows</span>
          </div>
        </div>
      </div>
    </section>
  );
}