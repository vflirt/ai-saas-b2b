export default function EmailThread({ thread }: any) {
  return (
    <div className="space-y-3">
      {thread.map((m: any, i: number) => (
        <div key={i} className="bg-gray-700 p-3 rounded">
          {m.text}
        </div>
      ))}
    </div>
  );
}