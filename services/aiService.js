const { GoogleGenerativeAI } = require("@google/generative-ai");
const logger = require('../logging/logger');
const fs = require('fs');
const path = require('path');
const https = require('https');

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const generateWithRetry = async (model, prompt, retries = 3) => {
    for (let i = 0; i < retries; i++) {
        try {
            const result = await model.generateContent(prompt);
            return await result.response;
        } catch (error) {
            if ((error.status === 429 || error.message.includes('429') || error.status === 503) && i < retries - 1) {
                let waitTime = 2000 * Math.pow(2, i);
                const match = error.message.match(/retry in ([\d\.]+)s/);
                if (match) {
                    waitTime = Math.ceil(parseFloat(match[1]) * 1000) + 1000;
                }
                logger.warn(`Gemini AI Rate Limited. Retrying in ${waitTime}ms... (Attempt ${i + 1}/${retries})`);
                await sleep(waitTime);
                continue;
            }
            throw error;
        }
    }
};

const generateMenuDetails = async (inputConfig) => {
    try {
        const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
        const prompt = `
        You are a smart menu creator assistant. 
        Based on the informal description provided below, generate a professional menu item title, a mouth-watering description, a suggested price (in INR, e.g. 250), and a single keyword for finding an image (e.g. "burger", "pizza", "curry", "pasta").
        
        Input: "${inputConfig}"
        
        Output format (STRICTLY JSON):
        {
            "title": "MenuItemTitle",
            "description": "Short appetizing description",
            "price": "250",
            "imageKeyword": "burger"
        }
        `;

        const response = await generateWithRetry(model, prompt);
        const text = response.text();
        const jsonString = text.replace(/```json|```/g, '').trim();
        const parsedData = JSON.parse(jsonString);

        // Enhance: If keyword provided, use it to improve image generation later or pass it.
        // The controller sends 'text' (input) to 'generateMenuDetails', then the client uses the returned 'description' for image generation.
        // Actually, let's inject the keyword into the description if it's very specific, OR better yet,
        // let's return it so the client asks for an image of *that keyword*.

        // But to avoid breaking changes in frontend logic which sends 'description',
        // we will just return it. The frontend uses `data.description`.

        return parsedData;
    } catch (error) {
        logger.error(`Gemini AI service error: ${error.message}`);
        throw new Error(error.message || 'Failed to generate menu details from AI');
    }
};

const generateImage = async (description) => {
    try {
        // Pollinations.ai is currently undergoing maintenance/upgrades.
        // We will use a robust Keyword Matching system to guarantee high-quality Unsplash images.
        // This is preferred for demos to avoid "Broken Image" or "System Update" text.

        const lowerDesc = description.toLowerCase();
        let imageId = 'photo-1546069901-ba9599a7e63c'; // Default Bowl

        // Extensive Food Mapping
        const foodMap = {
            'pizza': 'photo-1513104890138-7c749659a591',
            'burger': 'photo-1568901346375-23c9450c58cd',
            'pasta': 'photo-1473093295043-cdd812d0e601',
            'spaghetti': 'photo-1551892374-ecf8754cf8b0',
            'sushi': 'photo-1579871494447-9811cf80d66c',
            'curry': 'photo-1631296243543-96b6e6807856',
            'chicken': 'photo-1626082927389-6cd097cdc6ec',
            'steak': 'photo-1600891964092-4316c288032e',
            'beef': 'photo-1600891964092-4316c288032e',
            'fish': 'photo-1519708227418-c8fd9a3a2749',
            'seafood': 'photo-1565557623262-b51c2513a641',
            'taco': 'photo-1551504734-5ee1c4a1479b',
            'mexican': 'photo-1551504734-5ee1c4a1479b',
            'sandwich': 'photo-1528735602780-2552fd46c7af',
            'dessert': 'photo-1563729768640-1e5b2239ad00',
            'cake': 'photo-1578985545062-69928b1d9587',
            'ice cream': 'photo-1497034825429-c343d7c6a68f',
            'coffee': 'photo-1497935586351-b67a49e012bf',
            'tea': 'photo-1544787219-7f47ccb76574',
            'soup': 'photo-1547592166-23ac45744acd',
            'noodle': 'photo-1569718212165-3a8278d5f624',
            'rice': 'photo-1512058564366-18510be2db19',
            'biryani': 'photo-1633945274405-b6c8069047b0'
        };

        for (const [key, id] of Object.entries(foodMap)) {
            if (lowerDesc.includes(key)) {
                imageId = id;
                break;
            }
        }

        const url = `https://images.unsplash.com/${imageId}?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80`;
        return { url };

    } catch (error) {
        logger.warn(`Image generation failed, falling back to placeholder. Error: ${error.message}`);
        return { url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?ixlib=rb-1.2.1&auto=format&fit=crop&w=800&q=80' };
    }
};

// No longer using tryImagenGeneration directly


module.exports = {
    generateMenuDetails,
    generateImage
};

