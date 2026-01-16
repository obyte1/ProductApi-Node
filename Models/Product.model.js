const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
    name: {
        type: String, required: [
            true, 'Product name is required'
        ]
    },

    price: {
        type: Number, required:
            [true, 'Product price is required']
    },

    description: { type: String, required: false },

    Createdby: {
        type: String, required:
            [true, 'Createdby is required']
    },
    imageUrl: { type: String, required: false }

},
    {
        timestamps: true
    }

);

const Product = mongoose.model('Product', productSchema);
module.exports = Product;