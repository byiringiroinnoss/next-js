import { products, categories } from "@/lib/products";
import ProductCard from "@/components/ProductCard";

export const metadata = {
  title: "Products - ABC Company",
  description: "Browse our collection of authentic Rwandan products",
};

export default function ProductsPage() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-gradient-to-r from-amber-600 to-orange-600 text-white">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold">All Products</h1>
          <p className="opacity-90 mt-1">{products.length} authentic Rwandan products</p>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Client-side Filtering */}
        <ProductsFilterGrid initialProducts={products} categories={categories} />

        {/* Products Grid - Server rendered initial state */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </main>
    </div>
  );
}

// Import client component for interactive filtering
import ProductsFilterGrid from "@/components/ProductsFilterGrid";
