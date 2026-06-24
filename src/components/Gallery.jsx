import React from "react";
import "./Gallery.css";

const Gallery = () => {
  const galleryImages = [
    "/g1.png",
    "/g2.png",
    "/g3.png",
    "/g4.png",
    "/g5.png",
    "/g6.png",
    "/g7.png",
    "/g8.png",
  ];

  return (
    <section className="gallery-section">

      {/* Top Purple Shape */}
      <div className="gallery-top-shape"></div>

      {/* Heading */}
      <div className="gallery-heading">
        <h2>Gallery</h2>

        <div className="gallery-divider">
          <span></span>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="gallery-grid">
        {galleryImages.map((image, index) => (
          <div className="gallery-card" key={index}>
            <img src={image} alt={`Gallery ${index + 1}`} />
          </div>
        ))}
      </div>

    </section>
  );
};

export default Gallery;