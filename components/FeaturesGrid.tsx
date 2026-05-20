export default function FeaturesGrid() {
  // Aap yahan jitni bhi features add karenge, grid auto set ho jayegi
  const features = [
   
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },
    { title: "AI Queries", icon: "🤖" },

    // ... aap yahan aur bhi items add kar sakte hain
  ];

  return (
    <section className="features-wrapper">
      <div className="features-container">
        <h2 className="main-title">Key Features That Make Caryaati The Smartest Choice</h2>
        
        <div className="grid-layout">
          {features.map((item, i) => (
            <div key={i} className="feature-card">
              <div className="icon">{item.icon}</div>
              <h3>{item.title}</h3>
              <ul className="sub-list">
                <li>Feature point 1</li>
                <li>Feature point 2</li>
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}