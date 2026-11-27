import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Fuel, Gauge, Users } from "lucide-react";
import { money } from "../data";

export default function CarCard({ car, index = 0 }) {
  return (
    <article className="car-card" style={{ animationDelay: `${index * 70}ms` }}>
      <Link to={`/voitures/${car.id}`} className="car-image-wrap">
        <img
          src={car.image}
          alt={car.name}
          className="car-image"
          loading="lazy"
        />
        <span className="car-tag">{car.tag || car.category}</span>
        {!car.available && <span className="unavailable-tag">Indisponible</span>}
        <span className="image-arrow">
          <ArrowUpRight size={18} />
        </span>
      </Link>

      <div className="car-card-body">
        <div className="car-card-heading">
          <div>
            <span className="car-brand">{car.brand}</span>
            <h3>{car.name}</h3>
          </div>
          <span className="car-year">{car.year}</span>
        </div>

        <div className="car-specs">
          <span>
            <Users size={15} />
            {car.seats} places
          </span>
          <span>
            <Gauge size={15} />
            {car.transmission}
          </span>
          <span>
            <Fuel size={15} />
            {car.fuel}
          </span>
        </div>

        <div className="car-card-bottom">
          <div>
            <strong>{money(car.price)}</strong>
            <small>/ jour</small>
          </div>
          <Link to={`/voitures/${car.id}`} className="text-link">
            Découvrir <ArrowRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}

