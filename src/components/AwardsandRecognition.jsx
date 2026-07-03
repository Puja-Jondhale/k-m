import React from "react";
import "./AwardsandRecognition.css";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const awardsandRecognition = [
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
  "/award2.jpg",
];

const AwardsandRecognition = () => {
  return (
    <section className="award-section">

      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        slidesPerView={6}
        spaceBetween={30}
        loop={true}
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
        {awardsandRecognition.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="award-card">
              <img src={img} alt={`Award ${index + 1}`} />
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
  );
};

export default AwardsandRecognition;