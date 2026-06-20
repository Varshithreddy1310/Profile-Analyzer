export default function RepositoryCard({ repo }) {
  return (
    <div className="card hover:border-zinc-700 transition-colors">
      <div className="flex justify-between items-start mb-2">
        <a href={repo.html_url} target="_blank" rel="noopener noreferrer" className="text-lg font-semibold text-blue-400 hover:underline">
          {repo.name}
        </a>
        <div className="flex gap-4 text-sm text-zinc-400">
          <span title="Stars">★ {repo.stargazers_count}</span>
          <span title="Forks">⑂ {repo.forks_count}</span>
        </div>
      </div>
      <p className="text-zinc-300 text-sm mb-4">
        {repo.description || 'No description available.'}
      </p>
      {repo.language && (
        <span className="text-xs font-medium text-zinc-400 bg-zinc-800 px-2 py-1 rounded">
          {repo.language}
        </span>
      )}
    </div>
  );
}
