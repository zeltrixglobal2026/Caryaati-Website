export default function ProFeatures() {
  const proFeatures = [
    { title: "Toll Tax and Fines", desc: "Caryaati.ai automatically tracks Salik tolls and fines, assigns charges to the right customer...", video: "/video2.mp4" },
    { title: "Contracts, Invoices and Vehicle Inspections", desc: "Caryaati.ai automates your contracts, invoices, and vehicle inspections with digital checklists...", video: "/video2.mp4" },
    { title: "Stay Updated with Overdue Invoices", desc: "We'll also remove all limitations for the amount of leads you can connect with...", video: "/video2.mp4" },
    { title: "Customer Dashboard", desc: "You already get access to the A.I. cold email creator. This additional feature will allow...", video: "/video2.mp4" },
    { title: "Maintenance of Vehicles", desc: "Instantly know where a potential client ranks in the 3 pack on Google and on Google Maps...", video: "/video2.mp4" },
    { title: "Extra K.M Charges", desc: "With this option you'll get to know if the leads you've found are actually spending money...", video: "/video2.mp4" },
    { title: "Day-to-Day Expense Transactions", desc: "Generate a report for any single lead you want in any campaign. It's as simple as selecting...", video: "/video2.mp4" },
    { title: "Value Added Tax (VAT)", desc: "With this feature, we'll unlock even more data you can include in your reports and also give...", video: "/video2.mp4" },
    { title: "Manage Your Staff", desc: "Allows you to add your own agency or business brand to every single report you create...", video: "/video2.mp4" }
  ];

  return (
    <section className="pro-features-wrapper">
      <h2 className="pro-title">+ PRO Features Included</h2>
      <div className="pro-grid">
        {proFeatures.map((item, i) => (
          <div key={i} className="pro-card">
            <video controls className="pro-video">
              <source src={item.video} type="video/mp4" />
            </video>
            <h3>{item.title}</h3>
            <p>{item.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}