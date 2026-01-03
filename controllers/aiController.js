const aiService = require('../services/aiService');
const { successResponse, errorResponse } = require('../utils/responseHandler');
const logger = require('../logging/logger');

exports.processText = async (req, res, next) => {
    try {
        const { text } = req.body;

        if (!text) {
            return errorResponse(res, 'Text input is required', 400);
        }

        const data = await aiService.generateMenuDetails(text);

        successResponse(res, data, 'Menu details generated successfully');
    } catch (error) {
        logger.error(`Controller Error: ${error.message}`);
        next(error);
    }
};

exports.generateImage = async (req, res, next) => {
    try {
        const { description } = req.body;
        if (!description) return errorResponse(res, 'Description required', 400);

        logger.info(`Requested image generation for: ${description}`);

        const result = await aiService.generateImage(description);

        successResponse(res, result, 'Image generated successfully');
    } catch (error) {
        logger.error(`Image Gen Error: ${error.message}`);
        next(error);
    }
}
