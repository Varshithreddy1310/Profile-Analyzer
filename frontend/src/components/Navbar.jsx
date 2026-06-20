import { Link, useLocation } from 'react-router-dom';
import { GitBranch, Code2 } from 'lucide-react';

export default function Navbar() {
  const location = useLocation();

  return (
    <nav className="border-b border-zinc-800 bg-zinc-950 sticky top-0 z-50">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link to="/" className="text-lg font-medium text-white">
          Profile Analyzer
        </Link>
        <div className="flex gap-6 text-sm">
          <Link 
            to="/github" 
            className={`flex items-center gap-2 transition-colors ${location.pathname === '/github' ? 'text-white' : 'text-zinc-400 hover:text-white'}`}
          >
            <GitBranch size={16} /> GitHub
          </Link>
          <Link 
            to="/leetcode" 
            className={`flex items-center gap-2 transition-colors ${location.pathname === '/leetcode' ? 'text-white' : 'text-zinc-400 hover:text-white'}`}
          >
            <Code2 size={16} /> LeetCode
          </Link>
        </div>
      </div>
    </nav>
  );
}
