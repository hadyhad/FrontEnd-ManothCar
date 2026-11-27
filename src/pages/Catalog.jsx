import { useState } from "react";
import {
  ArrowUpRight,
  CarFront,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import CarCard from "../components/CarCard";

export default function Catalog({ cars }) {
  const params = new URLSearchParams(window.location.search);

  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState(
    params.get("brand") || "Toutes les marques"
  );
  const [category, setCategory] = useState(
    params.get("category") || "Toutes catégories"
  );
  const [transmission, setTransmission] = useState("Toutes");
  const [sort, setSort] = useState("recommended");
  const [onlyAvailable, setOnlyAvailable] = useState(true);

  const brands = [...new Set(cars.map((car) => car.brand))];

  function resetFilters() {
    setSearch("");
    setBrand("Toutes les marques");
    setCategory("Toutes catégories");
    setTransmission("Toutes");
    setOnlyAvailable(true);
  }

  const filtered = cars
    .filter((car) => {
      const text = `${car.name} ${car.brand} ${car.category}`.toLowerCase();
      if (!text.includes(search.toLowerCase())) return false;
      if (brand !== "Toutes les marques" && car.brand !== brand) return false;
      if (category !== "Toutes catégories" && car.category !== category)
        return false;
      if (transmission !== "Toutes" && car.transmission !== transmission)
        return false;
      if (onlyAvailable && !car.available) return false;
      return true;
    })
    .sort((a, b) => {
      if (sort === "price-asc") return a.price - b.price;
      if (sort === "price-desc") return b.price - a.price;
      return 0;
    });

  return (
    <>
      <section className="page-hero catalog-hero">
        <div className="container">
          <span className="eyebrow">LA COLLECTION MANOTHCAR</span>
          <h1>
            Trouvez votre
            <br />
            <em>prochain véhicule.</em>
          </h1>
          <p>
            Du quotidien aux grandes occasions, trouvez la voiture qui vous
            correspond.
          </p>
          <div className="page-hero-meta">
            <span>
              <CarFront size={16} />
              {cars.length} véhicules dans la collection
            </span>
            <span>
              <MapPin size={16} />
              Alger, Algérie
            </span>
          </div>
        </div>
      </section>

      <section className="container catalog-content">
        <div className="catalog-toolbar">
          <div>
            <span className="eyebrow">EXPLORER LA FLOTTE</span>
            <h2>
              {filtered.length} véhicule{filtered.length > 1 ? "s" : ""}{" "}
              disponible{filtered.length > 1 ? "s" : ""}
            </h2>
          </div>

          <div className="catalog-sort">
            <SlidersHorizontal size={16} />
            <select value={sort} onChange={(e) => setSort(e.target.value)}>
              <option value="recommended">Recommandés</option>
              <option value="price-asc">Prix croissant</option>
              <option value="price-desc">Prix décroissant</option>
            </select>
          </div>
        </div>

        <div className="catalog-layout">
          <aside className="filters">
            <div className="filter-head">
              <h3>Filtres</h3>
              <button onClick={resetFilters}>Réinitialiser</button>
            </div>

            <label className="filter-search">
              <Search size={16} />
              <input
                placeholder="Rechercher un modèle..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </label>

            <div className="filter-group">
              <h4>Marque</h4>
              <select value={brand} onChange={(e) => setBrand(e.target.value)}>
                <option>Toutes les marques</option>
                {brands.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </div>

            <div className="filter-group">
              <h4>Catégorie</h4>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
              >
                <option>Toutes catégories</option>
                <option>Berline</option>
                <option>SUV</option>
                <option>Compacte</option>
              </select>
            </div>

            <div className="filter-group">
              <h4>Transmission</h4>
              <select
                value={transmission}
                onChange={(e) => setTransmission(e.target.value)}
              >
                <option>Toutes</option>
                <option>Automatique</option>
                <option>Manuelle</option>
              </select>
            </div>

            <label className="check-filter">
              <input
                type="checkbox"
                checked={onlyAvailable}
                onChange={(e) => setOnlyAvailable(e.target.checked)}
              />{" "}
              Disponibles uniquement
            </label>

            <div className="filter-help">
              <Sparkles size={18} />
              <p>
                Besoin d'un conseil ? Notre équipe peut vous aider à choisir.
              </p>
              <a
                href="https://wa.me/213000000000"
                target="_blank"
                rel="noreferrer"
              >
                Nous contacter <ArrowUpRight size={14} />
              </a>
            </div>
          </aside>

          <div className="catalog-results">
            {filtered.length > 0 ? (
              <div className="car-grid">
                {filtered.map((car, i) => (
                  <CarCard key={car.id} car={car} index={i} />
                ))}
              </div>
            ) : (
              <div className="empty-state">
                <Search size={30} />
                <h3>Aucun véhicule trouvé</h3>
                <p>
                  Essayez de modifier vos filtres pour voir d'autres voitures.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}