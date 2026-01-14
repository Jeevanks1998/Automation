export default function ProgressChart({ approved, total }) {
  const percent = Math.round((approved / total) * 100);

  return (
    <div className="bg-white p-5 rounded shadow">
      <p className="mb-2">Completion</p>
      <div className="w-full bg-gray-200 h-3 rounded">
        <div
          className="bg-green-500 h-3 rounded"
          style={{ width: `${percent}%` }}
        />
      </div>
      <p className="mt-2 text-sm">{percent}% completed</p>
    </div>
  );
}
