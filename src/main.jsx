import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import React from "react";
import ReactDOM from "react-dom/client";

createRoot(document.getElementById('root')).render(
  <StrictMode>

    <App name="Wissal" />

  </StrictMode>,
)


const products = [
  { nom: "Orange", description: "Vive les vitamines", prix: 1.2, image: "https://www.swissfoodacademy.ch/wp-content/uploads/2022/12/Orange.png" },
  { nom: "Chocolat", description: "Du bon chocolat noir", prix: 5, image: "https://shouka-chamonix.fr/wp-content/uploads/2025/09/CHOCOLAT-ET-SANTE.png" },
  { nom: "Lentille", description: "Protéines végétales", prix: 3, image: "https://www.espace-musculation.com/uploads/2012/11/lentille.jpg" }
];

function Main() {
  const [products, setProducts] = useState([]);
  useEffect(() => {
    fetch("http://localhost:3001/get-products")
      .then(res => res.json())
      .then(data => setProducts(data))
      .catch(err => console.error("Erreur fetch :", err));
  }, []);

  return <App products={products} />;
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App products={products} />
  </React.StrictMode>
);