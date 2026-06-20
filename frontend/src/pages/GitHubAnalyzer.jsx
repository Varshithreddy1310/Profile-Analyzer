import { useState } from 'react';
import { fetchGitHubData } from '../services/api';
import StatsCard from '../components/StatsCard';
import RepositoryCard from '../components/RepositoryCard';
import LanguagePieChart from '../components/LanguagePieChart';
import { BookOpen, Star, GitFork, Users, Search, Loader2 } from 'lucide-react';

export default function GitHubAnalyzer() {
  const [username, setUsername] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const res = await fetchGitHubData(username);
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.error || 'User not found.');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">GitHub Analyzer</h1>
        <form onSubmit={handleSearch} className="max-w-md mx-auto relative">
          <input 
            type="text" 
            placeholder="GitHub Username" 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 pl-10 text-white focus:outline-none focus:border-blue-500"
          />
          <Search className="absolute left-3 top-3.5 text-zinc-500" size={18} />
          <button 
            type="submit" 
            disabled={loading}
            className="absolute right-2 top-2 bg-blue-600 text-white px-4 py-1.5 rounded-md text-sm hover:bg-blue-700 disabled:opacity-50 transition-colors"
          >
            {loading ? <Loader2 className="animate-spin" size={16} /> : 'Search'}
          </button>
        </form>
        {error && <p className="text-red-400 mt-4">{error}</p>}
      </div>

      {data && (
        <div className="space-y-8 animate-in fade-in duration-500">
          {/* Profile Card */}
          <div className="card flex flex-col md:flex-row items-center md:items-start gap-6">
            <img src={data.profile.avatar_url} alt="Avatar" className="w-24 h-24 rounded-full border border-zinc-700" />
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-white">{data.profile.name || data.profile.login}</h2>
              <a href={data.profile.html_url} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:underline text-sm">@{data.profile.login}</a>
              <p className="text-zinc-300 mt-2">{data.profile.bio}</p>
            </div>
            <div className="flex gap-4">
              <div className="text-center">
                <div className="text-xl font-bold text-white">{data.profile.followers}</div>
                <div className="text-xs text-zinc-500 uppercase">Followers</div>
              </div>
              <div className="text-center">
                <div className="text-xl font-bold text-white">{data.profile.following}</div>
                <div className="text-xs text-zinc-500 uppercase">Following</div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatsCard title="Public Repos" value={data.profile.public_repos} icon={<BookOpen size={24} />} />
            <StatsCard title="Total Stars" value={data.stats.totalStars} icon={<Star size={24} />} />
            <StatsCard title="Total Forks" value={data.stats.totalForks} icon={<GitFork size={24} />} />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Top Repos */}
            <div className="lg:col-span-2 space-y-4">
              <h3 className="text-lg font-semibold text-white">Top Repositories</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {data.stats.topRepos.map(repo => (
                  <RepositoryCard key={repo.id} repo={repo} />
                ))}
              </div>
            </div>

            {/* Language Stats */}
            <div className="space-y-4">
              <h3 className="text-lg font-semibold text-white">Languages</h3>
              <div className="card">
                <LanguagePieChart data={data.stats.languages} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
