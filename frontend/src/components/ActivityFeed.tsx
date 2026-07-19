"use client";

import { useEffect, useState } from "react";

type ActivityFeedProps = {
  start: boolean;
};

const messages = [
  "🤖 Coordinator Agent started...",
  "📄 Reading uploaded log...",
  "🔍 Detecting exceptions...",
  "🧠 Finding root cause...",
  "📊 Building incident report...",
  "✅ Investigation complete."
];

export default function ActivityFeed({ start }: ActivityFeedProps) {
  const [visibleMessages, setVisibleMessages] = useState<string[]>([]);

  useEffect(() => {
    if (!start) {
      setVisibleMessages([]);
      return;
    }

    setVisibleMessages([]);

    let index = 0;

    const interval = setInterval(() => {
      if (index >= messages.length) {
        clearInterval(interval);
        return;
      }

      setVisibleMessages((prev) => [...prev, messages[index]]);
      index++;
    }, 800);

    return () => clearInterval(interval);
  }, [start]);

  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-6 shadow-lg">
      <h2 className="mb-4 text-xl font-bold text-white">
        🤖 Live AI Activity
      </h2>

      {!start && (
        <p className="text-slate-400">
          Waiting for incident analysis...
        </p>
      )}

      <div className="space-y-3">
        {visibleMessages.map((message, index) => (
          <div
            key={index}
            className="rounded-lg bg-slate-800 p-3 text-green-400"
          >
            {message}
          </div>
        ))}
      </div>
    </div>
  );
}