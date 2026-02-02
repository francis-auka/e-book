const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
    bookId: {
        type: String,
        required: true
    },
    bookTitle: {
        type: String,
        required: true
    },
    price: {
        type: Number,
        required: true
    },
    customerPhone: {
        type: String,
        required: true
    },
    customerEmail: {
        type: String,
        required: false
    },
    status: {
        type: String,
        enum: ['pending', 'completed', 'failed'],
        default: 'pending'
    },
    mpesaCheckoutRequestID: {
        type: String,
        unique: true
    },
    mpesaMerchantRequestID: {
        type: String
    },
    mpesaReceiptNumber: {
        type: String
    },
    mpesaResultDesc: {
        type: String
    },
    failureReason: {
        type: String
    }
}, {
    timestamps: true
});

module.exports = mongoose.model('Order', orderSchema);
