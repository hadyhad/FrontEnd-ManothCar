import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight, ShieldCheck } from "lucide-react";
import { money } from "../data";

export default function BookingCard({ car, user, setBookings }) {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  const today = new Date().toISOString().split("T")[0];

  let days = 0;
  if (start && end) {
    const diff = new Date(end) - new Date(start);
    days = Math.max(0, Math.ceil(diff / 86400000));
  }

  function handleSubmit() {
    if (!start || !end || days < 1) {
      setMessage("Choisissez une date de départ et une date de retour valides.");
      return;
    }
    if (!car.available) {
      setMessage("Ce véhicule est actuellement indisponible.");
      return;
    }
    if (!user) {
      navigate("/connexion", { state: { from: `/voitures/${car.id}` } });
      return;
    }

    const newBooking = {
      id: Date.now(),
      carId: car.id,
      carName: car.name,
      price: car.price,
      start: start,
      end: end,
      days: days,
      total: days * car.price,
      status: "En attente",
      customer: user.name,
      email: user.email,
      createdAt: new Date().toISOString(),
    };

    setBookings((prev) => [newBooking, ...prev]);
    navigate("/espace-client", { state: { booked: true } });
  }

  return (
    <aside className="booking-card">
      <span className="eyebrow">RÉSERVER CE VÉHICULE</span>
      <div className="booking-price">
        <strong>{money(car.price)}</strong>
        <span>/ jour</span>
      </div>

      <label>
        Date de départ
        <input
          type="date"
          min={today}
          value={start}
          onChange={(e) => {
            setStart(e.target.value);
            setMessage("");
          }}
        />
      </label>

      <label>
        Date de retour
        <input
          type="date"
          min={start || today}
          value={end}
          onChange={(e) => {
            setEnd(e.target.value);
            setMessage("");
          }}
        />
      </label>

      {days > 0 && (
        <div className="booking-total">
          <span>
            {days} jour{days > 1 ? "s" : ""} × {money(car.price)}
          </span>
          <strong>{money(days * car.price)}</strong>
        </div>
      )}

      {message && <p className="form-error">{message}</p>}

      <button className="btn btn-gold btn-full" onClick={handleSubmit}>
        Demander une réservation <ArrowRight size={16} />
      </button>

      <small className="booking-note">
        <ShieldCheck size={14} /> Votre demande sera confirmée par notre équipe.
      </small>
    </aside>
  );
}