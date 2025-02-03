import "./Home.css";
import { Logout } from "../auth/LoginOut";
import Search from "../components/seartch/Seartch";

export default function Home() {
    return (
        <div className="home-container">
            <header className="title-container">
                <Logout />
            </header>
            <main>
                <section className="search-section">
                    <h1>Recherchez votre Super Héros</h1>
                    < Search />
                </section>
                <section className="hero-section">
                    <div className="hero-text">
                        <p>Bienvenue sur mon site, le portail ultime des super-héros ! Plongez dans un univers où les héros extraordinaires prennent vie, chacun avec des pouvoirs uniques et des histoires captivantes. Découvrez des profils détaillés, explorez des aventures épiques et rejoignez une communauté passionnée de fans de super-héros. Que vous soyez un défenseur de la justice ou un explorateur de mondes fantastiques, **HeroVerse** est votre destination pour tout ce qui concerne les super-héros. Préparez-vous à être inspiré et à vivre des aventures inoubliables !</p>
                    </div>
                    <div className="hero-image">
                        <img className="img__superman" src="superman.jpg" alt="Placeholder" />
                    </div>
                </section>
            </main>
        </div>
    );
}