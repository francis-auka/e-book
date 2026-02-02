const express = require('express');
const router = express.Router();
const { initiatePay, getPaymentStatus } = require('../controllers/payment.controller');

router.post('/pay', initiatePay);
router.get('/payment-status/:orderId', getPaymentStatus);

module.exports = router;
