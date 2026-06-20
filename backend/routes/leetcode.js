const express = require('express');
const router = express.Router();
const { getLeetCodeData } = require('../controllers/leetcodeController');

router.get('/:username', getLeetCodeData);

module.exports = router;
