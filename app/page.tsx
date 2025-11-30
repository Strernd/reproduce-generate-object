"use client";

import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [data, setData] = useState<{ playerName: string } | null>(null);
  const [error, setError] = useState<string | null>(null);

  const callAPI = async () => {
    setLoading(true);
    setStatus("idle");
    setData(null);
    setError(null);

    try {
      const response = await fetch("/api/ai");
      const json = await response.json();

      if (!response.ok) {
        setStatus("error");
        setError(JSON.stringify(json, null, 2));
      } else {
        setStatus("success");
        setData(json);
      }
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : "Unknown error occurred");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black p-8">
      <main className="w-full max-w-2xl bg-white dark:bg-black rounded-lg shadow-lg p-8">
        <h1 className="text-2xl font-semibold mb-6 text-black dark:text-zinc-50">
          API Test Tool
        </h1>

        <button
          onClick={callAPI}
          disabled={loading}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors mb-6"
        >
          {loading ? "Calling API..." : "Call API Endpoint"}
        </button>

        {status !== "idle" && (
          <div className="mb-4">
            <div
              className={`inline-flex items-center px-4 py-2 rounded-lg ${
                status === "success"
                  ? "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200"
                  : "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200"
              }`}
            >
              <span className="w-3 h-3 rounded-full mr-2 bg-current"></span>
              {status === "success" ? "Success" : "Error"}
            </div>
          </div>
        )}

        {(data || error) && (
          <div className="mt-6">
            <h2 className="text-lg font-medium mb-2 text-black dark:text-zinc-50">
              Response:
            </h2>
            <pre className="bg-gray-100 dark:bg-gray-900 p-4 rounded-lg overflow-auto text-sm text-black dark:text-zinc-50">
              {error || JSON.stringify(data, null, 2)}
            </pre>
          </div>
        )}
      </main>
    </div>
  );
}
