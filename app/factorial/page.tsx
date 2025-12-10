"use client";

import { useState } from "react";
import Nav from "../components/Nav";

function computeFactorial(n: number): string {
  if (n === 0) return "1";
  let res = 1n;
  for (let i = 2n; i <= BigInt(n); i++) {
    res *= i;
  }
  return res.toString();
}

export default function FactorialPage() {
  const [value, setValue] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setResult(null);

    const n = Number(value);
    if (Number.isNaN(n) || !Number.isFinite(n)) {
      setError("Please enter a valid number.");
      return;
    }
    if (!Number.isInteger(n)) {
      setError("Please enter an integer.");
      return;
    }
    if (n < 0) {
      setError("Please enter a non-negative integer.");
      return;
    }
    if (n > 2000) {
      setError("Number too large. Please enter a number less than or equal to 2000.");
      return;
    }

    setLoading(true);
    // Compute on next tick so UI updates
    setTimeout(() => {
      try {
        const res = computeFactorial(n);
        setResult(res);
      } catch (err) {
        setError("Failed to compute factorial.");
      } finally {
        setLoading(false);
      }
    }, 10);
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-100 font-sans">
      <Nav />

      <main className="max-w-3xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-semibold">Factorial Calculator</h2>

        <form onSubmit={handleSubmit} className="mt-6 flex gap-3 items-center">
          <input
            type="number"
            className="w-40 px-3 py-2 border rounded-md bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800"
            placeholder="Enter a number"
            value={value}
            onChange={(e) => setValue(e.target.value)}
          />

          <button
            type="submit"
            className="px-4 py-2 bg-indigo-600 text-white rounded-md disabled:opacity-60"
            disabled={loading}
          >
            {loading ? "Computing..." : "Send"}
          </button>
        </form>

        {error && <p className="mt-4 text-red-600">{error}</p>}

        {result !== null && (
          <div className="mt-6">
            <p className="text-sm text-zinc-700 dark:text-zinc-300">Result is:</p>
            <pre className="mt-2 p-4 bg-zinc-100 dark:bg-zinc-900 rounded-md overflow-auto font-mono">{result}</pre>
          </div>
        )}
      </main>
    </div>
  );
}
