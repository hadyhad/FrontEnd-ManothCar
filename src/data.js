export const initialCars = [
  {
    id: 1, name: "Mercedes-Benz CLA 200", brand: "Mercedes-Benz", category: "Berline",
    price: 14500, transmission: "Automatique", fuel: "Essence", seats: 5, year: 2024,
    image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1400&q=85",
    tag: "Premium", available: true, description: "Une silhouette élégante, un intérieur raffiné et une conduite qui transforme chaque trajet en expérience."
  },
  {
    id: 2, name: "Audi A3 Sportback", brand: "Audi", category: "Berline",
    price: 12500, transmission: "Automatique", fuel: "Essence", seats: 5, year: 2023,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1400&q=85",
    tag: "Populaire", available: true, description: "Compacte, dynamique et confortable. Le choix idéal pour circuler en ville avec style."
  },
  {
    id: 3, name: "Volkswagen Golf 8", brand: "Volkswagen", category: "Compacte",
    price: 9500, transmission: "Manuelle", fuel: "Essence", seats: 5, year: 2023,
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1400&q=85",
    tag: "Bon choix", available: true, description: "Polyvalente et agréable à conduire, elle accompagne aussi bien les trajets quotidiens que les escapades."
  },
  {
    id: 4, name: "Jetour X70 Plus", brand: "Jetour", category: "SUV",
    price: 16000, transmission: "Automatique", fuel: "Essence", seats: 7, year: 2024,
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1400&q=85",
    tag: "Famille", available: true, description: "De l'espace pour toute la famille, une position de conduite surélevée et un confort généreux."
  },
  {
    id: 5, name: "GAC GS3 Emzoom", brand: "GAC", category: "SUV",
    price: 13500, transmission: "Automatique", fuel: "Essence", seats: 5, year: 2024,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1400&q=85",
    tag: "Nouveau", available: true, description: "Un SUV moderne au caractère affirmé, pensé pour les déplacements urbains et les longs parcours."
  },
  {
    id: 6, name: "Renault Symbol", brand: "Renault", category: "Berline",
    price: 7500, transmission: "Manuelle", fuel: "Essence", seats: 5, year: 2022,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1400&q=85",
    tag: "Économique", available: true, description: "Une berline pratique et accessible, parfaite pour vos déplacements et vos séjours en Algérie."
  },
  {
    id: 7, name: "Livan X3 Pro", brand: "Livan", category: "SUV",
    price: 11000, transmission: "Automatique", fuel: "Essence", seats: 5, year: 2024,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1400&q=85",
    tag: "Confort", available: true, description: "Un SUV compact avec un bel espace intérieur et les équipements essentiels pour voyager sereinement."
  },
  {
    id: 8, name: "Audi A4", brand: "Audi", category: "Berline",
    price: 17000, transmission: "Automatique", fuel: "Diesel", seats: 5, year: 2023,
    image: "https://images.unsplash.com/photo-1603584173870-7f23f117c6c1?auto=format&fit=crop&w=1400&q=85",
    tag: "Prestige", available: false, description: "Une routière raffinée, confortable et silencieuse pour les déplacements qui comptent."
  }
];

export const money = (value) =>
  new Intl.NumberFormat("fr-DZ", { maximumFractionDigits: 0 }).format(value) + " DA";

export const readStore = (key, fallback) => {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
};

export const writeStore = (key, value) => localStorage.setItem(key, JSON.stringify(value))



