export default function Features() {
  const features = [
    { title: "Streamlined Operations:", desc: "Effortlessly manage your car rental operations with a single, robust platform." },
    { title: "Enhanced Efficiency:", desc: "Optimize your workflow and boost productivity for your car rental business." },
    { title: "Customer Satisfaction:", desc: "Deliver a seamless and exceptional rental experience for your customers." },
    { title: "Fleet Management:", desc: "Take control of your car fleet, ensuring they are in top-notch condition." },
    { title: "Data Insights:", desc: "Harness valuable data to make informed decisions for your car rental business." },
    { title: "Booking Convenience:", desc: "Offer customers a user-friendly booking experience, making reservations a breeze." },
    { title: "Financial Management:", desc: "Simplify your finances and ensure a healthy bottom line." },
    { title: "Maintenance Tracking:", desc: "Keep your vehicles in optimal condition with easy maintenance tracking." },
    { title: "Customer Engagement:", desc: "Engage with your customers and build lasting relationships." },
    { title: "Growth Opportunities:", desc: "Unlock growth potential and expand your car rental business to new horizons." },
  ];

  return (
    <section className="features-section">
      {/* Heading */}
      <div className="section-header">
        <h3 className="brand-label">Caryaati ERP III</h3>
        <h1 className="main-title">The Ultimate Car Rental Software Solution & All-in-One Car Rental ERP</h1>
        <p className="description">
          <b>Caryaati ERP III</b> is the answer to all the challenges faced by car rental businesses, providing a comprehensive solution for every car rental agency and entrepreneur. <b>Caryaati ERP III</b> is your all-in-one solution for car rental success. With <b>Caryaati ERP III</b>, you can address the following:
        </p>
      </div>

      {/* Grid: Box Left, Features Right */}
      <div className="features-grid">
        <div className="box-mockup">
          <img src="03.png" alt="Caryaati" />
          
        </div>

        <div className="features-list">
          {features.map((item, index) => (
            <div key={index} className="feature-item">
              <div className="icon-holder">📂</div>
              <div className="text-holder">
                <h4>{item.title}</h4>
                <p>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}