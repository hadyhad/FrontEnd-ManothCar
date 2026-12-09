import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { ArrowUpRight, CircleUserRound, Menu, X } from "lucide-react";
import logoImg from "../logo.webp";

export default function Header({ user, setUser }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 24);
    }
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  function handleLogout() {
    setUser(null);
    closeMenu();
  }

  return (
    <header className={`site-header ${scrolled ? "scrolled" : ""}`}>
      <div className="container nav-wrap">
        <Link to="/" className="brand" onClick={closeMenu}>
          <span className="brand-logo-box">
            <img src={logoImg} alt="ManothCar" />
          </span>
          <span>
            MANOTH<span className="gold">CAR</span>
            <small>DRIVE YOUR MOMENT</small>
          </span>
        </Link>

        <button
          className="mobile-menu"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Ouvrir le menu"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <NavLink to="/" onClick={closeMenu}>
            Accueil
          </NavLink>
          <NavLink to="/voitures" onClick={closeMenu}>
            Nos véhicules
          </NavLink>
          <a href="/#experience" onClick={closeMenu}>
            Notre expérience
          </a>
          <a href="/#contact" onClick={closeMenu}>
            Contact
          </a>

          {user ? (
            <>
              {user.role === "client" && (
                <NavLink
                  to="/espace-client"
                  onClick={closeMenu}
                  className="nav-account"
                >
                  <CircleUserRound size={16} /> Mon espace
                </NavLink>
              )}
              {user.role === "admin" && (
                <NavLink to="/admin" onClick={closeMenu}>
                  Administration
                </NavLink>
              )}
              <button className="nav-logout" onClick={handleLogout}>
                Déconnexion
              </button>
            </>
          ) : (
            <Link to="/connexion" className="nav-login" onClick={closeMenu}>
              Connexion <ArrowUpRight size={15} />
            </Link>
          )}
        </nav>
      </div>
    </header>
  );
}