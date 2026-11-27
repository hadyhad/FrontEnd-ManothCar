import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Clock3,
  Search,
  ShieldCheck,
} from "lucide-react";
import CarCard from "../components/CarCard";

export default function Home({ cars }) {
  const [brand, setBrand] = useState("Toutes les marques");
  const [category, setCategory] = useState("Toutes catégories");
  const [date, setDate] = useState("");
  const navigate = useNavigate();

  const featured = cars.filter((car) => car.available).slice(0, 3);
  const brands = [...new Set(cars.map((car) => car.brand))];
  const today = new Date().toISOString().split("T")[0];

  function handleSearch() {
    navigate(
      `/voitures?brand=${encodeURIComponent(brand)}&category=${encodeURIComponent(category)}&date=${date}`
    );
  }

  return (
    <>
      <section className="hero">
        <div className="hero-bg"></div>
        <div className="hero-grain"></div>
        <div className="container hero-content">
          <div className="hero-copy">
            <span className="eyebrow">
              <span className="eyebrow-line"></span> LOCATION AUTOMOBILE · ALGÉRIE
            </span>
            <h1>
              La route vous
              <br />
              <em>appartient.</em>
            </h1>
            <p>
              Choisissez votre prochaine destination. Nous nous occupons du
              véhicule.
            </p>
            <div className="hero-actions">
              <Link to="/voitures" className="btn btn-gold">
                Trouver ma voiture <ArrowRight size={17} />
              </Link>
              <a href="#experience" className="hero-secondary">
                Découvrir ManothCar <ArrowUpRight size={16} />
              </a>
            </div>
            <div className="hero-proof">
              <div className="proof-avatars">
                <span>MC</span>
                <span>+</span>
                <span>24</span>
              </div>
              <div>
                <strong>Un service pensé pour vous</strong>
                <small>Simple · Fiable · Flexible</small>
              </div>
            </div>
          </div>
          <div className="hero-caption">
            <span>01 / 03</span>
            <span className="caption-line"></span>
            <span>MOVE WITH PURPOSE</span>
          </div>
        </div>
        <div className="hero-vertical">MANOTHCAR — ALGIERS</div>
      </section>

      <section className="search-section">
        <div className="container">
          <div className="search-panel">
            <div className="search-intro">
              <span className="eyebrow">VOTRE PROCHAINE LOCATION</span>
              <h2>Trouvez votre voiture.</h2>
            </div>
            <div className="search-fields">
              <label>
                <span>Marque</span>
                <select value={brand} onChange={(e) => setBrand(e.target.value)}>
                  <option>Toutes les marques</option>
                  {brands.map((b) => (
                    <option key={b}>{b}</option>
                  ))}
                </select>
              </label>

              <label>
                <span>Catégorie</span>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                >
                  <option>Toutes catégories</option>
                  <option>Berline</option>
                  <option>SUV</option>
                  <option>Compacte</option>
                </select>
              </label>

              <label>
                <span>Date de départ</span>
                <input
                  type="date"
                  value={date}
                  min={today}
                  onChange={(e) => setDate(e.target.value)}
                />
              </label>

              <button
                className="btn btn-dark search-submit"
                onClick={handleSearch}
              >
                <Search size={17} /> Rechercher
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section container" id="fleet">
        <div className="section-heading">
          <div>
            <span className="eyebrow">NOTRE SÉLECTION</span>
            <h2>
              Le véhicule qui vous <em>ressemble.</em>
            </h2>
            <p>
              Une sélection de voitures pour chaque trajet, chaque envie et
              chaque occasion.
            </p>
          </div>
          <Link to="/voitures" className="btn btn-outline">
            Voir toute la flotte <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="car-grid">
          {featured.map((car, i) => (
            <CarCard key={car.id} car={car} index={i} />
          ))}
        </div>
      </section>

      <section className="experience-section" id="experience">
        <div className="container experience-grid">
          <div className="experience-visual">
            <img
              src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1500&q=85"
              alt="Voiture premium sur la route"
            />
            <div className="visual-stamp">
              <span>MC</span>
              <small>
                DRIVE
                <br />
                YOUR
                <br />
                MOMENT
              </small>
            </div>
            <div className="visual-note">
              <span>01</span>
              <span>THE ART OF MOVING</span>
            </div>
          </div>

          <div className="experience-copy">
            <span className="eyebrow">L'EXPÉRIENCE MANOTHCAR</span>
            <h2>
              Plus qu'une location.
              <br />
              <em>Une liberté.</em>
            </h2>
            <p>
              Chaque déplacement mérite le bon véhicule. Notre approche est
              simple : vous proposer une expérience de location claire, soignée
              et adaptée à votre rythme.
            </p>
            <div className="benefit-list">
              <div>
                <span className="benefit-icon">
                  <BadgeCheck />
                </span>
                <div>
                  <strong>Une sélection soignée</strong>
                  <small>Des véhicules choisis pour votre confort.</small>
                </div>
              </div>
              <div>
                <span className="benefit-icon">
                  <Clock3 />
                </span>
                <div>
                  <strong>Une réservation simple</strong>
                  <small>Quelques étapes pour préparer votre trajet.</small>
                </div>
              </div>
              <div>
                <span className="benefit-icon">
                  <ShieldCheck />
                </span>
                <div>
                  <strong>Un accompagnement humain</strong>
                  <small>
                    Une équipe à votre écoute avant et pendant la location.
                  </small>
                </div>
              </div>
            </div>
            <Link to="/voitures" className="text-link">
              Découvrir nos véhicules <ArrowRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section className="stats-section">
        <div className="container stats-grid">
          <div>
            <strong>01</strong>
            <span>
              Une expérience
              <br />
              plus simple
            </span>
          </div>
          <div>
            <strong>
              100<span>%</span>
            </strong>
            <span>À votre rythme</span>
          </div>
          <div>
            <strong>
              24<span>/7</span>
            </strong>
            <span>
              Votre prochaine
              <br />
              destination en tête
            </span>
          </div>
          <div className="stats-quote">
            “La meilleure route est celle qui vous attend.”
          </div>
        </div>
      </section>

      <section className="cta-section container">
        <div className="cta-inner">
          <div>
            <span className="eyebrow">LE DÉPART EST PROCHE</span>
            <h2>
              Et si on prenait
              <br />
              <em>la route ?</em>
            </h2>
          </div>
          <Link to="/voitures" className="btn btn-gold">
            Choisir mon véhicule <ArrowRight size={17} />
          </Link>
          <div className="cta-orbit"></div>
        </div>
      </section>
    </>
  );
}

