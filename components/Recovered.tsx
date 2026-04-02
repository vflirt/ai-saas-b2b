import EmailThread from "./EmailThread";
import InsightPanel from "./InsightPanel";

export default function Recovered({ data }: any) {
  return (
    <div className="space-y-4">
      <h2 className="text-green-400">Deal Recovered 🎉</h2>

      <EmailThread thread={data.thread} />

      <div>{data.followup}</div>
      <div>{data.reply}</div>

      <InsightPanel insight={data.insight} />
    </div>
  );
}