const express = require('express');
const router = express.Router();
const { getGitHubData } = require('../controllers/githubController');

router.get('/:username', getGitHubData);

module.exports = router;
