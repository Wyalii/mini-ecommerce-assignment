"use client";

import { Product } from "@/types";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, items } = useCart();

  const isInCart = items.some((item) => item._id === product._id);

  return (
    <div className="group bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
      {/* Product Image */}
      <div className="bg-gray-100 aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
      </div>

      {/* Product Information */}
      <div className="p-5">
        <h2 className="text-lg font-semibold text-gray-900 mb-2 line-clamp-1">
          {product.name}
        </h2>

        <p className="text-sm text-gray-500 leading-relaxed line-clamp-2 min-h-10">
          {product.description}
        </p>

        {/* Price and Button */}
        <div className="mt-5">
          <p className="text-xl font-bold text-gray-900 mb-4">
            ${product.price.toFixed(2)}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="w-full bg-gray-900 text-white py-3 rounded-xl font-medium text-sm hover:bg-gray-700 active:scale-[0.98] transition-all duration-200"
          >
            {isInCart ? "Add More" : "Add to Cart"}
          </button>
        </div>
      </div>
    </div>
  );
}
