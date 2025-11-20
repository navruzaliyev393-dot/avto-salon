import React from "react";
import "./Gallery.css";

function Gallery() {
  const photos = [
    "/images/food1.jfif",
    "/images/food2.jfif",
    "/images/food3.jfif",
    "/images/food4.jfif"
  ];

  return (
    <section id="gallery" className="gallery">
      <h2>Galereya</h2>
      <div className="gallery-grid">
        {photos.map((img, index) => (
          <img key={index} src={img} alt="taom" />
        ))}
      </div>
    </section>
  );
}

export default Gallery;
