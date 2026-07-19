"use client";

import { useState } from "react";

import Header from "@/components/Header";
import UploadCard from "@/components/UploadCard";
import HeroStats from "@/components/HeroStats";
import ActivityFeed from "@/components/ActivityFeed";

export default function Home() {
  const [loading, setLoading] = useState(false);

  return (
    <main className="min-h-screen bg-slate-950">
      <Header />

      <div className="mx-auto max-w-7xl p-6">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* Left Panel */}
          <div className="space-y-6">
            <ActivityFeed start={loading} />
          </div>

          {/* Right Panel */}
          <div className="space-y-6 lg:col-span-2">
            <UploadCard
              loading={loading}
              setLoading={setLoading}
            />

            <HeroStats />
          </div>

        </div>
      </div>
    </main>
  );
}