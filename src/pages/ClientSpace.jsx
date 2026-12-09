import { Link } from "react-router-dom";
import {
  ArrowRight,
  CalendarDays,
  CarFront,
  CircleUserRound,
} from "lucide-react";
import { money } from "../data";
import Auth from "./Auth";

function getStatusClass(status) {
  if (status === "Confirmée") return "status-confirmed";
  if (status === "Annulée") return "status-cancelled";
  return "status-pending";
}

export default function ClientSpace({ user, setUser, bookings, setBookings }) {
  if (!user) {
    return <Auth mode="login" setUser={setUser} />;
  }

  const mine = bookings.filter((b) => b.email === user.email);
  const pendingCount = mine.filter((b) => b.status === "En attente").length;
  const confirmedCount = mine.filter((b) => b.status === "Confirmée").length;

  function handleCancelBooking(bookingId) {
    if (typeof setBookings !== "function") {
      console.error("setBookings manque dans les props de ClientSpace !");
      return;
    }

    setBookings((prev) =>
      prev.map((booking) =>
        booking.id === bookingId
          ? { ...booking, status: "Annulée" }
          : booking
      )
    );
  }

  return (
    <section className="dashboard-page container">
      <div className="dashboard-welcome">
        <div>
          <span className="eyebrow">ESPACE PERSONNEL</span>
          <h1>
            Bonjour, <em>{user.name}.</em>
          </h1>
          <p>Retrouvez ici vos demandes de réservation et leur état.</p>
        </div>
        <span className="user-pill">
          <CircleUserRound /> {user.email}
        </span>
      </div>

      <div className="dashboard-summary">
        <div>
          <span>Mes réservations</span>
          <strong>{mine.length}</strong>
        </div>
        <div>
          <span>En attente</span>
          <strong>{pendingCount}</strong>
        </div>
        <div>
          <span>Confirmées</span>
          <strong>{confirmedCount}</strong>
        </div>
      </div>

      <div className="dashboard-section-head">
        <h2>Mes réservations</h2>
        <Link to="/voitures" className="text-link">
          Explorer les véhicules <ArrowRight size={15} />
        </Link>
      </div>

      {mine.length === 0 ? (
        <div className="empty-state">
          <CalendarDays size={30} />
          <h3>Pas encore de réservation</h3>
          <p>Votre prochaine escapade commence peut-être ici.</p>
          <Link to="/voitures" className="btn btn-dark">
            Découvrir les voitures
          </Link>
        </div>
      ) : (
        <div className="booking-list">
          {mine.map((b) => (
            <div className="booking-row" key={b.id}>
              <div className="booking-car-icon">
                <CarFront />
              </div>
              <div className="booking-row-main">
                <strong>{b.carName}</strong>
                <span>
                  {new Date(b.start).toLocaleDateString("fr-FR")} →{" "}
                  {new Date(b.end).toLocaleDateString("fr-FR")} · {b.days}{" "}
                  jour(s)
                </span>
              </div>
              <div className="booking-row-actions">
                <strong>{money(b.total)}</strong>
                <span className={`status ${getStatusClass(b.status)}`}>
                  {b.status}
                </span>
                {b.status !== "Confirmée" && b.status !== "Annulée" && (
                  <button
                    type="button"
                    className="booking-cancel-btn"
                    onClick={() => handleCancelBooking(b.id)}
                  >
                    Annuler
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

