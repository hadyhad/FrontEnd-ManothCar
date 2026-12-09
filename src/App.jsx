import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { initialCars, readStore, writeStore } from "./data";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import CarDetail from "./pages/CarDetail";
import Reservation from "./pages/Reservation";
import Auth from "./pages/Auth";
import ClientSpace from "./pages/ClientSpace";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

function ProtectedRoute({ user, allowedRole, children }) {
  if (!user) {
    return <Navigate to="/connexion" replace />;
  }

  if (allowedRole && user.role !== allowedRole) {
    return (
      <Navigate
        to={user.role === "admin" ? "/admin" : "/espace-client"}
        replace
      />
    );
  }

  return children;
}

function GuestOnlyRoute({ user, children }) {
  if (user) {
    return (
      <Navigate
        to={user.role === "admin" ? "/admin" : "/espace-client"}
        replace
      />
    );
  }

  return children;
}

export default function App() {
  const [cars, setCars] = useState(() => readStore("manoth_cars", initialCars));
  const [bookings, setBookings] = useState(() =>
    readStore("manoth_bookings", [])
  );
  const [user, setUser] = useState(() => readStore("manoth_user", null));

  useEffect(() => {
    writeStore("manoth_cars", cars)
  }, [cars]);

  useEffect(() => {
    writeStore("manoth_bookings", bookings)
  }, [bookings]);

  useEffect(() => {
    writeStore("manoth_user", user)
  }, [user]);

  return (
    <>
      <Header user={user} setUser={setUser} />
      <main>
        <Routes>
          <Route path="/" element={<Home cars={cars} />} />
          <Route path="/voitures" element={<Catalog cars={cars} />} />
          <Route
            path="/voitures/:id"
            element={
              <CarDetail cars={cars} user={user} setBookings={setBookings} />
            }
          />
          <Route
            path="/reservation/:id"
            element={
              <Reservation cars={cars} user={user} setBookings={setBookings} />
            }
          />
          <Route
            path="/connexion"
            element={
              <GuestOnlyRoute user={user}>
                <Auth mode="login" setUser={setUser} />
              </GuestOnlyRoute>
            }
          />
          <Route
            path="/inscription"
            element={
              <GuestOnlyRoute user={user}>
                <Auth mode="register" setUser={setUser} />
              </GuestOnlyRoute>
            }
          />
          <Route
            path="/espace-client"
            element={
              <ProtectedRoute user={user} allowedRole="client">
                <ClientSpace
                  user={user}
                  setUser={setUser}
                  bookings={bookings}
                  setBookings={setBookings}
                />
              </ProtectedRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <ProtectedRoute user={user} allowedRole="admin">
                <Admin
                  user={user}
                  setUser={setUser}
                  cars={cars}
                  setCars={setCars}
                  bookings={bookings}
                  setBookings={setBookings}
                />
              </ProtectedRoute>
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}