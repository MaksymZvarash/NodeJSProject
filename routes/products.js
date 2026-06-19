const express = require('express');

const router = express.Router();

const Product =
    require('../models/Product');


// GET всі товари

router.get('/', async (
    req,
    res
) => {

    try {

        const products =
            await Product.find();

        res.json(products);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
});


// GET пошук

router.get('/search', async (
    req,
    res
) => {

    try {

        const {
            name,
            category
        } = req.query;

        const filter = {};

        if (name) {

            filter.name = {
                $regex: name,
                $options: 'i'
            };
        }

        if (category) {

            filter.category = {
                $regex: category,
                $options: 'i'
            };
        }

        const products =
            await Product.find(filter);

        res.json(products);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
});


// POST

router.post('/', async (
    req,
    res
) => {

    try {

        const product =
            new Product(req.body);

        await product.save();

        res.status(201).json(product);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
});


// PUT

router.put('/:id', async (
    req,
    res
) => {

    try {

        const product =
            await Product.findByIdAndUpdate(

                req.params.id,

                req.body,

                {
                    new: true
                }

            );

        res.json(product);

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
});


// DELETE

router.delete('/:id', async (
    req,
    res
) => {

    try {

        const deleted =
            await Product.findOneAndDelete({
                _id: req.params.id
            });

        if (!deleted) {

            return res.status(404).json({
                error:
                    'Product not found'
            });
        }

        res.json({
            message:
                'Product deleted'
        });

    } catch (error) {

        res.status(500).json({
            error: error.message
        });

    }
});

module.exports = router;