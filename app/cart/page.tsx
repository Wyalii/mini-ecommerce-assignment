"use client";
import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, removeFromCart, updateQuantity, clearCart, subtotal, total } =
    useCart();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handlePlaceOrder = async () => {
    try {
      setLoading(true);
      setError("");
      setSuccess("");

      const res = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          items: items.map((item) => ({
            productId: item._id,
            quantity: item.quantity,
          })),
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || "Failed to create order");
      }

      clearCart();
      setSuccess("Your order has been placed successfully!");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        {/* Page Heading */}
        <div className="mb-10">
          <p className="text-sm font-medium text-gray-500 uppercase tracking-widest mb-2">
            Your Shopping Bag
          </p>

          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Shopping Cart
          </h1>

          <p className="text-gray-500 mt-2">
            Review your items before placing your order.
          </p>
        </div>

        {/* Notifications */}
        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 rounded-xl p-4 mb-8 flex items-center gap-3">
            <span className="text-xl">✓</span>
            <p className="font-medium">{success}</p>
          </div>
        )}

        {error && (
          <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl p-4 mb-8">
            {error}
          </div>
        )}

        {/* Empty Cart */}
        {items.length === 0 ? (
          <div className="bg-white border border-gray-200 rounded-2xl py-20 px-6 text-center">
            <div className="text-5xl mb-5">🛒</div>

            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              Your cart is empty
            </h2>

            <p className="text-gray-500 mb-8">
              Looks like you haven't added anything to your cart yet.
            </p>

            <Link
              href="/"
              className="inline-block bg-gray-900 text-white px-7 py-3 rounded-xl font-medium hover:bg-gray-700 transition-colors"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            {/* Cart Items */}
            <section className="lg:col-span-2 bg-white border border-gray-200 rounded-2xl p-5 sm:p-7">
              <div className="flex items-center justify-between mb-6 pb-5 border-b border-gray-100">
                <h2 className="text-xl font-bold text-gray-900">Cart Items</h2>

                <span className="text-sm text-gray-500">
                  {items.reduce((sum, item) => sum + item.quantity, 0)} items
                </span>
              </div>

              <div className="space-y-7">
                {items.map((item) => (
                  <div
                    key={item._id}
                    className="flex flex-col sm:flex-row sm:items-center gap-5 pb-7 border-b border-gray-100 last:border-0 last:pb-0"
                  >
                    {/* Product Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full sm:w-28 h-48 sm:h-28 object-cover rounded-xl bg-gray-100"
                    />

                    {/* Product Information */}
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 text-lg">
                        {item.name}
                      </h3>

                      <p className="text-gray-500 text-sm mt-1">
                        ${item.price.toFixed(2)} per item
                      </p>

                      <button
                        onClick={() => removeFromCart(item._id)}
                        className="text-red-500 text-sm font-medium mt-3 hover:text-red-700 transition-colors"
                      >
                        Remove
                      </button>
                    </div>

                    {/* Quantity Controls */}
                    <div className="flex items-center justify-between sm:justify-end gap-6">
                      <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                        <button
                          onClick={() =>
                            updateQuantity(item._id, item.quantity - 1)
                          }
                          aria-label={`Decrease ${item.name} quantity`}
                          className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                          −
                        </button>

                        <span className="w-9 text-center text-sm font-semibold">
                          {item.quantity}
                        </span>

                        <button
                          onClick={() =>
                            updateQuantity(item._id, item.quantity + 1)
                          }
                          aria-label={`Increase ${item.name} quantity`}
                          className="px-3 py-2 text-gray-600 hover:bg-gray-100 transition-colors"
                        >
                          +
                        </button>
                      </div>

                      <p className="font-bold text-gray-900 min-w-20 text-right">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Order Summary */}
            <aside className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-7 lg:sticky lg:top-28">
              <h2 className="text-xl font-bold text-gray-900 mb-7">
                Order Summary
              </h2>

              <div className="space-y-4 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-gray-900">
                    ${subtotal.toFixed(2)}
                  </span>
                </div>

                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-medium text-green-600">Free</span>
                </div>
              </div>

              <div className="border-t border-gray-200 mt-6 pt-6 flex justify-between items-center">
                <span className="font-bold text-gray-900 text-lg">Total</span>

                <span className="font-bold text-2xl text-gray-900">
                  ${total.toFixed(2)}
                </span>
              </div>

              <button
                onClick={handlePlaceOrder}
                disabled={loading}
                className="w-full bg-gray-900 text-white py-3.5 rounded-xl mt-7 font-semibold hover:bg-gray-700 active:scale-[0.99] transition-all disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {loading ? "Placing Order..." : "Place Order"}
              </button>

              <button
                onClick={clearCart}
                disabled={loading}
                className="w-full text-gray-500 text-sm font-medium mt-4 hover:text-red-500 transition-colors disabled:opacity-50"
              >
                Clear Cart
              </button>

              <p className="text-xs text-gray-400 text-center mt-6">
                Your order will be securely processed.
              </p>
            </aside>
          </div>
        )}
      </div>
    </main>
  );
}
