
const express = require("express");

const app = express();

const PORT = 3000;

app.use(express.json());

// Temporary product storage
let products = [];

let nextId = 1;

app.listen(PORT, () => {
    console.log("Server is running on port 3000");
});

app.post("/products", (req, res) => {

    const { name, price, description } = req.body;

    const newProduct = {
        id: nextId++,
        name: name,
        price: price,
        description: description
    };

    products.push(newProduct);

    res.status(201).json({
        message: "Product created successfully",
        product: newProduct
    });

});

app.get("/products", (req, res) => {
    res.status(200).json({
        message: "Products retrieved successfully",
        products
    });
});

app.get("/products/:id", (req, res) => {

    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    res.status(200).json({
        message: "Product retrieved successfully",
        product
    });

});


app.put("/products/:id", (req, res) => {

    const id = Number(req.params.id);

    const product = products.find(p => p.id === id);

    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    const { name, price, description } = req.body;

    if (name !== undefined) product.name = name;
    if (price !== undefined) product.price = price;
    if (description !== undefined) product.description = description;

    res.status(200).json({
        message: "Product updated successfully",
        product
    });

});

// DELETE a product
app.delete("/products/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const productIndex = products.findIndex(p => p.id === id);

    if (productIndex === -1) {
        return res.status(404).json({
            message: "Product not found"
        });
    }

    products.splice(productIndex, 1);

    res.json({
        message: "Product deleted successfully"
    });
});


// Start the server
app.listen(PORT, () => {
    console.log("Server is running on port 3000");
});
