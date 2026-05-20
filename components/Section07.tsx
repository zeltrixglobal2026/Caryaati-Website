export default function Section07() {
  return (
    <section className="section-07">
      <h1 className="section-07-heading">
        Best Car Rental Software Powerful Car Rental ERP Solutions Tailored for the Car Rental Industry
      </h1>
      
      <p className="section-07-subHeading">
        We are a leading provider of advanced software and Car Rental ERP systems 
        designed to streamline operations, boost efficiency, and grow your car rental business.
      </p>

      <div className="section-07-videoWrapper">
        {/* Video yahan lagayein */}
        <video 
          controls 
          width="100%" 
          height="100%"
          poster="video-thumbnail.jpg" 
        >
          <source src="02.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}