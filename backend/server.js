const express = require("express");
const cors = require("cors");
const db = require("./db");

const app = express();

app.use(cors());
app.use(express.json());


// TERMÉKEK
app.get("/products", (req, res) => {

    db.query("SELECT * FROM products", (err, results) => {

        if (err) {
            res.status(500).json(err);
        } else {
            res.json(results);
        }

    });

});


// KOSÁR LEKÉRÉSE
app.get("/cart", (req, res) => {

    const sql = `
    
        SELECT 
            cart.id,
            products.name,
            products.price,
            products.image,
            cart.quantity

        FROM cart

        JOIN products
        ON cart.product_id = products.id
    
    `;

    db.query(sql, (err, results) => {

        if (err) {
            res.status(500).json(err);
        } else {
            res.json(results);
        }

    });

});


// KOSÁRBA HELYEZÉS
app.post("/cart/add", (req, res) => {

    const { product_id } = req.body;

    const checkSql = `
        SELECT * FROM cart
        WHERE product_id = ?
    `;

    db.query(checkSql, [product_id], (err, results) => {

        if (results.length > 0) {

            const updateSql = `
                UPDATE cart
                SET quantity = quantity + 1
                WHERE product_id = ?
            `;

            db.query(updateSql, [product_id]);

        } else {

            const insertSql = `
                INSERT INTO cart(product_id, quantity)
                VALUES (?, 1)
            `;

            db.query(insertSql, [product_id]);

        }

        res.json({
            message: "Kosár frissítve"
        });

    });

});


// DARABSZÁM NÖVELÉS
app.put("/cart/increase/:id", (req, res) => {

    const id = req.params.id;

    const sql = `
    
        UPDATE cart
        SET quantity = quantity + 1
        WHERE id = ?
    
    `;

    db.query(sql, [id], () => {

        res.json({
            message: "Növelve"
        });

    });

});


// DARABSZÁM CSÖKKENTÉS
app.put("/cart/decrease/:id", (req, res) => {

    const id = req.params.id;

    const sql = `
    
        UPDATE cart
        SET quantity = quantity - 1
        WHERE id = ?
    
    `;

    db.query(sql, [id], () => {

        db.query(`
            DELETE FROM cart
            WHERE quantity <= 0
        `);

        res.json({
            message: "Csökkentve"
        });

    });

});


app.listen(3001, () => {

    console.log("A szerver fut");

});

app.delete("/cart/clear", (req, res) => {

    const sql = `
        DELETE FROM cart
    `;

    db.query(sql, (err) => {

        if (err) {

            res.status(500).json(err);

        } else {

            res.json({
                message: "Kosár kiürítve"
            });

        }

    });

});