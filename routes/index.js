const express = require('express');
const router = express.Router();
const TransformController = require('../controllers/TransformController');

router.post('/api/transform', TransformController.createTrasnformData);

module.exports = router;