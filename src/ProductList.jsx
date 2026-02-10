import React from "react";
import ProductPreview from "./ProductPreview.jsx";

function ProductList({ products }) {
    return (
        <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
            {products.map((p, index) => (
                <ProductPreview
                    key={index}
                    nom={p.nom}
                    description={p.description}
                    prix={p.prix}
                    image={p.image}
                />
            ))}
        </div>
    );
}

export default ProductList;
