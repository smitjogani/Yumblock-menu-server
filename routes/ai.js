const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');

router.post('/process-text', aiController.processText);
router.post('/generate-image', aiController.generateImage);

module.exports = router;
