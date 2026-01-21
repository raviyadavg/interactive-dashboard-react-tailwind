export default function Header() {
  return (
    <div className="bg-white rounded-xl shadow p-4 flex items-start gap-3">
      <div className="bg-purple-500 text-white p-2 rounded-lg">📊</div>
      <div>
        <h1 className="text-lg font-semibold text-purple-600">
          Interactive Dashboard
        </h1>
        <p className="text-sm text-gray-500">
          Click chart segments or bars to filter the data table.
        </p>
      </div>
    </div>
  );
}
