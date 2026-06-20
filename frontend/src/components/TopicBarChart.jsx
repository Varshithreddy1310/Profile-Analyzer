import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

export default function TopicBarChart({ data }) {
  if (!data || data.length === 0) return <div className="text-zinc-500 text-sm py-10">No topic data available.</div>;

  const chartData = data
    .filter(item => item.problemsSolved > 0)
    .sort((a, b) => b.problemsSolved - a.problemsSolved)
    .slice(0, 8);

  if (chartData.length === 0) return <div className="text-zinc-500 text-sm py-10">No topics solved yet.</div>;

  return (
    <div className="h-[400px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical" margin={{ top: 5, right: 30, left: 60, bottom: 5 }}>
          <XAxis type="number" hide />
          <YAxis dataKey="topicName" type="category" stroke="#a1a1aa" fontSize={13} tickLine={false} axisLine={false} />
          <Tooltip 
            cursor={{ fill: '#27272a' }}
            contentStyle={{ backgroundColor: '#18181b', borderColor: '#3f3f46', borderRadius: '8px', fontSize: '14px' }}
            itemStyle={{ color: '#fafafa' }}
          />
          <Bar dataKey="problemsSolved" fill="#f97316" radius={[0, 4, 4, 0]} barSize={24} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
