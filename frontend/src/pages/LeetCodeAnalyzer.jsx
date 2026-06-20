import { useState } from 'react';
import { fetchLeetCodeData } from '../services/api';
import StatsCard from '../components/StatsCard';
import TopicBarChart from '../components/TopicBarChart';
import { Trophy, Target, Award, Hash, Medal, Percent, Search, Loader2, User, Swords } from 'lucide-react';

export default function LeetCodeAnalyzer() {
  const [mode, setMode] = useState('single'); // 'single' | 'versus'
  
  // Single mode state
  const [username, setUsername] = useState('');
  const [data, setData] = useState(null);
  
  // Versus mode state
  const [username1, setUsername1] = useState('');
  const [username2, setUsername2] = useState('');
  const [versusData, setVersusData] = useState(null); // { user1: data, user2: data }
  
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleSearchSingle = async (e) => {
    e.preventDefault();
    if (!username.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const res = await fetchLeetCodeData(username);
      setData(res.data);
    } catch (err) {
      setError(err.response?.data?.error || 'User not found.');
      setData(null);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchVersus = async (e) => {
    e.preventDefault();
    if (!username1.trim() || !username2.trim()) return;
    
    setLoading(true);
    setError(null);
    try {
      const [res1, res2] = await Promise.all([
        fetchLeetCodeData(username1),
        fetchLeetCodeData(username2)
      ]);
      setVersusData({ user1: res1.data, user2: res2.data });
    } catch (err) {
      setError(err.response?.data?.error || 'One or both users not found.');
      setVersusData(null);
    } finally {
      setLoading(false);
    }
  };

  const getWinnerClass = (val1, val2, reverse = false) => {
    if (val1 === val2 || val1 === 'N/A' || val2 === 'N/A') return 'text-white';
    const isVal1Better = reverse ? val1 < val2 : val1 > val2;
    return isVal1Better ? 'text-emerald-400 font-bold' : 'text-red-400';
  };

  const renderSingleMode = () => (
    <>
      <form onSubmit={handleSearchSingle} className="max-w-md mx-auto relative mb-10">
        <input 
          type="text" 
          placeholder="LeetCode Username" 
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 pl-10 text-white focus:outline-none focus:border-orange-500"
        />
        <Search className="absolute left-3 top-3.5 text-zinc-500" size={18} />
        <button 
          type="submit" 
          disabled={loading}
          className="absolute right-2 top-2 bg-orange-600 text-white px-4 py-1.5 rounded-md text-sm hover:bg-orange-700 disabled:opacity-50 transition-colors"
        >
          {loading ? <Loader2 className="animate-spin" size={16} /> : 'Search'}
        </button>
      </form>
      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

      {data && (
        <div className="space-y-8 animate-in fade-in duration-500">
          {/* Profile Card */}
          <div className="card flex flex-col md:flex-row items-center md:items-start gap-6">
            {data.profile.avatar && (
              <img src={data.profile.avatar} alt="Avatar" className="w-24 h-24 rounded-lg object-cover" />
            )}
            <div className="flex-1 text-center md:text-left">
              <h2 className="text-2xl font-bold text-white">{data.profile.name || data.profile.username}</h2>
              <a href={`https://leetcode.com/${data.profile.username}`} target="_blank" rel="noopener noreferrer" className="text-orange-400 hover:underline text-sm">@{data.profile.username}</a>
              <p className="text-zinc-300 mt-2">{data.profile.about || 'No bio provided.'}</p>
              {data.profile.skillTags && data.profile.skillTags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3 justify-center md:justify-start">
                  {data.profile.skillTags.map(tag => (
                    <span key={tag} className="text-xs bg-zinc-800 text-zinc-300 px-2 py-1 rounded">
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
            
            <div className="flex flex-col gap-2 min-w-[200px]">
              <div className="text-sm font-semibold text-zinc-400 mb-1">Solved by Difficulty</div>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs text-emerald-400 w-12">Easy</span>
                  <div className="flex-1 bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-emerald-400 h-full" style={{ width: `${(data.stats.easySolved / Math.max(1, data.stats.totalSolved)) * 100}%` }}></div>
                  </div>
                  <span className="text-xs text-zinc-300">{data.stats.easySolved}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-yellow-400 w-12">Med</span>
                  <div className="flex-1 bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-yellow-400 h-full" style={{ width: `${(data.stats.mediumSolved / Math.max(1, data.stats.totalSolved)) * 100}%` }}></div>
                  </div>
                  <span className="text-xs text-zinc-300">{data.stats.mediumSolved}</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-red-400 w-12">Hard</span>
                  <div className="flex-1 bg-zinc-800 h-2 rounded-full overflow-hidden">
                    <div className="bg-red-400 h-full" style={{ width: `${(data.stats.hardSolved / Math.max(1, data.stats.totalSolved)) * 100}%` }}></div>
                  </div>
                  <span className="text-xs text-zinc-300">{data.stats.hardSolved}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatsCard title="Total Solved" value={data.stats.totalSolved} icon={<Hash size={20} />} />
            <StatsCard title="Global Rank" value={data.profile.ranking} icon={<Trophy size={20} />} />
            <StatsCard title="Contest Rating" value={Math.round(data.stats.contestRating) || 'N/A'} icon={<Target size={20} />} />
            <StatsCard title="Top Percent" value={data.stats.contestTopPercentage !== 'N/A' ? `${data.stats.contestTopPercentage}%` : 'N/A'} icon={<Percent size={20} />} />
            <StatsCard title="Attended" value={data.stats.contestAttend} icon={<Hash size={20} />} />
            <StatsCard title="Badges" value={data.stats.badgesCount} icon={<Medal size={20} />} />
            <StatsCard title="Reputation" value={data.profile.reputation || 0} icon={<Award size={20} />} />
          </div>

          <div className="card">
            <h3 className="text-lg font-semibold text-white mb-4">Topic Mastery (Intermediate)</h3>
            <TopicBarChart data={data.stats.skills.intermediate || []} />
          </div>
        </div>
      )}
    </>
  );

  const renderVersusMode = () => (
    <>
      <form onSubmit={handleSearchVersus} className="max-w-2xl mx-auto flex flex-col md:flex-row gap-4 mb-10 items-center">
        <div className="flex-1 w-full relative">
          <input 
            type="text" 
            placeholder="Username 1" 
            value={username1}
            onChange={(e) => setUsername1(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 pl-10 text-white focus:outline-none focus:border-orange-500"
          />
          <User className="absolute left-3 top-3.5 text-zinc-500" size={18} />
        </div>
        <div className="text-zinc-500 font-bold italic">VS</div>
        <div className="flex-1 w-full relative">
          <input 
            type="text" 
            placeholder="Username 2" 
            value={username2}
            onChange={(e) => setUsername2(e.target.value)}
            className="w-full bg-zinc-900 border border-zinc-700 rounded-lg px-4 py-3 pl-10 text-white focus:outline-none focus:border-blue-500"
          />
          <User className="absolute left-3 top-3.5 text-zinc-500" size={18} />
        </div>
        <button 
          type="submit" 
          disabled={loading}
          className="w-full md:w-auto bg-orange-600 text-white px-6 py-3 rounded-lg text-sm hover:bg-orange-700 disabled:opacity-50 transition-colors flex items-center justify-center min-w-[120px]"
        >
          {loading ? <Loader2 className="animate-spin" size={18} /> : 'Compare'}
        </button>
      </form>
      {error && <p className="text-red-400 mt-4 text-center">{error}</p>}

      {versusData && (
        <div className="animate-in fade-in duration-500 card p-0 overflow-hidden">
          <div className="grid grid-cols-2 divide-x divide-zinc-800">
            {/* User 1 Header */}
            <div className="p-8 text-center bg-zinc-900/50">
              <img src={versusData.user1.profile.avatar} alt="Avatar 1" className="w-20 h-20 rounded-lg mx-auto mb-4 object-cover" />
              <h2 className="text-xl font-bold text-white">{versusData.user1.profile.name || versusData.user1.profile.username}</h2>
              <p className="text-sm text-zinc-500">@{versusData.user1.profile.username}</p>
            </div>
            {/* User 2 Header */}
            <div className="p-8 text-center bg-zinc-900/50">
              <img src={versusData.user2.profile.avatar} alt="Avatar 2" className="w-20 h-20 rounded-lg mx-auto mb-4 object-cover" />
              <h2 className="text-xl font-bold text-white">{versusData.user2.profile.name || versusData.user2.profile.username}</h2>
              <p className="text-sm text-zinc-500">@{versusData.user2.profile.username}</p>
            </div>

            {/* Comparison Rows */}
            <div className="col-span-2 flex flex-col divide-y divide-zinc-800 border-t border-zinc-800">
              
              {/* Total Solved */}
              <div className="grid grid-cols-3 p-4 hover:bg-zinc-800/30 transition-colors items-center">
                <div className={`text-center text-lg ${getWinnerClass(versusData.user1.stats.totalSolved, versusData.user2.stats.totalSolved)}`}>
                  {versusData.user1.stats.totalSolved}
                </div>
                <div className="text-center text-xs md:text-sm font-medium text-zinc-500 uppercase tracking-widest">Total Solved</div>
                <div className={`text-center text-lg ${getWinnerClass(versusData.user2.stats.totalSolved, versusData.user1.stats.totalSolved)}`}>
                  {versusData.user2.stats.totalSolved}
                </div>
              </div>

              {/* Contest Rating */}
              <div className="grid grid-cols-3 p-4 hover:bg-zinc-800/30 transition-colors items-center">
                <div className={`text-center text-lg ${getWinnerClass(Math.round(versusData.user1.stats.contestRating) || 0, Math.round(versusData.user2.stats.contestRating) || 0)}`}>
                  {Math.round(versusData.user1.stats.contestRating) || 'N/A'}
                </div>
                <div className="text-center text-xs md:text-sm font-medium text-zinc-500 uppercase tracking-widest">Rating</div>
                <div className={`text-center text-lg ${getWinnerClass(Math.round(versusData.user2.stats.contestRating) || 0, Math.round(versusData.user1.stats.contestRating) || 0)}`}>
                  {Math.round(versusData.user2.stats.contestRating) || 'N/A'}
                </div>
              </div>

              {/* Global Rank (Lower is better) */}
              <div className="grid grid-cols-3 p-4 hover:bg-zinc-800/30 transition-colors items-center">
                <div className={`text-center text-lg ${getWinnerClass(versusData.user1.profile.ranking, versusData.user2.profile.ranking, true)}`}>
                  {versusData.user1.profile.ranking.toLocaleString()}
                </div>
                <div className="text-center text-xs md:text-sm font-medium text-zinc-500 uppercase tracking-widest">Global Rank</div>
                <div className={`text-center text-lg ${getWinnerClass(versusData.user2.profile.ranking, versusData.user1.profile.ranking, true)}`}>
                  {versusData.user2.profile.ranking.toLocaleString()}
                </div>
              </div>

              {/* Hard Solved */}
              <div className="grid grid-cols-3 p-4 hover:bg-zinc-800/30 transition-colors items-center">
                <div className={`text-center text-lg ${getWinnerClass(versusData.user1.stats.hardSolved, versusData.user2.stats.hardSolved)}`}>
                  {versusData.user1.stats.hardSolved}
                </div>
                <div className="text-center text-xs md:text-sm font-medium text-red-400 uppercase tracking-widest">Hard Solved</div>
                <div className={`text-center text-lg ${getWinnerClass(versusData.user2.stats.hardSolved, versusData.user1.stats.hardSolved)}`}>
                  {versusData.user2.stats.hardSolved}
                </div>
              </div>

              {/* Badges */}
              <div className="grid grid-cols-3 p-4 hover:bg-zinc-800/30 transition-colors items-center">
                <div className={`text-center text-lg ${getWinnerClass(versusData.user1.stats.badgesCount, versusData.user2.stats.badgesCount)}`}>
                  {versusData.user1.stats.badgesCount}
                </div>
                <div className="text-center text-xs md:text-sm font-medium text-zinc-500 uppercase tracking-widest">Badges</div>
                <div className={`text-center text-lg ${getWinnerClass(versusData.user2.stats.badgesCount, versusData.user1.stats.badgesCount)}`}>
                  {versusData.user2.stats.badgesCount}
                </div>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-10">
      <div className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-white mb-6">LeetCode Analyzer</h1>
        
        {/* Mode Toggle */}
        <div className="inline-flex bg-zinc-900 border border-zinc-800 rounded-lg p-1 mb-6">
          <button
            onClick={() => setMode('single')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${mode === 'single' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'}`}
          >
            <User size={16} /> Single Profile
          </button>
          <button
            onClick={() => setMode('versus')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${mode === 'versus' ? 'bg-zinc-800 text-white' : 'text-zinc-400 hover:text-white'}`}
          >
            <Swords size={16} /> Versus Mode
          </button>
        </div>
      </div>

      {mode === 'single' ? renderSingleMode() : renderVersusMode()}
    </div>
  );
}
