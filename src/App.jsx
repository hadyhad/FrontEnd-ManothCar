import { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import { initialCars, readStore, writeStore } from "./data";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import Catalog from "./pages/Catalog";
import CarDetail from "./pages/CarDetail";
import Auth from "./pages/Auth";
import ClientSpace from "./pages/ClientSpace";
import Admin from "./pages/Admin";
import NotFound from "./pages/NotFound";

export default function App() {
  const [cars, setCars] = useState(() => readStore("manoth_cars", initialCars));
  const [bookings, setBookings] = useState(() =>
    readStore("manoth_bookings", [])
  );
  const [user, setUser] = useState(() => readStore("manoth_user", null));

  useEffect(() => {
    writeStore("manoth_cars", cars);
  }, [cars]);

  useEffect(() => {
    writeStore("manoth_bookings", bookings);
  }, [bookings]);

  useEffect(() => {
    writeStore("manoth_user", user);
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
            path="/connexion"
            element={<Auth mode="login" setUser={setUser} />}
          />
          <Route
            path="/inscription"
            element={<Auth mode="register" setUser={setUser} />}
          />
          <Route
            path="/espace-client"
            element={
              <ClientSpace user={user} setUser={setUser} bookings={bookings} />
            }
          />
          <Route
            path="/admin"
            element={
              <Admin
                user={user}
                setUser={setUser}
                cars={cars}
                setCars={setCars}
                bookings={bookings}
                setBookings={setBookings}
              />
            }
          />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}