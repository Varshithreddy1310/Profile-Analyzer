import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
});

export const fetchGitHubData = (username) => api.get(`/github/${username}`);
export const fetchLeetCodeData = (username) => api.get(`/leetcode/${username}`);
