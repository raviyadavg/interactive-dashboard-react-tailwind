import { PieChart, Pie, Cell, Tooltip } from "recharts";

const data = [
  { name: "A", value: 62 },
  { name: "B", value: 58 },
  { name: "C", value: 57 },
  { name: "D", value: 73 },
];

const COLORS = ["#ec4899", "#f59e0b", "#06b6d4", "#8b5cf6"];

export default function CategoryDonut({ onSelectCategory, selectedCategory }) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  const handleClick = (categoryName) => {
    onSelectCategory(selectedCategory === categoryName ? null : categoryName);
  };

  return (
    <div className="bg-white rounded-xl shadow p-4">
      <h2 className="font-semibold mb-3">Category Distribution</h2>

      <PieChart width={260} height={220}>
        <Pie
          data={data}
          dataKey="value"
          innerRadius={70}
          outerRadius={100}
          onClick={(entry) => handleClick(entry.name)}
        >
          {data.map((_, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => `${value} (${((value / total) * 100).toFixed(1)}%)`} />
      </PieChart>

      <div className="grid grid-cols-2 gap-2 text-sm mt-2">
        {data.map((item, i) => {
          const percentage = ((item.value / total) * 100).toFixed(1);
          return (
            <div
              key={i}
              className={`flex items-center gap-2 cursor-pointer p-1 rounded transition-all ${
                selectedCategory === item.name ? "bg-gray-200" : "hover:bg-gray-100"
              }`}
              onClick={() => handleClick(item.name)}
            >
              <span
                className="w-3 h-3 rounded-full"
                style={{ background: COLORS[i] }}
              />
              <span>{item.name} ({percentage}%)</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
