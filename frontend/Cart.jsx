function Cart({ cart, increase, decrease }) {

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

    });

    return (
        <div className="cart">

            <h2>Kosár</h2>

            {
                cart.map(item => (

                    <div className="cart-item" key={item.id}>

                        <h3>{item.name}</h3>

                        <p>{item.price} Ft</p>

                        <p>Darab: {item.quantity}</p>

                        <button
                            onClick={() => increase(item.id)}
                        >
                            +
                        </button>

                        <button
                            onClick={() => decrease(item.id)}
                        >
                            -
                        </button>

                    </div>

                ))
            }

            <h2>Fizetendő: {total} Ft</h2>

        </div>
    );
}

export default Cart;