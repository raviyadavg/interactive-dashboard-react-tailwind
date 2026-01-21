import { BarChart, Bar, XAxis, Tooltip } from "recharts";

const data = [
  { day: "10/8", value: 5 },
  { day: "10/9", value: 6 },
  { day: "10/10", value: 11 },
  { day: "10/11", value: 5 },
  { day: "10/12", value: 10 },
  { day: "10/13", value: 11 },
  { day: "10/14", value: 8 },
];

export default function ItemsBarChart() {
  return (
    <div className="bg-white rounded-xl shadow p-4">
      <div className="flex justify-between mb-2">
        <h2 className="font-semibold">Items by Day</h2>
        <div className="flex gap-2 text-xs">
          <button className="bg-purple-500 text-white px-2 rounded">7d</button>
          <button className="border px-2 rounded">30d</button>
          <button className="border px-2 rounded">All</button>
        </div>
      </div>

      <BarChart width={260} height={220} data={data}>
        <XAxis dataKey="day" />
        <Tooltip />
        <Bar dataKey="value" fill="#8b5cf6" radius={[6, 6, 0, 0]} />
      </BarChart>
    </div>
  );
}
