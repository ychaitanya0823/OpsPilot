type LoadingOverlayProps = {
  loading: boolean;
};

export default function LoadingOverlay({
  loading,
}: LoadingOverlayProps) {
  if (!loading) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">
      <div className="w-[420px] rounded-2xl bg-slate-900 p-8 text-center shadow-2xl border border-slate-700">

        <div className="text-5xl mb-4">🤖</div>

        <h2 className="text-2xl font-bold text-white">
          AI Agents Investigating...
        </h2>

        <p className="mt-3 text-slate-400">
          Please wait while OpsPilot analyzes your incident.
        </p>

        <div className="mt-8 h-3 overflow-hidden rounded-full bg-slate-700">
          <div className="h-full w-full animate-pulse rounded-full bg-blue-500"></div>
        </div>

        <p className="mt-5 text-sm text-slate-400">
          Running autonomous investigation...
        </p>

      </div>
    </div>
  );
}