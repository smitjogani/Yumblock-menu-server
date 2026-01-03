const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../.env') });
const { GoogleGenerativeAI } = require("@google/generative-ai");

async function checkModel() {
    const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
    console.log("Testing gemini-2.0-flash...");

    try {
        const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
        const prompt = `
        You are a smart menu creator assistant. 
        Input: "Spicy chicken wings"
        Output format (STRICTLY JSON):
        {
            "title": "MenuItemTitle",
            "description": "Short appetizing description",
            "price": "10.00"
        }
      `;
        const result = await model.generateContent(prompt);
        const text = await result.response.text();
        console.log("Response Raw:", text);

        const jsonString = text.replace(/```json|```/g, '').trim();
        const json = JSON.parse(jsonString);
        console.log("Parsed JSON:", json);

    } catch (error) {
        console.error("gemini-2.0-flash failed:", error.message);
        if (error.response) console.error("Error details:", JSON.stringify(error.response));
    }
}

checkModel();
