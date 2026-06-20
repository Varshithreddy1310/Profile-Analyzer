const axios = require('axios');

const getGitHubData = async (req, res) => {
  const { username } = req.params;

  try {
    const { profile, repos } = await fetchGitHubData(username);
    
    // Normalize and compute stats
    const stats = computeGitHubStats(repos);

    res.json({
      profile,
      stats
    });
  } catch (error) {
    console.error('GitHub API Error:', error.message);
    if (error.response && error.response.status === 404) {
      return res.status(404).json({ error: 'User not found on GitHub' });
    }
    if (error.response && error.response.status === 403) {
      return res.status(403).json({ error: 'API rate limit exceeded. Please try again later.' });
    }
    res.status(500).json({ error: 'Failed to fetch GitHub data' });
  }
};

const fetchGitHubData = async (username) => {
  const headers = {};
  if (process.env.GITHUB_TOKEN) {
    headers['Authorization'] = `token ${process.env.GITHUB_TOKEN}`;
  }

  // Fetch profile
  const profileRes = await axios.get(`https://api.github.com/users/${username}`, { headers });
  
  // Fetch repos (up to 100)
  const reposRes = await axios.get(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, { headers });

  return {
    profile: profileRes.data,
    repos: reposRes.data
  };
};

const computeGitHubStats = (repos) => {
  let totalStars = 0;
  let totalForks = 0;
  const languageCounts = {};

  const sortedByStars = [...repos].sort((a, b) => b.stargazers_count - a.stargazers_count);
  const topRepos = sortedByStars.slice(0, 6); // Top 6 repos

  repos.forEach(repo => {
    totalStars += repo.stargazers_count;
    totalForks += repo.forks_count;

    if (repo.language) {
      languageCounts[repo.language] = (languageCounts[repo.language] || 0) + 1;
    }
  });

  // Convert language counts to array for Recharts
  const languages = Object.keys(languageCounts)
    .map(name => ({ name, value: languageCounts[name] }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 5); // Top 5 languages

  return {
    totalStars,
    totalForks,
    totalRepos: repos.length,
    languages,
    topRepos
  };
};

module.exports = {
  getGitHubData
};
