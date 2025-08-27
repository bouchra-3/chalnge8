import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-container">
      <h1 className="home-title">🐾 Bienvenue dans la Galerie Animalière 🐾</h1>
      <p className="home-subtitle">
        Découvrez une collection de photos adorables d’animaux. 
        Utilisez la barre de recherche pour trouver vos préférés !
      </p>

     
      <Link to="/gallery" className="home-btn">
        Voir Galerie 🐶🐱
      </Link>
    </div>
  );
}

export default Home;
