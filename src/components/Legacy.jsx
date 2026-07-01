import React, { useState } from "react";
import "./Legacy.css";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const awards = [
  "/aw1.png",
  "/aw2.png",
  "/aw3.png",
  "/aw4.png",
  "/aw5.png",
  "/aw6.png",
  "/aw7.png",
  "/aw8.png",
  "/aw9.png",
  "/award1.jpg",
  "/award2.jpg"
];

const Legacy = () => {
  const [activeTab, setActiveTab] = useState("legacy");

  return (
    <div className="legacy-page">

      {/* Hero Section */}

      <section className="legacy-hero">

        {/* Yellow Background */}

        <img
          src="/yellow_bg.png"
          alt="Background"
          className="legacy-yellow-bg"
        />

        {/* Right Image */}

        <img
          src="/kidzee2.jpg"
          alt="Kidzee"
          className="legacy-kids"
        />

        {/* Left Content */}

        <div className="legacy-content">

          <h1>Legacy</h1>

          <div className="breadcrumb">
            <span>Home</span>

            <span>|</span>

            <span>About Us</span>

            <span>|</span>

            <span className="active">Legacy</span>
          </div>

        </div>

      </section>
      <div className="preschool-container">

        {/* Tabs */}
        <div className="legacy-tabs">
          <button
            className={activeTab === "legacy" ? "active-tab" : ""}
            onClick={() => setActiveTab("legacy")}
          >
            Legacy
          </button>

          <button
            className={activeTab === "advantage" ? "active-tab" : ""}
            onClick={() => setActiveTab("advantage")}
          >
            Kidzee Advantage
          </button>

          <button
            className={activeTab === "vision" ? "active-tab" : ""}
            onClick={() => setActiveTab("vision")}
          >
            Vision & Mission
          </button>

          <button
            className={activeTab === "awards" ? "active-tab" : ""}
            onClick={() => setActiveTab("awards")}
          >
            Awards & Recognition
          </button>
        </div>

        {activeTab === "legacy" && (
      <section className="preschool-section">

        <div className="legacy-heading">
          <h2>Legacy</h2>

          <div className="line-icon">
            <span></span>
            <img src="/bottom_img.png" alt="" />
            <span></span>
          </div>
        </div>

        <div className="legacy-content">

          <img src="/bag_img.png" alt="" className="left-icon" />

          <div className="legacy-text">

            <h3>Kidzee Preschool</h3>

            <p>
              We believe that there is ‘unique potential’ in every child;
              and Kidzee nurtures it. Touted to be one of the best
              preschools in India, we nurture and shape minds with the help
              of our best-in-class age appropriate progressive curriculum.
            </p>

            <p>
              We are changing the face of early childhood education with
              consistent upgradation and innovation to meet the current
              needs with a proactive future, focussed on grooming them to
              be ‘ever-ready for life’.
            </p>

            <p>
              Our commitment towards quality education also values aspects
              like self-reliance, peer interaction and individual growth.
              Our solid foundation and polished business model makes it
              profitable for all the stakeholders involved.
            </p>

          </div>

          <img src="/chocolate_img.png" alt="" className="right-icon" />
          <img src="/mouse_img.png" alt="" className="bottom-icon" />

        </div>

      </section>
      )}
        {activeTab === "advantage" && (
        <section className="kidzee-advantage-section">

          <img
            src="/bag_img.png"
            alt=""
            className="advantage-icon bag-icon"
          />

          <img
            src="/chocolate_img.png"
            alt=""
            className="advantage-icon candy-icon"
          />

          <div className="advantage-container">

            <h2 className="advantage-title">
              "Ranked amongst the top 100 franchise opportunities by Franchise India
              for 2022, we are the experts in Early Childhood Care and Education.
            </h2>

            <h3 className="advantage-subtitle">
              We encourage, educate, and equip today's children to be tomorrow's
              leaders.
            </h3>

            <h4 className="advantage-heading">
              The Golden Five-Point Kidzee Edges:
            </h4>

            <ul className="advantage-list">
              <li>Focus on What is Right for the Child.</li>
              <li>Safety and security is a priority.</li>
              <li>Integrated Pentemind Curriculum</li>
              <li>I Care and ECE trained facilitators</li>
              <li>
                An innovative pedagogy aligned to NEP 2020 designed to help nurture
                collaborative team player and breakthrough leaders
              </li>
              <li>Kidzee App</li>
            </ul>

          </div>

               </section>
        )}
         {activeTab === "vision" && (
          <section className="vision-section">

            <div className="vision-content">

              <h2>Vision of our preschool education</h2>

              <p>
                We are committed to instilling skills, knowledge, and values in our
                children in order to give them an inner voice to face the challenges
                of the twenty-first century.
              </p>

              <p>
                Our learning environment allows each child to nurture the learning
                minds namely the Empathetic Mind, Conscientious Mind, Focused Mind,
                Analytical Mind, and Inventive Mind.
              </p>

              <div className="divider"></div>

              <h2>Zee Learn Limited Vision</h2>

              <p>
                Backed by Zee Group, Zee Learn aims to empower India's children and youth.
              </p>

              <blockquote>
                "We provide the environment to ignite, nurture and unleash your
                potential and talent."
              </blockquote>

            </div>

          </section>
        )}
     {activeTab === "awards" && (
          <section className="award-section">

            <Swiper
              modules={[Navigation, Pagination, Autoplay]}
              slidesPerView={6}
              spaceBetween={30}
              loop
              navigation
              pagination={{ clickable: true }}
              autoplay={{ delay: 2500 }}
              breakpoints={{
                320: { slidesPerView: 1 },
                480: { slidesPerView: 2 },
                768: { slidesPerView: 3 },
                1024: { slidesPerView: 4 },
                1280: { slidesPerView: 6 },
              }}
            >
              {awards.map((img, index) => (
                <SwiperSlide key={index}>
                  <div className="award-card">
                    <img src={img} alt="" />
                  </div>
                </SwiperSlide>
              ))}
            </Swiper>

            <h2>India's most recognized Preschool Franchise</h2>

            <div className="year-tabs">
              <span className="year active">2025</span>
              <span className="year">2024</span>
              <span className="year">2023</span>
              <span className="year">and Before</span>
            </div>

            <ul className="award-list">
              <li>Indian Education Award 2025 – Best Pre-school Chain of the Year 2025 – Kidzee</li>
              <li>Elets World Education Summit 2025 – Preschool Franchisor of the Year</li>
              <li>Education Excellence Award – India's Best Preschool Brand</li>
            </ul>

          </section>
        )}
      </div>
    </div>
  );
};

export default Legacy;