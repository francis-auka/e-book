const axios = require('axios');

class MpesaService {
    constructor() {
        this.consumerKey = process.env.MPESA_CONSUMER_KEY;
        this.consumerSecret = process.env.MPESA_CONSUMER_SECRET;
        this.shortCode = process.env.MPESA_SHORTCODE;
        this.passKey = process.env.MPESA_PASSKEY;
        this.baseUrl = 'https://sandbox.safaricom.co.ke';
        this.callbackUrl = process.env.MPESA_CALLBACK_URL;
    }

    async getAccessToken() {
        try {
            const auth = Buffer.from(`${this.consumerKey}:${this.consumerSecret}`).toString('base64');
            const response = await axios.get(
                `${this.baseUrl}/oauth/v1/generate?grant_type=client_credentials`,
                {
                    headers: {
                        Authorization: `Basic ${auth}`,
                    },
                }
            );
            return response.data.access_token;
        } catch (error) {
            console.error('M-Pesa Access Token Error:', error.response?.data || error.message);
            throw new Error('Failed to get M-Pesa access token');
        }
    }

    getTimestamp() {
        const date = new Date();
        const YYYY = date.getFullYear().toString();
        const MM = (date.getMonth() + 1).toString().padStart(2, '0');
        const DD = date.getDate().toString().padStart(2, '0');
        const HH = date.getHours().toString().padStart(2, '0');
        const mm = date.getMinutes().toString().padStart(2, '0');
        const ss = date.getSeconds().toString().padStart(2, '0');
        return `${YYYY}${MM}${DD}${HH}${mm}${ss}`;
    }

    getPassword(timestamp) {
        return Buffer.from(`${this.shortCode}${this.passKey}${timestamp}`).toString('base64');
    }
}

module.exports = new MpesaService();
