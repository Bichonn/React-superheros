import { Link } from "react-router";
import "./NotFound.css";

export default function NotFound() {
  return (
    <div className="not-found-container">
      <h1>404 - Page non trouvée</h1>
      <p>La page que vous recherchez n'existe pas.</p>
      <Link to="/" className="home-link">Retour à l'accueil</Link>
    </div>
  );
}