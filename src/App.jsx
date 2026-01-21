import { useState } from "react";
import Header from "./component/layout/Header";
import StatusDonut from "./component/charts/StatusDonut";
import CategoryDonut from "./component/charts/CategoryDonut";
import ItemsBarChart from "./component/charts/ItemsBarChart";
import DataTable from "./component/table/DataTable";

export default function App() {
  const [selectedStatus, setSelectedStatus] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleClearAll = () => {
    setSelectedStatus(null);
    setSelectedCategory(null);
  };

  const hasFilters = selectedStatus || selectedCategory;

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 to-purple-50 p-6">
      <Header />

      {hasFilters && (
        <div className="mb-6 p-3 bg-gray-50 rounded-lg border border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 flex-wrap">
              <span className="text-sm font-medium text-gray-700">Active Filters:</span>
              {selectedStatus && (
                <div className="flex items-center gap-2 bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm">
                  <span>Status: <strong>{selectedStatus}</strong></span>
                  <button
                    onClick={() => setSelectedStatus(null)}
                    className="ml-1 font-bold hover:text-blue-600 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              )}
              {selectedCategory && (
                <div className="flex items-center gap-2 bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm">
                  <span>Category: <strong>{selectedCategory}</strong></span>
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="ml-1 font-bold hover:text-purple-600 cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              )}
            </div>
            {hasFilters && (
              <button
                onClick={handleClearAll}
                className="text-xs text-gray-600 hover:text-gray-900 underline cursor-pointer"
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
        <StatusDonut onSelectStatus={setSelectedStatus} selectedStatus={selectedStatus} />
        <CategoryDonut onSelectCategory={setSelectedCategory} selectedCategory={selectedCategory} />
        <ItemsBarChart />
      </div>

      <DataTable 
        selectedStatus={selectedStatus} 
        selectedCategory={selectedCategory}
        onClearStatus={() => setSelectedStatus(null)}
        onClearCategory={() => setSelectedCategory(null)}
        onClearAll={handleClearAll}
      />
    </div>
  );
}
