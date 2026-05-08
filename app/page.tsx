import { products, featuredProducts, categories } from "@/lib/products";
import ProductCard from "@/components/ProductCard";
import ProductsFilterGrid from "@/components/ProductsFilterGrid";

export const metadata = {
  title: "ABC Company | Premium Rwandan Products - Kimihurura Kigali",
  description: "Your trusted e-commerce destination. Discover authentic Rwandan coffee, crafts, tea, and more.",
};

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-600 to-orange-600 text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-2">ABC Company</h1>
            <p className="text-lg md:text-xl opacity-90">Premium Products from Kimihurura - Kigali</p>
            <p className="text-sm mt-2 opacity-75">Your trusted destination for authentic Rwandan products</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Featured Products */}
        <section className="mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-6 flex items-center">
            <span className="mr-2">⭐</span> Featured Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* All Products with Filtering */}
        <section id="products">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-800">All Products</h2>
            <div className="text-gray-600">
              <span className="font-semibold">{products.length}</span> products available
            </div>
          </div>

          {/* Client-side Filtering Component */}
          <ProductsFilterGrid initialProducts={products} categories={categories} />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">ABC Company</h3>
              <p className="text-gray-300 text-sm">Your premier e-commerce destination in Kimihurura, Kigali.</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Contact</h3>
              <p className="text-gray-300 text-sm">Kimihurura, Kigali City, Rwanda</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
              <p className="text-gray-300 text-sm">
                <a href="/" className="hover:text-amber-400">Home</a><br />
                <a href="/products" className="hover:text-amber-400">Products</a>
              </p>
            </div>
          </div>
          <div className="mt-8 pt-6 border-t border-gray-700 text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} ABC Company. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
