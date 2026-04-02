export default function DealView({ onNext }: any) {
  return (
    <div className="bg-white/5 p-6 rounded-xl">
      <p>“Will get back to you”</p>

      <button
        onClick={onNext}
        className="mt-4 bg-blue-600 px-4 py-2 rounded"
      >
        Run AI
      </button>
    </div>
  );
}