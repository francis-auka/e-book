const mongoose = require('mongoose');
require('dotenv').config();

const uri = process.env.MONGODB_URI;

console.log('--- MongoDB Connection Test ---');
console.log(`URI loaded: ${uri ? 'Yes' : 'No'}`);
if (uri) {
    // Mask credentials for display
    const masked = uri.replace(/\/\/([^:]+):([^@]+)@/, '//***:***@');
    console.log(`URI Structure: ${masked}`);
}

mongoose.connect(uri)
    .then(() => {
        console.log('SUCCESS: Connected to MongoDB!');
        process.exit(0);
    })
    .catch((err) => {
        console.error('FAILURE: Connection failed');
        console.error('Error Name:', err.name);
        console.error('Error Message:', err.message);
        console.error('Error Code:', err.code);
        console.error('Error CodeName:', err.codeName);
        process.exit(1);
    });
