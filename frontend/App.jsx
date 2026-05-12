import { useEffect, useState } from "react";
import ProductCard from "./ProuductCard";
import Navbar from "./Navbar";
import "./App.css";

function App() {

    const [products, setProducts] = useState([]);
    const [cart, setCart] = useState([]);

    useEffect(() => {

        loadProducts();
        loadCart();

    }, []);


    // TERMÉKEK BETÖLTÉSE
    function loadProducts() {

        fetch("http://localhost:3001/products")
            .then(res => res.json())
            .then(data => setProducts(data));

    }


    // KOSÁR BETÖLTÉSE
    function loadCart() {

        fetch("http://localhost:3001/cart")
            .then(res => res.json())
            .then(data => setCart(data));

    }


    // KOSÁRBA HELYEZÉS
    function addToCart(id) {

        fetch("http://localhost:3001/cart/add", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                product_id: id
            })

        })
        .then(() => {

            loadCart();

        });

    }


    // DARABSZÁM NÖVELÉSE
    function increase(id) {

        fetch(`http://localhost:3001/cart/increase/${id}`, {

            method: "PUT"

        })
        .then(() => {

            loadCart();

        });

    }


    // DARABSZÁM CSÖKKENTÉSE
    function decrease(id) {

        fetch(`http://localhost:3001/cart/decrease/${id}`, {

            method: "PUT"

        })
        .then(() => {

            loadCart();

        });

    }


    // KOSÁR ÜRÍTÉSE
    function clearCart() {

        fetch("http://localhost:3001/cart/clear", {

            method: "DELETE"

        })
        .then(() => {

            setCart([]);

        });

    }


    // RENDELÉS
    function order() {

        alert("Köszönjük a rendelést!");

        fetch("http://localhost:3001/cart/clear", {

            method: "DELETE"

        })
        .then(() => {

            setCart([]);

        });

    }


    return (
        <div>

            <Navbar
                cart={cart}
                increase={increase}
                decrease={decrease}
                clearCart={clearCart}
                order={order}
            />

            <div className="products">

                {
                    products.map(product => (

                        <ProductCard
                            key={product.id}
                            product={product}
                            addToCart={addToCart}
                        />

                    ))
                }

            </div>

        </div>
    );
}

export default App;