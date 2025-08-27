import React from "react";
import "./Gallery.css";

function Gallery({ photos }) {
  return (
    <div className="gallery">
      {photos.map((photo, index) => (
        <div key={index} className="gallery-card">
          <img src={photo.url} alt={photo.name} />
          <p>{photo.name}</p>
        </div>
      ))}
    </div>
  );
}

export default Gallery;
