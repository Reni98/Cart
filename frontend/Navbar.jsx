import { useState } from "react";

function Navbar({
    cart,
    increase,
    decrease,
    clearCart,
    order
}) {

    const [open, setOpen] = useState(false);

    let total = 0;

    cart.forEach(item => {

        total += item.price * item.quantity;

    });

    return (
        <nav className="navbar">

            <h1>Webshop</h1>

            <div className="cart-box">

                <button
                    className="cart-btn"
                    onClick={() => setOpen(!open)}
                >

                    <i className="fa-solid fa-cart-shopping"></i>

                    <span>{cart.length}</span>

                </button>

                {
                    open && (

                        <div className="dropdown">

                            <h2>Kosár</h2>

                            {
                                cart.map(item => (

                                    <div
                                        className="dropdown-item"
                                        key={item.id}
                                    >

                                        <img
                                            src={item.image}
                                            alt={item.name}
                                        />

                                        <div className="item-info">

                                            <h4>{item.name}</h4>

                                            <p>{item.price} Ft</p>

                                            <p>
                                                Darab:
                                                {" "}
                                                {item.quantity}
                                            </p>

                                            <div className="quantity-buttons">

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

                                        </div>

                                    </div>

                                ))
                            }

                            <h3>
                                Fizetendő:
                                {" "}
                                {total}
                                {" "}
                                Ft
                            </h3>

                            <div className="cart-buttons">

                                <button
                                    className="order-btn"
                                    onClick={order}
                                >
                                    Rendelés
                                </button>

                                <button
                                    className="clear-btn"
                                    onClick={clearCart}
                                >
                                    Kosár ürítése
                                </button>

                            </div>

                        </div>

                    )
                }

            </div>

        </nav>
    );
}

export default Navbar;