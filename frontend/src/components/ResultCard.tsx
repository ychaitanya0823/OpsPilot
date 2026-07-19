import AgentTimeline from "./AgentTimeline";
import { generateIncidentReport } from "@/utils/ReportGenerator";

type Workflow = {
  agents: string[];
  status: string;
};

type Result = {
  incident_id: string;
  status: string;
  message: string;
  workflow: Workflow;

  // New fields from backend
  severity: string;
  root_cause: string;
  recommendation: string;
};

type ResultCardProps = {
  result: Result | null;
};

export default function ResultCard({ result }: ResultCardProps) {
  if (!result) return null;

  const severityColor =
    result.severity === "Critical"
      ? "text-red-400"
      : result.severity === "High"
      ? "text-orange-400"
      : result.severity === "Medium"
      ? "text-yellow-400"
      : "text-green-400";

  return (
    <div className="mt-8 w-full max-w-5xl rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-xl">
      <h2 className="mb-8 text-3xl font-bold text-white">
        🚨 Incident Analysis Result
      </h2>

      {/* Dashboard Cards */}
      <div className="mb-8 grid grid-cols-2 gap-4 md:grid-cols-4">
        <div className="rounded-xl bg-slate-800 p-5">
          <p className="text-sm text-slate-400">Incident ID</p>
          <p className="mt-2 text-lg font-bold text-white">
            {result.incident_id}
          </p>
        </div>

        <div className="rounded-xl bg-slate-800 p-5">
          <p className="text-sm text-slate-400">Status</p>
          <p className="mt-2 text-lg font-bold text-green-400">
            {result.workflow.status}
          </p>
        </div>

        <div className="rounded-xl bg-slate-800 p-5">
          <p className="text-sm text-slate-400">Severity</p>
          <p className={`mt-2 text-lg font-bold ${severityColor}`}>
            {result.severity}
          </p>
        </div>

        <div className="rounded-xl bg-slate-800 p-5">
          <p className="text-sm text-slate-400">AI Agents</p>
          <p className="mt-2 text-3xl font-bold text-white">
            {result.workflow.agents.length}
          </p>
        </div>
      </div>

      {/* Investigation Summary */}
      <div className="rounded-xl bg-slate-800 p-6">
        <h3 className="mb-4 text-xl font-semibold text-white">
          Investigation Summary
        </h3>

        <p className="mb-4 text-slate-300">
          <strong>Message:</strong> {result.message}
        </p>

        <div className="mb-6 rounded-lg bg-slate-700 p-4">
          <h4 className="mb-2 text-lg font-semibold text-red-400">
            🔍 Root Cause
          </h4>

          <p className="text-slate-200">
            {result.root_cause}
          </p>
        </div>

        <div className="mb-6 rounded-lg bg-slate-700 p-4">
          <h4 className="mb-2 text-lg font-semibold text-green-400">
            💡 Recommendation
          </h4>

          <p className="text-slate-200">
            {result.recommendation}
          </p>
        </div>

        <div>
          <h4 className="mb-3 text-lg font-semibold text-white">
            Agents Executed
          </h4>

          <ul className="list-disc pl-6 text-slate-300">
            {result.workflow.agents.map((agent) => (
              <li key={agent}>✅ {agent}</li>
            ))}
          </ul>
        </div>
      </div>

      {/* Download Report */}
      <div className="mt-8 flex justify-center">
        <button
          onClick={() => generateIncidentReport(result)}
          className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition hover:bg-green-700"
        >
          📥 Download Incident Report
        </button>
      </div>

      {/* Agent Timeline */}
      <AgentTimeline agents={result.workflow.agents} />
    </div>
  );
}