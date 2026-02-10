const express = require("express");
const cors = require("cors");
const app = express();
const PORT = 3001;

app.use(cors());

const products = [
    { nom: "Orange", description: "Vive les vitamines", prix: 1.2, image: "https://via.placeholder.com/100" },
    { nom: "Chocolat", description: "Du bon chocolat noir", prix: 5, image: "https://via.placeholder.com/100" },
    { nom: "Lentille", description: "Protéines végétales", prix: 3, image: "https://via.placeholder.com/100" }
];

app.get("/get-products", (req, res) => {
    res.json(products);
});

app.listen(PORT, () => console.log(`Server running on http://localhost:3001`));
