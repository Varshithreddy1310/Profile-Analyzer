const axios = require('axios');

const BASE_URL = 'https://alfa-leetcode-api.onrender.com';

const getLeetCodeData = async (req, res) => {
  const { username } = req.params;

  try {
    const [profileRes, solvedRes, contestRes, skillRes, badgesRes] = await Promise.all([
      axios.get(`${BASE_URL}/${username}`),
      axios.get(`${BASE_URL}/${username}/solved`),
      axios.get(`${BASE_URL}/${username}/contest`),
      axios.get(`${BASE_URL}/${username}/skill`),
      axios.get(`${BASE_URL}/${username}/badges`)
    ]);

    // Alfa API typically returns errors array if user is invalid
    if (profileRes.data.errors) {
        return res.status(404).json({ error: 'User not found on LeetCode' });
    }

    const profile = profileRes.data;
    const solved = solvedRes.data;
    const contest = contestRes.data;
    const skill = skillRes.data;
    const badges = badgesRes.data;

    // Normalize stats
    const stats = {
      totalSolved: solved.solvedProblem || 0,
      easySolved: solved.easySolved || 0,
      mediumSolved: solved.mediumSolved || 0,
      hardSolved: solved.hardSolved || 0,
      contestRating: contest.contestRating || 'N/A',
      contestGlobalRanking: contest.contestGlobalRanking || 'N/A',
      contestAttend: contest.contestAttend || 0,
      contestTopPercentage: contest.contestTopPercentage || 'N/A',
      badgesCount: badges.badgesCount || 0,
      activeBadge: badges.activeBadge || null,
      skills: {
        advanced: skill.data?.matchedUser?.tagProblemCounts?.advanced || [],
        intermediate: skill.data?.matchedUser?.tagProblemCounts?.intermediate || [],
        fundamental: skill.data?.matchedUser?.tagProblemCounts?.fundamental || []
      }
    };

    res.json({
      profile,
      stats
    });
  } catch (error) {
    console.error('LeetCode API Error:', error.message);
    res.status(500).json({ error: 'Failed to fetch LeetCode data' });
  }
};

module.exports = {
  getLeetCodeData
};
