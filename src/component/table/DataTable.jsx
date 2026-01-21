import { useState } from "react";
import { tableData } from "../../data/mockData";

export default function DataTable({ selectedStatus, selectedCategory }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredData = tableData.filter((item) => {
    const searchLower = searchTerm.toLowerCase();
    
    // Filter by search term (title or status)
    const matchesSearch =
      item.title.toLowerCase().includes(searchLower) ||
      item.status.toLowerCase().includes(searchLower);
    
    // Filter by selected status
    const matchesStatus = selectedStatus ? item.status === selectedStatus : true;
    
    // Filter by selected category
    const matchesCategory = selectedCategory ? item.category === selectedCategory : true;
    
    return matchesSearch && matchesStatus && matchesCategory;
  });

  return (
    <div className="bg-white rounded-xl shadow p-4 mt-8">
      <div className="flex justify-between mb-4">
        <div>
          <h2 className="font-semibold">Data Items</h2>
        </div>
        <input
          className="border rounded px-3 py-1 text-sm"
          placeholder="Search by title or status..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-sm border-collapse">
          <thead className="bg-gray-100">
            <tr>
              <th className="p-3 text-left font-semibold border-b">ID</th>
              <th className="p-3 text-left font-semibold border-b">Title</th>
              <th className="p-3 text-left font-semibold border-b">Category</th>
              <th className="p-3 text-left font-semibold border-b">Status</th>
              <th className="p-3 text-left font-semibold border-b">Date</th>
              <th className="p-3 text-left font-semibold border-b">Amount</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item) => (
                <tr key={item.id} className="border-t hover:bg-gray-50">
                  <td className="p-3 text-left">{item.id}</td>
                  <td className="p-3 text-left">{item.title}</td>
                  <td className="p-3 text-left">{item.category}</td>
                  <td className="p-3 text-left">{item.status}</td>
                  <td className="p-3 text-left">{item.date}</td>
                  <td className="p-3 text-left">₹{item.amount.toLocaleString()}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="p-4 text-center text-gray-500">
                  No items found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
