export const initialCars = [
  {
    id: 1,
    name: "Renault Symbol",
    brand: "Renault",
    category: "Berline",
    price: 7500,
    transmission: "Manuelle",
    fuel: "Essence",
    seats: 5,
    year: 2022,
    image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1400&q=85",
    tag: "",
    available: true,
    description: "Une berline pratique et accessible, idéale pour vos déplacements quotidiens et vos trajets en Algérie."
  },
  {
    id: 2,
    name: "Dacia Stepway",
    brand: "Dacia",
    category: "SUV",
    price: 8500,
    transmission: "Manuelle",
    fuel: "Essence",
    seats: 5,
    year: 2022,
    image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1400&q=85",
    tag: "",
    available: true,
    description: "Un modèle polyvalent et confortable, adapté aussi bien à la ville qu'aux routes et escapades."
  },
  {
    id: 3,
    name: "Livan",
    brand: "Livan",
    category: "Compacte",
    price: 8500,
    transmission: "Automatique",
    fuel: "Essence",
    seats: 5,
    year: 2024,
    image: "https://images.unsplash.com/photo-1617814076367-b759c7d7e738?auto=format&fit=crop&w=1400&q=85",
    tag: "",
    available: true,
    description: "Pratique et maniable au quotidien, parfait pour circuler facilement en ville."
  },
  {
    id: 4,
    name: "Hyundai Kona",
    brand: "Hyundai",
    category: "SUV",
    price: 11000,
    transmission: "Automatique",
    fuel: "Essence",
    seats: 5,
    year: 2023,
    image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1400&q=85",
    tag: "",
    available: true,
    description: "Un SUV compact agréable à conduire, avec une bonne position de route et un confort régulier."
  },
  {
    id: 5,
    name: "Changan",
    brand: "Changan",
    category: "Berline",
    price: 9500,
    transmission: "Automatique",
    fuel: "Essence",
    seats: 5,
    year: 2024,
    image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?auto=format&fit=crop&w=1400&q=85",
    tag: "",
    available: true,
    description: "Confortable et spacieux pour vos trajets de tous les jours comme pour vos déplacements plus longs."
  },
  {
    id: 6,
    name: "Fiat Doblo",
    brand: "Fiat",
    category: "Utilitaire",
    price: 9000,
    transmission: "Manuelle",
    fuel: "Diesel",
    seats: 5,
    year: 2021,
    image: "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1400&q=85",
    tag: "",
    available: true,
    description: "Un véhicule spacieux et pratique pour transporter des bagages ou du matériel facilement."
  },
  {
    id: 7,
    name: "Clio 4",
    brand: "Renault",
    category: "Compacte",
    price: 7500,
    transmission: "Manuelle",
    fuel: "Essence",
    seats: 5,
    year: 2020,
    image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=85",
    tag: "",
    available: true,
    description: "Une citadine simple, économique et facile à garer pour tous les déplacements du quotidien."
  },
  {
    id: 8,
    name: "Kia K3",
    brand: "Kia",
    category: "Berline",
    price: 10500,
    transmission: "Automatique",
    fuel: "Essence",
    seats: 5,
    year: 2024,
    image: "https://images.unsplash.com/photo-1603584173870-7f23f117c6c1?auto=format&fit=crop&w=1400&q=85",
    tag: "",
    available: true,
    description: "Une conduite souple et un habitacle confortable pour vos trajets professionnels ou familiaux."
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

export const writeStore = (key, value) => localStorage.setItem(key, JSON.stringify(value));