import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";

export default function Auth({ mode, setUser }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 4) {
      setError(
        "Veuillez saisir un e-mail valide et un mot de passe de 4 caractères minimum."
      );
      return;
    }

    const isAdmin = email.toLowerCase() === "admin@manothcar.dz";
    const userName = name || (isAdmin ? "Administrateur" : email.split("@")[0]);

    setUser({
      name: userName,
      email: email,
      role: isAdmin ? "admin" : "client",
    });

    if (isAdmin) {
      navigate("/admin");
    } else {
      navigate("/espace-client");
    }
  }

  return (
    <section className="auth-section">
      <div className="auth-visual">
        <img
          src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1500&q=85"
          alt="Voiture sportive"
        />
        <div className="auth-visual-text">
          <span className="eyebrow">MANOTHCAR EXPERIENCE</span>
          <h2>
            Chaque route
            <br />a son histoire.
          </h2>
        </div>
      </div>

      <div className="auth-form-wrap">
        <form className="auth-form" onSubmit={handleSubmit}>
          <span className="eyebrow">
            {mode === "register"
              ? "BIENVENUE CHEZ MANOTHCAR"
              : "VOTRE ESPACE PERSONNEL"}
          </span>
          <h1>
            {mode === "register"
              ? "Créer un compte"
              : "Heureux de vous revoir."}
          </h1>
          <p>
            {mode === "register"
              ? "Créez votre compte pour suivre vos demandes de réservation."
              : "Connectez-vous pour retrouver vos réservations et vos informations."}
          </p>

          {mode === "register" && (
            <label>
              Nom complet
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Votre nom"
                required
              />
            </label>
          )}

          <label>
            Adresse e-mail
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="vous@exemple.com"
              required
            />
          </label>

          <label>
            Mot de passe
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
          </label>

          {error && <p className="form-error">{error}</p>}

          <button className="btn btn-gold btn-full" type="submit">
            {mode === "register" ? "Créer mon compte" : "Se connecter"}{" "}
            <ArrowRight size={16} />
          </button>

          <div className="auth-switch">
            {mode === "register"
              ? "Vous avez déjà un compte ?"
              : "Vous n'avez pas de compte ?"}{" "}
            <Link to={mode === "register" ? "/connexion" : "/inscription"}>
              {mode === "register" ? "Se connecter" : "Créer un compte"}
            </Link>
          </div>

          <div className="demo-note">
            <strong>Mode démonstration</strong>
            <span>
              Pour ouvrir l'administration : admin@manothcar.dz avec n'importe
              quel mot de passe de 4 caractères minimum.
            </span>
          </div>
        </form>
      </div>
    </section>
  );
}