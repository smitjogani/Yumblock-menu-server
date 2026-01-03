const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const https = require('https');

const apiKey = process.env.GEMINI_API_KEY;
const url = `https://generativelanguage.googleapis.com/v1beta/models?key=${apiKey}`;

https.get(url, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => {
        try {
            const json = JSON.parse(data);
            if (json.models) {
                console.log("Available Gemini Models:");
                const geminiModels = json.models.filter(m => m.name.includes('gemini'));
                if (geminiModels.length === 0) {
                    console.log("No Gemini models found. All models:", json.models.map(m => m.name));
                } else {
                    geminiModels.forEach(m => console.log(`- ${m.name}`));
                }
            } else {
                console.log("No models found or error:", json);
            }
        } catch (e) {
            console.log("Error parsing response:", data);
        }
    });
}).on('error', (e) => {
    console.error("Request error:", e);
});
