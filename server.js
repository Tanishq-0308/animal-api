// server.js
// Run: npm install express && node server.js
// Then open http://localhost:3000/api/animals in your browser

const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Pretty-print JSON so it's readable in the browser
app.set("json spaces", 2);

const animals = [
  {
    id: 1,
    name: "African Elephant",
    scientificName: "Loxodonta africana",
    description:
      "The largest land animal on Earth, known for its long trunk, large ears and strong social bonds within family herds.",
    habitat: "Savannas, forests and grasslands of sub-Saharan Africa",
    diet: "Herbivore",
    averageLifespanYears: 65,
    averageWeightKg: 6000,
    conservationStatus: "Endangered",
    funFact: "Elephants can recognize themselves in a mirror.",
  },
  {
    id: 2,
    name: "Bengal Tiger",
    scientificName: "Panthera tigris tigris",
    description:
      "A powerful big cat with a distinctive orange coat and black stripes, and a solitary, territorial hunter.",
    habitat: "Tropical forests, mangroves and grasslands of South Asia",
    diet: "Carnivore",
    averageLifespanYears: 15,
    averageWeightKg: 220,
    conservationStatus: "Endangered",
    funFact: "No two tigers have the same stripe pattern.",
  },
  {
    id: 3,
    name: "Emperor Penguin",
    scientificName: "Aptenodytes forsteri",
    description:
      "The tallest and heaviest penguin species, famous for breeding during the harsh Antarctic winter.",
    habitat: "Antarctic sea ice and surrounding waters",
    diet: "Carnivore (fish, krill, squid)",
    averageLifespanYears: 20,
    averageWeightKg: 30,
    conservationStatus: "Near Threatened",
    funFact: "Males keep the egg warm on their feet for about two months without eating.",
  },
  {
    id: 4,
    name: "Red Kangaroo",
    scientificName: "Osphranter rufus",
    description:
      "The largest marsupial, able to hop at high speeds using its strong hind legs and balancing tail.",
    habitat: "Deserts and open grasslands of Australia",
    diet: "Herbivore",
    averageLifespanYears: 22,
    averageWeightKg: 85,
    conservationStatus: "Least Concern",
    funFact: "A red kangaroo can cover about 8 meters in a single leap.",
  },
  {
    id: 5,
    name: "Bottlenose Dolphin",
    scientificName: "Tursiops truncatus",
    description:
      "A highly intelligent marine mammal that lives in social groups called pods and communicates with clicks and whistles.",
    habitat: "Warm and temperate oceans worldwide",
    diet: "Carnivore (fish, squid)",
    averageLifespanYears: 40,
    averageWeightKg: 300,
    conservationStatus: "Least Concern",
    funFact: "Each dolphin has a signature whistle that works like a name.",
  },
  {
    id: 6,
    name: "Giant Panda",
    scientificName: "Ailuropoda melanoleuca",
    description:
      "A black-and-white bear native to China that spends most of its day eating bamboo.",
    habitat: "Mountain bamboo forests of central China",
    diet: "Herbivore (mostly bamboo)",
    averageLifespanYears: 20,
    averageWeightKg: 100,
    conservationStatus: "Vulnerable",
    funFact: "Pandas can eat 12–38 kg of bamboo a day.",
  },
];

// Home route – lists available endpoints
app.get("/", (req, res) => {
  res.json({
    message: "Welcome to the Animal API 🐾",
    endpoints: {
      allAnimals: "/api/animals",
      animalById: "/api/animals/:id",
      searchByName: "/api/animals?name=tiger",
      filterByDiet: "/api/animals?diet=herbivore",
    },
  });
});

// Get all animals (with optional ?name= and ?diet= filters)
app.get("/api/animals", (req, res) => {
  let result = animals;
  const { name, diet } = req.query;

  if (name) {
    result = result.filter((a) =>
      a.name.toLowerCase().includes(name.toLowerCase())
    );
  }
  if (diet) {
    result = result.filter((a) =>
      a.diet.toLowerCase().includes(diet.toLowerCase())
    );
  }

  res.json({ count: result.length, data: result });
});

// Get one animal by id
app.get("/api/animals/:id", (req, res) => {
  const animal = animals.find((a) => a.id === Number(req.params.id));
  if (!animal) {
    return res.status(404).json({ error: "Animal not found" });
  }
  res.json(animal);
});

// Fallback for unknown routes
app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.listen(PORT, () => {
  console.log(`Animal API running at http://localhost:${PORT}`);
});