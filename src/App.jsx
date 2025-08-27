import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Gallery from "./composants/Gallery";
import SearchBar from "./composants/SearchBar";
import Home from "./composants/Home";
import "./App.css";

function App() {
  const [query, setQuery] = useState("");

  const photos = [
    { name: "Chien Joueur", url: "https://placedog.net/400/300?id=1" },
    { name: "Panda Roux", url: "https://placebear.com/403/300" },
    { name: "Chiot Curieux", url: "https://placedog.net/401/301?id=2" },
    { name: "Ours Brun", url: "https://placebear.com/402/300" },
    { name: "Chien Fidèle", url: "https://placedog.net/402/300?id=3" },
    { name: "Ours Rigolo", url: "https://placebear.com/404/300" },
  ];

  const filteredPhotos = photos.filter((p) =>
    p.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/gallery"
          element={
            <div className="gallery-page">
              <h1 className="gallery-title">📸 Photo Gallery</h1>

              <SearchBar setQuery={setQuery} />
              <Gallery photos={filteredPhotos} />
            </div>
          }
        />
      </Routes>
    </Router>
  );
}

export default App;
