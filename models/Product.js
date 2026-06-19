const mongoose = require('mongoose');
const deleteLogger = require('../middleware/deleteLogger');

const productSchema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    category: {
        type: String,
        required: true
    },

    quantity: {
        type: Number,
        required: true,
        default: 0
    },

    price: {
        type: Number,
        required: true
    }

}, {
    timestamps: true
});


productSchema.post(
    'findOneAndDelete',
    async function(doc) {

        await deleteLogger(doc, 'Product');
    }
);

module.exports =
    mongoose.model('Product', productSchema);