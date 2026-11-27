import { Link, useParams } from "react-router-dom";
import {
  CalendarDays,
  Check,
  ChevronRight,
  Fuel,
  Gauge,
  Users,
} from "lucide-react";
import { money } from "../data";
import BookingCard from "../components/BookingCard";

export default function CarDetail({ cars, user, setBookings }) {
  const { id } = useParams();
  const car = cars.find((c) => c.id === Number(id));

  if (!car) {
    return (
      <div className="container not-found">
        <h2>Véhicule introuvable</h2>
        <Link to="/voitures" className="btn btn-dark">
          Retour aux véhicules
        </Link>
      </div>
    );
  }

  return (
    <div className="container detail-page">
      <div className="breadcrumbs">
        <Link to="/">Accueil</Link>
        <ChevronRight size={14} />
        <Link to="/voitures">Véhicules</Link>
        <ChevronRight size={14} />
        <span>{car.name}</span>
      </div>

      <div className="detail-top">
        <div>
          <span className="eyebrow">
            {car.brand.toUpperCase()} · {car.category.toUpperCase()}
          </span>
          <h1>{car.name}</h1>
          <p>{car.description}</p>
        </div>
        <div className="detail-price">
          <strong>{money(car.price)}</strong>
          <span>par jour</span>
        </div>
      </div>

      <div className="detail-image">
        <img src={car.image} alt={car.name} />
        <span className="car-tag">{car.tag}</span>
      </div>

      <div className="detail-lower">
        <div className="detail-info">
          <h2>À propos du véhicule</h2>
          <p>
            {car.description} Notre équipe reste disponible pour vous
            accompagner dans la préparation de votre location.
          </p>

          <div className="detail-spec-grid">
            <div>
              <Users />
              <span>Places</span>
              <strong>{car.seats} personnes</strong>
            </div>
            <div>
              <Gauge />
              <span>Transmission</span>
              <strong>{car.transmission}</strong>
            </div>
            <div>
              <Fuel />
              <span>Carburant</span>
              <strong>{car.fuel}</strong>
            </div>
            <div>
              <CalendarDays />
              <span>Année</span>
              <strong>{car.year}</strong>
            </div>
          </div>

          <h3>Ce qui est inclus</h3>
          <div className="included">
            <span>
              <Check />
              Véhicule préparé
            </span>
            <span>
              <Check />
              Assistance à la réservation
            </span>
            <span>
              <Check />
              État des lieux au départ
            </span>
          </div>
        </div>

        <BookingCard car={car} user={user} setBookings={setBookings} />
      </div>
    </div>
  );
}