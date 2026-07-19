"use client";

import { useEffect, useState } from "react";

type AgentTimelineProps = {
  agents: string[];
};

export default function AgentTimeline({
  agents,
}: AgentTimelineProps) {
  const [completed, setCompleted] = useState(0);

  useEffect(() => {
    setCompleted(0);

    const interval = setInterval(() => {
      setCompleted((prev) => {
        if (prev >= agents.length) {
          clearInterval(interval);
          return prev;
        }

        return prev + 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [agents]);

  return (
    <div className="mt-8 w-full rounded-2xl border border-slate-800 bg-slate-900 p-8">
      <h2 className="mb-6 text-2xl font-bold text-white">
        🤖 AI Investigation Timeline
      </h2>

      <div className="space-y-4">
        {agents.map((agent, index) => (
          <div
            key={agent}
            className="flex items-center justify-between rounded-lg bg-slate-800 p-4"
          >
            <span className="text-white">{agent}</span>

            {index < completed ? (
              <span className="rounded-full bg-green-600 px-3 py-1 text-white">
                ✅ Complete
              </span>
            ) : (
              <span className="rounded-full bg-yellow-600 px-3 py-1 text-white">
                ⏳ Running
              </span>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}