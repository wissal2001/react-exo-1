function ProductDetail(props) {
    return (
        <div>
            <h2>{props.nom}</h2>
            <p>{props.description}</p>
            <p>Prix : {props.prix} €</p>
            <p>Quantité : {props.quantite}</p>
        </div>
    );
}

export default ProductDetail
