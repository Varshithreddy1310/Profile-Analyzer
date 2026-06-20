export default function StatsCard({ title, value, icon }) {
  return (
    <div className="card flex items-center gap-4">
      {icon && <div className="text-zinc-400">{icon}</div>}
      <div>
        <div className="text-sm text-zinc-400 mb-1">{title}</div>
        <div className="text-2xl font-bold text-white">{value}</div>
      </div>
    </div>
  );
}
