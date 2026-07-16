import Image from "next/image";

export default function ProductCard() {
  return (
    <div className="bg-white rounded-xl shadow-sm border p-4 hover:shadow-md transition">

      {/* Image */}
      <div className="relative h-40 mb-4">
        <Image
          src="/Images/1.jpg"
          alt="Product"
          fill
          className="object-contain rounded-lg"
        />
      </div>

      {/* Product Info */}
      <h3 className="text-sm font-medium text-gray-800">
        Apple AirPods Pro 2nd
      </h3>

      <div className="flex justify-between items-center mt-2">
        <span className="text-sm font-semibold">$230.00</span>
        <span className="text-yellow-500 text-sm">★ 4.6</span>
      </div>
    </div>
  );
}