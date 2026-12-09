import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  CarFront,
  Check,
  LayoutDashboard,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { money } from "../data";
import Auth from "./Auth";

const emptyForm = {
  name: "",
  brand: "",
  category: "Berline",
  price: "",
  transmission: "Automatique",
  fuel: "Essence",
  seats: 5,
  year: new Date().getFullYear(),
  image: "",
  tag: "Nouveau",
  available: true,
  description: "",
};

function getStatusClass(status) {
  if (status === "Confirmée") return "status-confirmed";
  if (status === "Annulée") return "status-cancelled";
  return "status-pending";
}

function formatBookedAt(booking) {
  const rawDate = booking.createdAt || booking.bookedAt;
  if (!rawDate) return null;

  const parsed = new Date(rawDate);
  if (Number.isNaN(parsed.getTime())) return null;

  return parsed.toLocaleString("fr-FR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function Admin({
  user,
  setUser,
  cars,
  setCars,
  bookings,
  setBookings,
}) {
  const [tab, setTab] = useState("overview");
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [notice, setNotice] = useState("");

  if (!user || user.role !== "admin") {
    return <Auth mode="login" setUser={setUser} />;
  }

  function resetForm() {
    setEditing(null);
    setForm(emptyForm);
  }

  function editCar(car) {
    setEditing(car.id);
    setForm({ ...car, price: String(car.price) });
    setTab("cars");
  }

  function saveCar(e) {
    e.preventDefault();
    const car = {
      ...form,
      id: editing === "new" ? Date.now() : editing,
      price: Number(form.price),
      seats: Number(form.seats),
      year: Number(form.year),
    };

    if (editing && editing !== "new") {
      setCars((prev) => prev.map((c) => (c.id === editing ? car : c)));
      setNotice("Véhicule modifié.");
    } else {
      setCars((prev) => [car, ...prev]);
      setNotice("Véhicule ajouté.");
    }

    resetForm();
  }

  function deleteCar(id) {
    if (window.confirm("Supprimer ce véhicule ?")) {
      setCars((prev) => prev.filter((c) => c.id !== id));
    }
  }

  function changeStatus(id, status) {
    setBookings((prev) =>
      prev.map((b) => (b.id === id ? { ...b, status } : b))
    );
  }

  const pending = bookings.filter((b) => b.status === "En attente").length;
  const confirmed = bookings.filter((b) => b.status === "Confirmée").length;

  return (
    <section className="admin-page container">
      <div className="admin-heading">
        <div>
          <span className="eyebrow">CENTRE DE CONTRÔLE</span>
          <h1>
            Administration <em>ManothCar.</em>
          </h1>
          <p>Gérez votre flotte et suivez les demandes de location.</p>
        </div>
        <span className="admin-badge">
          <ShieldCheck /> Administrateur
        </span>
      </div>

      <div className="admin-tabs">
        <button
          className={tab === "overview" ? "active" : ""}
          onClick={() => setTab("overview")}
        >
          <LayoutDashboard size={16} /> Vue générale
        </button>
        <button
          className={tab === "cars" ? "active" : ""}
          onClick={() => setTab("cars")}
        >
          <CarFront size={16} /> Véhicules
        </button>
        <button
          className={tab === "bookings" ? "active" : ""}
          onClick={() => setTab("bookings")}
        >
          <CalendarDays size={16} /> Réservations <b>{pending}</b>
        </button>
      </div>

      {tab === "overview" && (
        <>
          <div className="admin-stats">
            <div>
              <span>Véhicules</span>
              <strong>{cars.length}</strong>
              <small>Dans votre flotte</small>
            </div>
            <div>
              <span>Réservations</span>
              <strong>{bookings.length}</strong>
              <small>Toutes demandes</small>
            </div>
            <div>
              <span>À traiter</span>
              <strong>{pending}</strong>
              <small>En attente de réponse</small>
            </div>
            <div>
              <span>Confirmées</span>
              <strong>{confirmed}</strong>
              <small>Locations validées</small>
            </div>
          </div>

          <div className="admin-panel">
            <div className="panel-title">
              <div>
                <h2>Demandes récentes</h2>
                <p>Les dernières demandes de réservation reçues.</p>
              </div>
              <button className="text-link" onClick={() => setTab("bookings")}>
                Tout voir <ArrowRight size={15} />
              </button>
            </div>

            {bookings.length === 0 ? (
              <div className="empty-state compact">
                <CalendarDays />
                <p>Aucune réservation pour le moment.</p>
              </div>
            ) : (
              bookings.slice(0, 5).map((b) => {
                const bookedAtLabel = formatBookedAt(b);

                return (
                  <div className="admin-booking-line" key={b.id}>
                    <div>
                      <strong>{b.carName}</strong>
                      <small>
                        {b.customer} · {b.email}
                      </small>
                      <small>
                        Location : {b.start} → {b.end} · {b.days} jour(s)
                      </small>
                      {bookedAtLabel && (
                        <small>Réservée le {bookedAtLabel}</small>
                      )}
                      {b.status === "Annulée" && (
                        <small className="cancelled-notice">
                          Annulée par le client
                        </small>
                      )}
                    </div>
                    <strong>{money(b.total)}</strong>
                    <span className={`status ${getStatusClass(b.status)}`}>
                      {b.status}
                    </span>
                  </div>
                );
              })
            )}
          </div>
        </>
      )}

      {tab === "cars" && (
        <div className="admin-panel">
          <div className="panel-title">
            <div>
              <h2>
                {editing ? "Modifier le véhicule" : "Gestion des véhicules"}
              </h2>
              <p>Ajoutez, modifiez ou retirez un véhicule de votre catalogue.</p>
            </div>
            {!editing && (
              <button
                className="btn btn-gold"
                onClick={() => setEditing("new")}
              >
                <Plus size={16} /> Ajouter
              </button>
            )}
          </div>

          {editing && (
            <form className="car-admin-form" onSubmit={saveCar}>
              <div className="form-grid">
                <label>
                  Nom du véhicule
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                  />
                </label>
                <label>
                  Marque
                  <input
                    required
                    value={form.brand}
                    onChange={(e) =>
                      setForm({ ...form, brand: e.target.value })
                    }
                  />
                </label>
                <label>
                  Catégorie
                  <select
                    value={form.category}
                    onChange={(e) =>
                      setForm({ ...form, category: e.target.value })
                    }
                  >
                    <option>Berline</option>
                    <option>SUV</option>
                    <option>Compacte</option>
                  </select>
                </label>
                <label>
                  Prix / jour (DA)
                  <input
                    type="number"
                    required
                    min="1"
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                  />
                </label>
                <label>
                  Transmission
                  <select
                    value={form.transmission}
                    onChange={(e) =>
                      setForm({ ...form, transmission: e.target.value })
                    }
                  >
                    <option>Automatique</option>
                    <option>Manuelle</option>
                  </select>
                </label>
                <label>
                  Carburant
                  <select
                    value={form.fuel}
                    onChange={(e) => setForm({ ...form, fuel: e.target.value })}
                  >
                    <option>Essence</option>
                    <option>Diesel</option>
                    <option>Hybride</option>
                    <option>Électrique</option>
                  </select>
                </label>
                <label>
                  Nombre de places
                  <input
                    type="number"
                    min="1"
                    value={form.seats}
                    onChange={(e) =>
                      setForm({ ...form, seats: e.target.value })
                    }
                  />
                </label>
                <label>
                  Année
                  <input
                    type="number"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                  />
                </label>
                <label>
                  Disponibilité
                  <select
                    value={form.available ? "true" : "false"}
                    onChange={(e) =>
                      setForm({ ...form, available: e.target.value === "true" })
                    }
                  >
                    <option value="true">Disponible</option>
                    <option value="false">Indisponible</option>
                  </select>
                </label>
                <label className="wide">
                  URL de l'image
                  <input
                    value={form.image}
                    onChange={(e) =>
                      setForm({ ...form, image: e.target.value })
                    }
                    placeholder="https://..."
                  />
                </label>
                <label className="wide">
                  Description
                  <textarea
                    value={form.description}
                    onChange={(e) =>
                      setForm({ ...form, description: e.target.value })
                    }
                  />
                </label>
              </div>

              <div className="form-actions">
                <button
                  type="button"
                  className="btn btn-cancel"
                  onClick={resetForm}
                >
                  {" "}
                  Annuler{" "}
                </button>
                <button className="btn btn-gold" type="submit">
                  <Check size={16} /> Enregistrer
                </button>
              </div>
              {notice && <p className="success-message">{notice}</p>}
            </form>
          )}

          <div className="admin-car-list">
            {cars.map((c) => (
              <div className="admin-car-row" key={c.id}>
                <img src={c.image} alt="" />
                <div>
                  <strong>{c.name}</strong>
                  <small>
                    {c.brand} · {money(c.price)} / jour
                  </small>
                </div>
                <span
                  className={c.available ? "availability yes" : "availability no"}
                >
                  {c.available ? "Disponible" : "Indisponible"}
                </span>
                <button
                  className="icon-btn"
                  title="Modifier"
                  onClick={() => editCar(c)}
                >
                  <Pencil size={16} />
                </button>
                <button
                  className="icon-btn danger"
                  title="Supprimer"
                  onClick={() => deleteCar(c.id)}
                >
                  <Trash2 size={16} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "bookings" && (
        <div className="admin-panel">
          <div className="panel-title">
            <div>
              <h2>Toutes les réservations</h2>
              <p>Consultez les demandes et mettez à jour leur statut.</p>
            </div>
          </div>

          {bookings.length === 0 ? (
            <div className="empty-state compact">
              <CalendarDays />
              <p>Aucune demande reçue.</p>
            </div>
          ) : (
            bookings.map((b) => {
              const bookedAtLabel = formatBookedAt(b);

              return (
                <div className="admin-booking-line booking-admin" key={b.id}>
                  <div>
                    <strong>{b.carName}</strong>
                    <small>
                      {b.customer} · {b.email}
                    </small>
                    <small>
                      Location : {b.start} → {b.end} · {b.days} jour(s)
                    </small>
                    {bookedAtLabel && (
                      <small>Réservée le {bookedAtLabel}</small>
                    )}
                    {b.status === "Annulée" && (
                      <small className="cancelled-notice">
                        Annulée par le client
                      </small>
                    )}
                  </div>
                  <strong>{money(b.total)}</strong>
                  <select
                    value={b.status}
                    onChange={(e) => changeStatus(b.id, e.target.value)}
                  >
                    <option>En attente</option>
                    <option>Confirmée</option>
                    <option>Annulée</option>
                  </select>
                </div>
              );
            })
          )}
        </div>
      )}
    </section>
  );
}