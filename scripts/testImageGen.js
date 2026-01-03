const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const https = require('https');

const apiKey = process.env.GEMINI_API_KEY;

const generateImage = () => {
    // Correct Imagen API payload structure
    const postData = JSON.stringify({
        instances: [
            { prompt: "A delicious spicy burger, photorealistic, 4k" }
        ],
        parameters: {
            sampleCount: 1,
            aspectRatio: "1:1"
        }
    });

    const options = {
        hostname: 'generativelanguage.googleapis.com',
        path: '/v1beta/models/imagen-3.0-generate-001:predict?key=' + apiKey,
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'Content-Length': Buffer.byteLength(postData)
        }
    };

    const req = https.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => { data += chunk; });
        res.on('end', () => {
            console.log("Status Code:", res.statusCode);
            console.log("Response Preview:", data.substring(0, 200));
            // If success, data usually contains { predictions: [ { bytesBase64Encoded: "..." } ] }
        });
    });

    req.on('error', (e) => {
        console.error(`Problem with request: ${e.message}`);
    });

    req.write(postData);
    req.end();
};

generateImage();
