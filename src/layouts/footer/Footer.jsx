import React, { useState, useEffect } from "react";
import "./Footer.css";

export default function Footer() {
  const [isVisible, setIsVisible] = useState(false);

  const handleScroll = () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    const windowHeight = window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    if (scrollTop + windowHeight >= documentHeight) {
      setIsVisible(true);
    } else {
      setIsVisible(false);
    }
  };

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <footer className={`footer ${isVisible ? "visible" : ""}`}>
      <div className="footer__content">
        <nav className="footer__nav">
          <a href="#" className="footer__link">À propos</a>
          <a href="#" className="footer__link">Contact</a>
          <a href="#" className="footer__link">Politique de confidentialité</a>
        </nav>
        <p>&copy; 2023 Votre Site. Tous droits réservés.</p>
      </div>
    </footer>
  );
}