export default function Footer() {
  return (
    <footer className="footer-main">
      <div className="footer-container">
        <h2 className="footer-heading">LOCATION</h2>
        
        <div className="footer-grid">
          {/* Column 1 */}
          <div className="footer-card">
            <h3 className="country-title">UAE 🇦🇪</h3>
            <p>D-FXD-1001, Dubai Digital Park Building A5, Dubai Silicon Oasis, Dubai, UAE.</p>
            <p className="phone">+971 (54) 3363 900</p>
            <p className="phone">+971 (4) 2954 522</p>
          </div>

          {/* Column 2 */}
          <div className="footer-card">
            <h3 className="country-title">UK 🇬🇧</h3>
            <p>1 cranwell close, Shenley Brook end Milton Keynes MK5 7BU.</p>
            <p className="phone">+44 7791 733167</p>
          </div>

          {/* Column 3 */}
          <div className="footer-card">
            <h3 className="country-title">Canada 🇨🇦</h3>
            <p>George Street South 41, Brampton, ON L6Y 2E1, Canada.</p>
            <p className="phone">+1 (647) 309 3619</p>
            <p className="phone">+1 (437) 288-6255</p>
          </div>

          {/* Column 4 */}
          <div className="footer-card">
            <h3 className="country-title">Turkey 🇹🇷</h3>
            <p>Güzeloba, Bülent Ecevit Blv., 07230 Muratpasa, Antalya, Turkey.</p>
            <p className="phone">+90 536 037 6786</p>
          </div>
        </div>

        {/* Footer Bottom Links */}
        <div className="footer-bottom">
          <div className="bottom-links">
            <a href="#">PRIVACY POLICY</a>
            <a href="#">TERMS OF SERVICE</a>
            <a href="#">CONTACT US</a>
            <a href="#">MARKET PLACE</a>
          </div>
          <div className="copyright">
            © 2024 - Booking Engine Designed & Developed By Softseek Technology FZE
          </div>
        </div>
      </div>
    </footer>
  );
}