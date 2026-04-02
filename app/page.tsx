"use client";

import { useState } from "react";
import Sidebar from "@/components/Sidebar";
import Pipeline from "@/components/Pipeline";
import DealView from "@/components/DealView";
import AIAction from "@/components/AIAction";
import Recovered from "@/components/Recovered";

export default function Home() {
  const [step, setStep] = useState("pipeline");
  const [data, setData] = useState<any>(null);

  return (
    <div className="flex h-screen bg-black text-white">
      <Sidebar />

      <main className="flex-1 p-8">
        {step === "pipeline" && (
          <Pipeline onSelect={() => setStep("deal")} />
        )}
        {step === "deal" && (
          <DealView onNext={() => setStep("ai")} />
        )}
        {step === "ai" && (
          <AIAction setData={setData} onNext={() => setStep("recovered")} />
        )}
        {step === "recovered" && <Recovered data={data} />}
      </main>
    </div>
  );
}