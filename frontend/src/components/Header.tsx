export default function Header() {
  return (
    <header className="w-full border-b border-slate-800 bg-slate-900">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        <div>
          <h1 className="text-2xl font-bold text-white">OpsPilot</h1>
          <p className="text-sm text-slate-400">
            Autonomous Enterprise Incident Resolution Agent
          </p>
        </div>

        <span className="rounded-full bg-green-600 px-3 py-1 text-sm font-medium text-white">
          Enterprise AI
        </span>
      </div>
    </header>
  );
}