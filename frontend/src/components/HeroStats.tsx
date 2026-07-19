export default function HeroStats() {
  const stats = [
    {
      title: "Incidents Resolved",
      value: "500+",
      icon: "📊",
    },
    {
      title: "AI Agents",
      value: "4",
      icon: "🤖",
    },
    {
      title: "Resolution Accuracy",
      value: "95%",
      icon: "🎯",
    },
    {
      title: "Avg Analysis Time",
      value: "3 min",
      icon: "⚡",
    },
  ];

  return (
    <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-center shadow-lg"
        >
          <div className="text-4xl">{stat.icon}</div>

          <h2 className="mt-4 text-3xl font-bold text-white">
            {stat.value}
          </h2>

          <p className="mt-2 text-slate-400">
            {stat.title}
          </p>
        </div>
      ))}
    </div>
  );
}