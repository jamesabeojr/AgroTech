import ProductCard from "../components/ProductCard";

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50 p-6">
      
      {/* Page Title */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold tracking-wide">
          Product List
        </h1>

        <button className="bg-black text-white px-4 py-2 rounded-lg text-sm hover:bg-gray-800 transition">
          + New Product
        </button>
      </div>

      {/* Main Layout */}
      <div className="flex gap-6">

        {/* Filters */}
        <div className="w-72 bg-white p-5 rounded-xl shadow-sm border">
          <h2 className="text-lg font-medium mb-4">Filters</h2>

          {/* Category */}
          <div className="mb-6">
            <p className="text-sm font-medium mb-2">Category</p>
            <div className="space-y-2 text-sm text-gray-600">
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Clothing
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Shoes
              </label>
              <label className="flex items-center gap-2">
                <input type="checkbox" />
                Accessories
              </label>
            </div>
          </div>

          {/* Price */}
          <div>
            <p className="text-sm font-medium mb-2">Price</p>
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="Min"
                className="w-full border rounded-md px-2 py-1 text-sm"
              />
              <input
                type="number"
                placeholder="Max"
                className="w-full border rounded-md px-2 py-1 text-sm"
              />
            </div>
          </div>
        </div>

        {/* Products Section */}
        <div className="flex-1">

          {/* Top Bar */}
          <div className="flex justify-between items-center mb-6">
            <input
              type="text"
              placeholder="Search product..."
              className="border px-4 py-2 rounded-lg w-64 text-sm"
            />

            <select className="border px-3 py-2 rounded-lg text-sm">
              <option>All</option>
              <option>Active</option>
              <option>Inactive</option>
            </select>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
              <ProductCard key={i} />
            ))}
          </div>

        </div>
      </div>
    </div>
  );
}