import React from "react";

function ProductPreview({ nom, description, prix, image }) {
    return (
        <div style={{ border: "1px solid gray", padding: "10px", width: "150px" }}>
            <h3>{nom}</h3>
            <p>{description}</p>
            {prix && <p>Prix : {prix} €</p>}
            {image && <img src={image} alt={nom} style={{ width: "100px" }} />}
        </div>
    );
}

export default ProductPreview;
