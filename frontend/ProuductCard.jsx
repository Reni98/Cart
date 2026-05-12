function ProductCard({ product, addToCart }) {

    return (
        <div className="card">

            <img
                src={product.image}
                alt={product.name}
            />

            <h2>{product.name}</h2>

            <p>{product.price} Ft</p>

            <button
                onClick={() => addToCart(product.id)}
            >

                <i className="fa-solid fa-cart-arrow-down"></i>

            </button>

        </div>
    );
}

export default ProductCard;