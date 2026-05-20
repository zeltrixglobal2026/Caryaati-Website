export default function SectionLeads() {
  const points = [
    "Effortless Lead Management: Caryaati ERP III offers an integrated leads management system that works harmoniously with the caryaati.com portal and your Rent a Car website.",
    "Convert Leads to Bookings: Easily transform leads into confirmed bookings, streamlining the process and minimizing the chance of leads going cold.",
    "Comprehensive Customer Data: Gather crucial customer information, including email addresses, mobile numbers, and details about the cars they're interested in.",
    "High Conversion Rate: Caryaati ERP III's commitment to accuracy results in an impressive 90% success rate for converting leads into bookings.",
    "Configurable Sales Agent Commissions: Enjoy the flexibility of configuring sales agent commissions and aligning their incentives to maximize lead conversion rates.",
    "Assign Sales Agents: Optimize your sales process by assigning dedicated sales agents to cater to specific leads, ensuring personalized customer interactions."
  ];

  return (
    <section className="leads-wrapper">
      <h2 className="leads-main-title">
        Caryaati Smart Leads & Car Rental Management Software Feature You’re Going to <span className="highlight">Love for Your Business!</span>
      </h2>

      <div className="leads-content">
        <div className="leads-image-side">
          <img src="/07.png" alt="Team" />
        </div>

        <div className="leads-text-side">
          <p className="leads-intro">Caryaati ERP III streamlines lead management and conversion, making it easier to boost sales and deliver exceptional customer service.</p>
          
          <ul className="leads-list">
            {points.map((point, i) => (
              <li key={i}>
                <span className="check-icon">✔</span> {point}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}