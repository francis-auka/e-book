const Order = require('../models/Order');

exports.handleCallback = async (req, res) => {
    try {
        const { Body } = req.body;

        if (!Body || !Body.stkCallback) {
            console.log('Invalid callback body:', req.body);
            return res.status(400).send('Invalid callback');
        }

        const { CheckoutRequestID, ResultCode, ResultDesc, CallbackMetadata } = Body.stkCallback;

        console.log(`Received M-Pesa Callback for ${CheckoutRequestID}: Code ${ResultCode}, ${ResultDesc}`);

        const order = await Order.findOne({ mpesaCheckoutRequestID: CheckoutRequestID });

        if (!order) {
            console.error(`Order not found for CheckoutRequestID: ${CheckoutRequestID}`);
            return res.status(404).send('Order not found');
        }

        // Check if already processed (Idempotency)
        if (order.status !== 'pending') {
            console.log(`Order ${order._id} already processed. Status: ${order.status}`);
            return res.status(200).send('Already processed');
        }

        if (ResultCode === 0) {
            // Success
            let receiptNumber = '';
            const items = CallbackMetadata?.Item || [];

            const receiptItem = items.find(item => item.Name === 'MpesaReceiptNumber');
            if (receiptItem) receiptNumber = receiptItem.Value;

            order.status = 'completed';
            order.mpesaReceiptNumber = receiptNumber;
            order.mpesaResultDesc = ResultDesc;
            await order.save();

            console.log(`Order ${order._id} completed successfully. Receipt: ${receiptNumber}`);
        } else {
            // Failed/Cancelled
            order.status = 'failed';
            order.failureReason = ResultDesc;
            order.mpesaResultDesc = ResultDesc;
            await order.save();

            console.log(`Order ${order._id} failed. Reason: ${ResultDesc}`);
        }

        res.status(200).send('Callback received');

    } catch (error) {
        console.error('Callback Error:', error);
        res.status(500).send('Server Error');
    }
};
