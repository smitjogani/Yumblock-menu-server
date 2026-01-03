# 🧠 YumBlock Server (Backend)

The **YumBlock Server** is the robust backend powering the Smart Menu Creator. It handles AI content generation via **Google Gemini**, manages database operations with **MongoDB**, and provides REST APIs for the frontend.

## ⚡ Key Capabilities

*   **Gemini AI Integration**: Connects to Google's Gemini 1.5 Flash model to generate creative dish titles, descriptions, and pricing (INR).
*   **Smart Image Mapping**: Contains logic to map food keywords (e.g., 'burger', 'pasta') to high-quality Unsplash image IDs, ensuring reliable visual results.
*   **Menu API**: CRUD endpoints for saving and retrieving menu items.
*   **Resiliency**: Implements exponential backoff and retry logic for AI rate limits.

## 🛠️ Tech Stack

*   **Runtime**: Node.js
*   **Framework**: Express.js
*   **Database**: MongoDB (Mongoose ODM)
*   **AI**: `@google/generative-ai` SDK
*   **Utilities**: `dotenv` (Config), `cors`, `body-parser`

## 🚀 Getting Started

### Prerequisites

*   Node.js (v16+)
*   MongoDB Account (Atlas) or Local MongoDB URI.
*   **Gemini API Key** from [Google AI Studio](https://aistudio.google.com/).

### Installation

1.  **Install Dependencies**:
    ```bash
    npm install
    ```

2.  **Configuration**:
    Create a `.env` file in the root of this `server` folder:
    ```env
    PORT=5000
    MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/menu-db
    GEMINI_API_KEY=YOUR_ACTUAL_GEMINI_API_KEY
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    # Requires nodemon installed, or use: node index.js
    ```
    *Server runs on port 5000 by default.*

## 🔌 API Endpoints

### 1. Generate Menu Details (AI)
*   **POST** `/api/ai/generate-details`
*   **Body**: `{ "text": "spicy paneer pizza" }`
*   **Response**:
    ```json
    {
      "title": "Spicy Paneer Tikka Pizza",
      "description": "...",
      "price": "350",
      "imageKeyword": "pizza"
    }
    ```

### 2. Generate Image (Mapping)
*   **POST** `/api/ai/generate-image`
*   **Body**: `{ "description": "pizza" }`
*   **Response**: `{ "data": { "url": "https://unsplash.com/..." } }`

### 3. Menu Items
*   **GET** `/api/menu` - Fetch all items.
*   **POST** `/api/menu` - Save a new item.

## 📂 Project Structure

*   `controllers/`: Request handling logic.
*   `services/`: Business logic, mainly `aiService.js` for Gemini/Image logic.
*   `models/`: Mongoose schemas for Database.
*   `index.js`: Server entry point and route definitions.
