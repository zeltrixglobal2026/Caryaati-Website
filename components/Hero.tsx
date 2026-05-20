export default function Hero() {
  return (
    <section className="hero-section">
      {/* Background shapes remove kar di hain kyunki ab direct image use ho rahi hy */}
      <div className="hero-container">
        
        {/* Main Heading with Exact Colors */}
        <h1 className="hero-heading">
          Your Car Rental Platform with the Leading <br />
          <span className="highlight-text">Car Rental System & Rent a Car App Dubai</span>
        </h1>

        {/* Stopwatch Icon */}
        <div className="timer-icon-wrapper">
          <span className="timer-icon">⏱️</span>
        </div>

        {/* Subheading */}
        <h2 className="hero-subheading">
          Get Your Car Hire Software Dashboard Ready in Just 30 Minutes
        </h2>

        {/* Features Badges Line */}
        <div className="hero-badges-container">
          <div className="badge-item">
            <span className="badge-check">✔</span> Fast & Secure Cloud Server
          </div>
          <div className="badge-item">
            <span className="badge-check">✔</span> Online & On-Site Training
          </div>
          <div className="badge-item">
            <span className="badge-check">✔</span> 24/7 Expert Support
          </div>
        </div>

        {/* Center Video Player Frame - Fixed configuration for local video */}
        <div className="video-frame-wrapper">
          <video 
            className="hero-main-video"
            controls
            autoPlay
            muted
            loop
            playsInline /* Mobile aur modern browsers par force-autoplay chalane ke liye zaroori hy */
          >
            <source src="/video2.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
}