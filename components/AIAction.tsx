"use client";

import { useState } from "react";

export default function AIAction({ setData, onNext }: any) {
  const [loading, setLoading] = useState(false);

  const run = async () => {
    setLoading(true);

    const res = await fetch("/api/generate", {
      method: "POST",
      body: JSON.stringify({ url: "acme.com" }),
    });

    const data = await res.json();
    setData(data);
    onNext();
  };

  return (
    <button
      onClick={run}
      className="bg-green-600 px-4 py-2 rounded"
    >
      {loading ? "Running..." : "Generate"}
    </button>
  );
}