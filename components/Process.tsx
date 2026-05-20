export default function Process() {
  return (
    <section className="process-section">
      <div className="container">
        {/* Header */}
        <div className="header-wrapper">
          <div className="clock-icon">⏱️</div>
          <h2 className="main-title">
            Organize, Manage & Digitize Every Booking with Caryaati Car Rental Booking Software 
            <br /> in just under <span>60 Seconds</span>
          </h2>
          <p className="sub-text">
            Effortlessly attract and secure renters with our all-in-one car rental booking software. 
            Streamline discovery, engagement, and rental agreements all from one powerful dashboard.
          </p>
        </div>

        {/* Process Flow */}
        <div className="process-flow">
          {/* Step 1 */}
          <div className="process-card">
            <div className="icon-circle"><img src="https://caryaati.ai/webp/motivation_1083498.webp" alt="Power" /></div>
            <h3>Unleash the Power of<br/><b>ERP-III</b> in Under 20 Min!</h3>
            <p>From the moment you join, your personalized ERP-III Dashboard springs to life.</p>
            <div className="step-label">Step 1</div>
          </div>

          {/* Step 2 */}
          <div className="process-card">
            <div className="icon-circle"><img src="https://caryaati.ai/webp/setting_5152118.webp" alt="Tailoring" /></div>
            <h3>Tailoring to Your<br/>Company’s Vision</h3>
            <p>Our dedicated admin ensures that a one-time configuration aligns perfectly.</p>
            <div className="step-label">Step 2</div>
          </div>

          {/* Step 3 */}
          <div className="process-card">
            <div className="icon-circle"><img src="https://caryaati.ai/webp/rate_807250.webp" alt="Convert" /></div>
            <h3>Convert your Leads,<br/>Transform into Customers</h3>
            <p>Witness the magic of real-time updates on caryaati.com.</p>
            <div className="step-label">Step 3</div>
          </div>
        </div>
      </div>
    </section>
  );
}