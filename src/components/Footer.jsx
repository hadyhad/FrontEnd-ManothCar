import { Link } from "react-router-dom";
import { ArrowRight, CarFront, Mail, MapPin, Phone } from "lucide-react";

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link to="/" className="brand">
            <span className="brand-mark">
              <CarFront size={22} />
            </span>
            <span>
              MANOTH<span className="gold">CAR</span>
              <small>DRIVE YOUR MOMENT</small>
            </span>
          </Link>
          <p>
            La liberté de prendre la route. Découvrez une autre façon de louer
            votre voiture en Algérie.
          </p>
          <div className="socials">
            <a href="https://instagram.com" aria-label="Instagram">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </a>
            <a href="https://facebook.com" aria-label="Facebook">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>

        <div>
          <h4>Navigation</h4>
          <Link to="/">Accueil</Link>
          <Link to="/voitures">Nos véhicules</Link>
          <a href="/#experience">Notre expérience</a>
          <Link to="/connexion">Mon compte</Link>
        </div>

        <div>
          <h4>Contact</h4>
          <p>
            <MapPin size={15} /> Hydra, Alger, Algérie
          </p>
          <p>
            <Phone size={15} /> +213 000 00 00 00
          </p>
          <p>
            <Mail size={15} /> contact@manothcar.dz
          </p>
        </div>

        <div className="footer-cta">
          <span className="eyebrow">PRÊT À PARTIR ?</span>
          <h3>Votre prochaine route commence ici.</h3>
          <Link to="/voitures" className="btn btn-gold">
            Explorer les voitures <ArrowRight size={16} />
          </Link>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} ManothCar. Tous droits réservés.</span>
        <span>Fait avec exigence en Algérie.</span>
      </div>
    </footer>
  );
}