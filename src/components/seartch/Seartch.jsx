import React, { useState } from "react";
import { Link } from "react-router";
import "./Seartch.css";

export default function Search() {
  const [searchTerm, setSearchTerm] = useState("");
  const [heroes, setHeroes] = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const fetchHeroes = async () => {
    if (searchTerm.trim() === "") return;

    setIsLoading(true);

    const response = await fetch(
      `https://corsproxy.io/https://superheroapi.com/api/75e9cbf3b3ba6112608d5125afb9036e/search/${searchTerm}`
    );
    const data = await response.json();

    setTimeout(() => {
      if (data.response === "success") {
        setHeroes(data.results);
      } else {
        setHeroes([]);
      }
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="fetch-container">
      <input
        type="text"
        placeholder="Entrez un nom (ex: Batman)"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button onClick={fetchHeroes}>Rechercher</button>

      {isLoading ? (
        <div className="loader-container">
          <div className="wrapper">
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="circle"></div>
            <div className="shadow"></div>
            <div className="shadow"></div>
            <div className="shadow"></div>
          </div>
        </div>
      ) : (
        <div className="results">
          {heroes.length > 0 ? (
            heroes.map((hero) => (
              <div key={hero.id} className="hero-card">
                <Link to={`/hero/${hero.id}`}>
                  <img src={hero.image.url} alt={hero.name} />
                </Link>
                <h3>{hero.name}</h3>
              </div>
            ))
          ) : (
            <p>Aucun héros trouvé.</p>
          )}
        </div>
      )}
    </div>
  );
}