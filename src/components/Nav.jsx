import { useNavigate } from "react-router";
import "./Nav.css";

export default function Nav({ displayName }) {
    const navigate = useNavigate();

    const handleGoBack = () => {
        navigate(-1);
    };

    return (
        <nav className="nav">
            <img className="nav__logo" src="super-heros.png" alt="logo" />
            <h1 className="nav__title">{displayName}</h1>
            <div className="nav__links">
                <a href="#" className="nav__link">Contact</a>
            </div>
        </nav>
    );
}