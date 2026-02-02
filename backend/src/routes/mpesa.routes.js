const express = require('express');
const router = express.Router();
const { handleCallback } = require('../controllers/mpesa.controller');

router.post('/callback', handleCallback);

module.exports = router;
