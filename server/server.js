const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

const products = require("./products.json");

// Get all products
app.get("/products", (req, res) => {
  res.json(products);
});

// Get recommendations (same category)
app.get("/recommend/:category", (req, res) => {
  const category = req.params.category;
  const filtered = products.filter(p => p.category === category);
  res.json(filtered);
});

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));