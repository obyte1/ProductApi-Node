
// const express = require('express');
// const mongoose = require('mongoose');
// const app = express();
// app.use(express.json()); //middleware to parse JSON bodies
// const Product = require('./Models/Product.model');

// app.listen(3000, () => {
//     console.log('Server is running on port 3000');
// });

// app.get('/', (req, res) => {
//     res.send('Hello, World!');
// });

// app.get('/api/products', async (req, res) => {
//     try {
//         const products = await Product.find({});
//         res.status(200).json(products);
//     } catch (error) {
//         console.error("Error fetching products:", error);
//         res.status(500).json("Error fetching products");
//     }
// });

// app.get('/api/products/:id', async (req, res) => {
//     try {
//         const product = await Product.findById(req.params.id);
//         res.status(200).json(product);
//     } catch (error) {
//         console.error("Error fetching product:", error);
//         res.status(500).json("Error fetching product");
//     }
// });

// app.put('/api/products/:id', async (req, res) => {
//     try {
//         const product = await Product.findByIdAndUpdate(req.params.id, req.body
//             , { new: true });
//         res.status(200).json(product);
//     } catch (error) {
//         console.error("Error updating product:", error);
//         res.status(500).json("Error updating product");
//     }
// });

// app.delete('/api/products/:id', async (req, res) => {
//     try {
//         await Product.findByIdAndDelete(req.params.id); 
//         res.status(200).json("Product deleted successfully");
//     } catch (error) {
//         console.error("Error deleting product:", error);
//         res.status(500).json("Error deleting product");
//     }
// });


// app.post('/api/products', async (req, res) => {
//     try {
//         const product = await Product.create(req.body);
//         res.status(200).json(product);

//     } catch (error) {
//         console.error("Error creating product:", error);
//         res.status(500).json("Error creating product");
//     }
// });


// mongoose.connect("mongodb://localhost:27017/ProductDB").then(() => {
//     console.log("Connected to the database");
// }).catch((err) => {
//     console.error("Database connection error:", err);
// });

