const express = require('express');
const router = express.Router();
const MenuItem = require('../models/MenuItem');

// GET all items
router.get('/', async (req, res) => {
    try {
        const items = await MenuItem.find().sort({ createdAt: -1 });
        res.json(items);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// POST new item
router.post('/', async (req, res) => {
    const { title, description, price, imageUrl } = req.body;

    const menuItem = new MenuItem({
        title,
        description,
        price,
        imageUrl
    });

    try {
        const newItem = await menuItem.save();
        res.status(201).json(newItem);
    } catch (err) {
        console.error(err);
        res.status(400).json({ message: err.message });
    }
});

module.exports = router;
