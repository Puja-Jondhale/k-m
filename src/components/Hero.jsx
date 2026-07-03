import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-content">

        {/* Left Content */}

        <div className="hero-left">

          <h1>
            Kidzee Preschool Admissions
            <br />
            Open for 2026-27
          </h1>

          <p className="hero-desc">
            Give your child the best start in life with
            Kidzee's world-class early childhood education
            and proven learning methodology.
          </p>

          <div className="steps-container">

            <div className="step-card">
              <span>01</span>
              <p>Fill Admission Enquiry Form</p>
            </div>

            <div className="step-card">
              <span>02</span>
              <p>Connect With Our Team</p>
            </div>

            <div className="step-card">
              <span>03</span>
              <p>Visit School Campus</p>
            </div>

            <div className="step-card">
              <span>04</span>
              <p>Become Part Of Kidzee Family</p>
            </div>

          </div>

        </div>

        {/* Center Video */}

        <div className="hero-image">

          <video
            className="hero-video"
            autoPlay
            muted
            loop
            playsInline
            controls
          >
            <source src="/hero-video.mp4" type="video/mp4" />
            Your browser does not support the video tag.
          </video>

        </div>

        {/* Right Form */}

        <div className="enquiry-form">

          <h2>Enquire Now</h2>

          <input type="text" placeholder="First Name*" />

          <input type="text" placeholder="Last Name*" />

          <input type="email" placeholder="Email*" />

          <div className="row">
            <input type="text" placeholder="Mobile*" />
            <input type="text" placeholder="Pin Code*" />
          </div>

          <div className="row">
            <input type="text" placeholder="Country*" />
            <input type="text" placeholder="State*" />
          </div>

          <div className="row">
            <input type="text" placeholder="City*" />
            <input type="text" placeholder="Location*" />
          </div>

          <button>Submit Enquiry</button>

        </div>

      </div>
    </section>
  );
};

export default Hero;