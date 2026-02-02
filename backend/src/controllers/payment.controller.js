const axios = require('axios');
const Order = require('../models/Order');
const mpesaService = require('../config/mpesa');

exports.initiatePay = async (req, res) => {
    try {
        const { phone, amount, bookId, bookTitle, email } = req.body;

        if (!phone || !amount || !bookId) {
            return res.status(400).json({ message: 'Missing required fields' });
        }

        // Format phone number to 254XXXXXXXXX
        let formattedPhone = phone.replace('+', '').replace('0', '254');
        if (formattedPhone.startsWith('254') && formattedPhone.length === 12) {
            // Already correct
        } else if (phone.startsWith('0')) {
            formattedPhone = '254' + phone.substring(1);
        }

        // Get stats from M-Pesa
        const accessToken = await mpesaService.getAccessToken();
        const timestamp = mpesaService.getTimestamp();
        const password = mpesaService.getPassword(timestamp);

        const stkPushUrl = `${mpesaService.baseUrl}/mpesa/stkpush/v1/processrequest`;

        const requestBody = {
            BusinessShortCode: mpesaService.shortCode,
            Password: password,
            Timestamp: timestamp,
            TransactionType: 'CustomerPayBillOnline',
            Amount: Math.floor(amount), // Ensure integer
            PartyA: formattedPhone,
            PartyB: mpesaService.shortCode,
            PhoneNumber: formattedPhone,
            CallBackURL: mpesaService.callbackUrl,
            AccountReference: `Book-${bookId}`,
            TransactionDesc: `Purchase of ${bookTitle}`
        };

        const { data } = await axios.post(stkPushUrl, requestBody, {
            headers: {
                Authorization: `Bearer ${accessToken}`
            }
        });

        // Create Order
        const order = await Order.create({
            bookId,
            bookTitle,
            price: amount,
            customerPhone: formattedPhone,
            customerEmail: email,
            mpesaCheckoutRequestID: data.CheckoutRequestID,
            mpesaMerchantRequestID: data.MerchantRequestID,
            status: 'pending'
        });

        res.status(200).json({
            message: 'STK Push initiated successfully',
            checkoutRequestID: data.CheckoutRequestID,
            orderId: order._id
        });

    } catch (error) {
        console.error('STK Push Error:', error.response?.data || error.message);
        res.status(500).json({
            message: 'Failed to initiate payment',
            error: error.response?.data?.errorMessage || error.message
        });
    }
};

exports.getPaymentStatus = async (req, res) => {
    try {
        const { orderId } = req.params;
        const order = await Order.findById(orderId);

        if (!order) {
            return res.status(404).json({ message: 'Order not found' });
        }

        res.status(200).json({
            status: order.status,
            receipt: order.mpesaReceiptNumber
        });

    } catch (error) {
        console.error('Check Status Error:', error);
        res.status(500).json({ message: 'Server error' });
    }
};
