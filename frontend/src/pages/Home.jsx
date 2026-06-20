import { Link } from 'react-router-dom';
import { GitBranch, Code2, ArrowRight } from 'lucide-react';

export default function Home() {
  return (
    <div className="max-w-4xl mx-auto px-6 py-20">
      <div className="text-center space-y-6 mb-16">
        <h1 className="text-4xl md:text-5xl font-normal text-white tracking-tight">
          Developer Dashboard
        </h1>
        <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
          A tool to view and analyze developer profiles from GitHub and LeetCode in one place.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card hover:border-zinc-600 transition-colors">
          <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center text-white mb-6">
            <GitBranch size={24} />
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">GitHub Analyzer</h2>
          <p className="text-zinc-400 mb-6 text-sm leading-relaxed">
            View repositories, languages used, and overall profile statistics from any public GitHub account.
          </p>
          <Link to="/github" className="inline-flex items-center gap-2 text-sm font-medium text-white hover:underline">
            Open Analyzer <ArrowRight size={16} />
          </Link>
        </div>

        <div className="card hover:border-zinc-600 transition-colors">
          <div className="w-12 h-12 bg-zinc-800 rounded-lg flex items-center justify-center text-white mb-6">
            <Code2 size={24} />
          </div>
          <h2 className="text-xl font-semibold text-white mb-2">LeetCode Analyzer</h2>
          <p className="text-zinc-400 mb-6 text-sm leading-relaxed">
            Check problem-solving stats, recent contest ratings, and topic mastery from LeetCode profiles.
          </p>
          <Link to="/leetcode" className="inline-flex items-center gap-2 text-sm font-medium text-white hover:underline">
            Open Analyzer <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
