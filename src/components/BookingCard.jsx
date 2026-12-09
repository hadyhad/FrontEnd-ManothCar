import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import "./BookingCard.css";

export default function BookingCard({ car, user }) {
  const [message, setMessage] = useState("");
  const navigate = useNavigate();

  function handleReserve() {
    if (!car.available) {
      setMessage("Ce véhicule est actuellement indisponible.");
      return;
    }
    if (!user) {
      navigate("/connexion", { state: { from: `/voitures/${car.id}` } });
      return;
    }
    navigate(`/reservation/${car.id}`);
  }

  return (
    <aside className="booking-card">
      {message && <p className="form-error">{message}</p>}

      <button className="booking-cta" onClick={handleReserve}>
        Réserver
        <span className="booking-cta-arrow">
          <ArrowRight size={16} />
        </span>
      </button>
    </aside>
  );
}

