"use client";

import { useState } from "react";
import axios from "axios";
import ResultCard from "./ResultCard";
import LoadingOverlay from "./LoadingOverlay";

type Workflow = {
  agents: string[];
  status: string;
};

type Result = {
  incident_id: string;
  status: string;
  message: string;
  workflow: Workflow;

  severity: string;
  root_cause: string;
  recommendation: string;
};

type UploadCardProps = {
  loading: boolean;
  setLoading: React.Dispatch<React.SetStateAction<boolean>>;
};

export default function UploadCard({
  loading,
  setLoading,
}: UploadCardProps) {
  const [logFile, setLogFile] = useState<File | null>(null);
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [apiResponse, setApiResponse] = useState<File | null>(null);

  const [result, setResult] = useState<Result | null>(null);

  const analyzeIncident = async () => {
    try {
      setLoading(true);

      const formData = new FormData();

      if (logFile) {
        formData.append("log_file", logFile);
      }

      if (screenshot) {
        formData.append("screenshot", screenshot);
      }

      if (apiResponse) {
        formData.append("api_response", apiResponse);
      }

      const response = await axios.post(
        "http://127.0.0.1:8000/analyze",
        formData
      );

      setResult(response.data);
    } catch (error) {
      console.error(error);
      alert("Analysis failed.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <LoadingOverlay loading={loading} />

      <div className="w-full max-w-3xl rounded-2xl border border-slate-800 bg-slate-900 p-8 shadow-lg">
        <h2 className="mb-6 text-2xl font-bold text-white">
          Upload Incident
        </h2>

        <div className="space-y-5">
          {/* Log File */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              📄 Log File
            </label>

            <input
              type="file"
              onChange={(e) => setLogFile(e.target.files?.[0] || null)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
            />
          </div>

          {/* Screenshot */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              🖼 Screenshot
            </label>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setScreenshot(e.target.files?.[0] || null)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
            />
          </div>

          {/* API Response */}
          <div>
            <label className="mb-2 block text-sm font-medium text-slate-300">
              📦 API Response (JSON)
            </label>

            <input
              type="file"
              accept=".json"
              onChange={(e) => setApiResponse(e.target.files?.[0] || null)}
              className="w-full rounded-lg border border-slate-700 bg-slate-800 p-3 text-white"
            />
          </div>

          {/* Analyze Button */}
          <button
            onClick={analyzeIncident}
            disabled={loading}
            className="mt-6 w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "🔄 Analyzing..." : "🚀 Analyze Incident"}
          </button>
        </div>

        <ResultCard result={result} />
      </div>
    </>
  );
}