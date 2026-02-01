const { readData, writeData } = require('../utils/fileHandler');
const { v4: uuidv4 } = require('uuid');

const getAllProducts = async (req, res) => {
    const products = await readData();
    res.json(products);
};

const getProductById = async (req, res) => {
    const products = await readData();
    const product = products.find(p => p.id === req.params.id);
    if (!product) {
        return res.status(404).json({ message: 'Product not found' });
    }
    res.json(product);
};

const createProduct = async (req, res) => {
    const { name, price, description } = req.body;
    if (!name || !price) {
        return res.status(400).json({ message: 'Name and price are required' });
    }

    const products = await readData();
    const newProduct = {
        id: uuidv4(),
        name,
        price,
        description: description || ''
    };
    products.push(newProduct);
    await writeData(products);
    res.status(201).json(newProduct);
};

const updateProduct = async (req, res) => {
    const { name, price, description } = req.body;
    const products = await readData();
    const index = products.findIndex(p => p.id === req.params.id);

    if (index === -1) {
        return res.status(404).json({ message: 'Product not found' });
    }

    const updatedProduct = {
        ...products[index],
        name: name || products[index].name,
        price: price || products[index].price,
        description: description || products[index].description
    };

    products[index] = updatedProduct;
    await writeData(products);
    res.json(updatedProduct);
};

const deleteProduct = async (req, res) => {
    const products = await readData();
    const newProducts = products.filter(p => p.id !== req.params.id);

    if (products.length === newProducts.length) {
        return res.status(404).json({ message: 'Product not found' });
    }

    await writeData(newProducts);
    res.json({ message: 'Product deleted successfully' });
};

module.exports = {
    getAllProducts,
    getProductById,
    createProduct,
    updateProduct,
    deleteProduct
};
