import { Product } from "@/types";
import ProductCard from "@/components/ProductCard";

async function getProducts(): Promise<Product[]> {
  const res = await fetch("http://localhost:3000/api/products", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch products");
  }

  const data = await res.json();
  return data.products;
}

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-12">
        {/* Hero Section */}
        <section className="mb-14">
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-500 mb-3">
            Welcome to our store
          </p>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-gray-900 mb-4">
            Find Your Next
            <span className="text-gray-500"> Favorite Thing.</span>
          </h1>

          <p className="text-gray-500 text-base sm:text-lg max-w-xl leading-relaxed">
            Explore our collection of products, discover something new, and find
            exactly what you're looking for.
          </p>
        </section>

        {/* Products Section */}
        <section>
          <div className="flex items-center justify-between mb-7">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Our Products</h2>
              <p className="text-sm text-gray-500 mt-1">
                Explore our latest collection
              </p>
            </div>

            <span className="text-sm text-gray-500">
              {products.length} products
            </span>
          </div>

          {products.length === 0 ? (
            <div className="bg-white border border-gray-200 rounded-xl p-12 text-center">
              <h3 className="text-lg font-semibold text-gray-800">
                No products available
              </h3>
              <p className="text-gray-500 text-sm mt-2">
                Check back later for new products.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
