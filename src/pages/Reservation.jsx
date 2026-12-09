import { useMemo, useState } from "react";
import {
  Link,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import { money } from "../data";
import "./Reservation.css";

// Règles de location (à adapter)
const MIN_AGE = 21;
const MIN_LICENSE_YEARS = 1;

const today = () => new Date().toISOString().slice(0, 10);

function yearsBetween(fromISO, to = new Date()) {
  const from = new Date(fromISO);
  let years = to.getFullYear() - from.getFullYear();
  const m = to.getMonth() - from.getMonth();
  if (m < 0 || (m === 0 && to.getDate() < from.getDate())) years -= 1;
  return years;
}

function countDays(start, end) {
  if (!start || !end) return 0;
  const diff = (new Date(end) - new Date(start)) / 86400000;
  return diff > 0 ? Math.round(diff) : 0;
}

function validate(v) {
  const e = {};
  if (v.firstName.trim().length < 2) e.firstName = "Entrez votre prénom.";
  if (v.lastName.trim().length < 2) e.lastName = "Entrez votre nom.";

  if (!v.birthDate) {
    e.birthDate = "Entrez votre date de naissance.";
  } else if (yearsBetween(v.birthDate) < MIN_AGE) {
    e.birthDate = `Vous devez avoir au moins ${MIN_AGE} ans pour louer.`;
  }

  if (!/^(0|\+213)[5-7]\d{8}$/.test(v.phone.replace(/[\s.-]/g, ""))) {
    e.phone = "Numéro invalide. Exemple : 0550 12 34 56.";
  }
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = "Adresse email invalide.";

  if (v.address.trim().length < 5) e.address = "Entrez votre adresse complète.";
  if (v.city.trim() !== "Alger") e.city = "La location est disponible uniquement à Alger.";

  if (v.licenseNumber.trim().length < 5) {
    e.licenseNumber = "Entrez le numéro de votre permis de conduire.";
  }
  if (!v.licenseDate) {
    e.licenseDate = "Entrez la date d'obtention du permis.";
  } else if (yearsBetween(v.licenseDate) < MIN_LICENSE_YEARS) {
    e.licenseDate = `Votre permis doit avoir au moins ${MIN_LICENSE_YEARS} an.`;
  }

  if (!v.start) e.start = "Choisissez la date de départ.";
  else if (v.start < today()) e.start = "La date de départ est déjà passée.";
  if (!v.end) e.end = "Choisissez la date de retour.";
  else if (v.start && v.end <= v.start) {
    e.end = "Le retour doit être après le départ.";
  }

  if (!v.accepted) e.accepted = "Vous devez accepter les conditions de location.";
  return e;
}

function Field({ label, name, error, touched, children }) {
  return (
    <div className={`res-field ${touched && error ? "has-error" : ""}`}>
      <label htmlFor={name}>{label}</label>
      {children}
      {touched && error && (
        <span className="res-error" role="alert">
          {error}
        </span>
      )}
    </div>
  );
}

export default function Reservation({ cars, user, setBookings }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();

  const car = cars.find((c) => c.id === Number(id));
  const carName = car?.name ?? "";
  const pricePerDay = Number(car?.price ?? 0);

  const [values, setValues] = useState(() => {
    const [firstName = "", ...rest] = (user?.name || "").split(" ");
    return {
      firstName,
      lastName: rest.join(" "),
      birthDate: "",
      phone: "",
      email: user?.email || "",
      address: "",
      city: "Alger",
      licenseNumber: "",
      licenseDate: "",
      start: location.state?.start || "",
      end: location.state?.end || "",
      accepted: false,
    };
  });
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const errors = useMemo(() => validate(values), [values]);
  const missing = Object.keys(errors).length;
  const isValid = missing === 0;
  const days = countDays(values.start, values.end);
  const total = days * pricePerDay;

  if (car && !car.available) {
    return (
      <section className="res-page">
        <div className="res-container res-empty">
          <h1>Véhicule indisponible</h1>
          <p>Ce véhicule n'est pas disponible pour le moment.</p>
          <Link to="/voitures" className="res-btn">
            Voir les autres voitures
          </Link>
        </div>
      </section>
    );
  }

  if (!car) {
    return (
      <section className="res-page">
        <div className="res-container res-empty">
          <h1>Véhicule introuvable</h1>
          <p>Ce véhicule n'existe plus ou le lien est incorrect.</p>
          <Link to="/voitures" className="res-btn">
            Voir les voitures
          </Link>
        </div>
      </section>
    );
  }

  const set = (name) => (e) => {
    const value = e.target.type === "checkbox" ? e.target.checked : e.target.value;
    setValues((v) => ({ ...v, [name]: value }));
  };
  const blur = (name) => () => setTouched((t) => ({ ...t, [name]: true }));
  const show = (name) => touched[name] || submitted;

  const props = (name) => ({
    id: name,
    name,
    value: values[name],
    onChange: set(name),
    onBlur: blur(name),
    "aria-invalid": show(name) && errors[name] ? "true" : "false",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (!isValid) return;

    const fullName = `${values.firstName.trim()} ${values.lastName.trim()}`;
    const booking = {
      id: Date.now(),
      carId: car.id,
      carName,
      price: car.price,
      customer: fullName,
      email: (user?.email || values.email).trim().toLowerCase(),
      contactEmail: values.email.trim().toLowerCase(),
      phone: values.phone.trim(),
      client: {
        firstName: values.firstName.trim(),
        lastName: values.lastName.trim(),
        birthDate: values.birthDate,
        address: values.address.trim(),
        city: "Alger",
        licenseNumber: values.licenseNumber.trim(),
        licenseDate: values.licenseDate,
      },
      start: values.start,
      end: values.end,
      days,
      total,
      status: "En attente",
      createdAt: new Date().toISOString(),
    };

    setBookings((list) => [booking, ...list]);
    if (user) {
      navigate("/espace-client");
    } else {
      alert("Demande envoyée ! Nous vous contacterons pour confirmer.");
      navigate("/");
    }
  };

  return (
    <section className="res-page">
      <div className="res-container">
        <Link to={`/voitures/${car.id}`} className="res-back">
          <ArrowLeft size={16} /> Retour au véhicule
        </Link>

        {!user && (
          <p className="res-account-note">
            Pour suivre votre réservation, <Link to="/inscription">inscrivez-vous</Link> avec le même email.
          </p>
        )}

        <h1>Finalisez votre réservation</h1>
        <p className="res-lead">
          Renseignez vos informations. Tous les champs sont obligatoires pour
          que notre équipe puisse valider votre location.
        </p>

        <form className="res-layout" onSubmit={handleSubmit} noValidate>
          <div className="res-form">
            <fieldset>
              <legend>Vos informations</legend>
              <div className="res-grid">
                <Field label="Prénom" name="firstName" error={errors.firstName} touched={show("firstName")}>
                  <input type="text" autoComplete="given-name" {...props("firstName")} />
                </Field>
                <Field label="Nom" name="lastName" error={errors.lastName} touched={show("lastName")}>
                  <input type="text" autoComplete="family-name" {...props("lastName")} />
                </Field>
                <Field label="Date de naissance" name="birthDate" error={errors.birthDate} touched={show("birthDate")}>
                  <input type="date" autoComplete="bday" max={today()} {...props("birthDate")} />
                </Field>
                <Field label="Téléphone" name="phone" error={errors.phone} touched={show("phone")}>
                  <input type="tel" inputMode="tel" autoComplete="tel" placeholder="0550 12 34 56" {...props("phone")} />
                </Field>
                <Field label="Email" name="email" error={errors.email} touched={show("email")}>
                  <input
                    type="email"
                    autoComplete="email"
                    {...props("email")}
                  />
                </Field>
                <Field label="Ville" name="city" error={errors.city} touched={show("city")}>
                  <input
                    type="text"
                    autoComplete="address-level2"
                    readOnly
                    {...props("city")}
                  />
                </Field>
              </div>
              <Field label="Adresse" name="address" error={errors.address} touched={show("address")}>
                <input type="text" autoComplete="street-address" {...props("address")} />
              </Field>
            </fieldset>

            <fieldset>
              <legend>Permis de conduire</legend>
              <div className="res-grid">
                <Field label="Numéro du permis" name="licenseNumber" error={errors.licenseNumber} touched={show("licenseNumber")}>
                  <input type="text" {...props("licenseNumber")} />
                </Field>
                <Field label="Date d'obtention" name="licenseDate" error={errors.licenseDate} touched={show("licenseDate")}>
                  <input type="date" max={today()} {...props("licenseDate")} />
                </Field>
              </div>
            </fieldset>

            <fieldset>
              <legend>Dates de location</legend>
              <div className="res-grid">
                <Field label="Date de départ" name="start" error={errors.start} touched={show("start")}>
                  <input type="date" min={today()} {...props("start")} />
                </Field>
                <Field label="Date de retour" name="end" error={errors.end} touched={show("end")}>
                  <input type="date" min={values.start || today()} {...props("end")} />
                </Field>
              </div>
            </fieldset>

            <div className={`res-check ${show("accepted") && errors.accepted ? "has-error" : ""}`}>
              <label>
                <input
                  type="checkbox"
                  name="accepted"
                  checked={values.accepted}
                  onChange={set("accepted")}
                />
                <span>
                  Je confirme que les informations sont exactes et j'accepte les
                  conditions de location.
                </span>
              </label>
              {show("accepted") && errors.accepted && (
                <span className="res-error" role="alert">
                  {errors.accepted}
                </span>
              )}
            </div>
          </div>

          <aside className="res-summary">
            <h2>Récapitulatif</h2>
            <p className="res-car">{carName}</p>
            <dl>
              <div>
                <dt>Prix par jour</dt>
                <dd>{money(pricePerDay)}</dd>
              </div>
              <div>
                <dt>Durée</dt>
                <dd>{days > 0 ? `${days} jour${days > 1 ? "s" : ""}` : "—"}</dd>
              </div>
              <div className="res-total">
                <dt>Total estimé</dt>
                <dd>{days > 0 ? money(total) : "—"}</dd>
              </div>
            </dl>

            <button type="submit" className="res-btn" disabled={!isValid}>
              Réserver
            </button>
            {!isValid && (
              <p className="res-hint">
                Il reste {missing} champ{missing > 1 ? "s" : ""} à compléter
                pour pouvoir réserver.
              </p>
            )}
            <p className="res-note">
              <ShieldCheck size={15} /> Votre demande sera confirmée par notre
              équipe.
            </p>
          </aside>
        </form>
      </div>
    </section>
  );
}

