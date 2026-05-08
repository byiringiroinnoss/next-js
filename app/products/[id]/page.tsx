import { notFound } from "next/navigation";
import Link from "next/link";
import { products } from "@/lib/products";

interface ProductPageProps {
  params: {
    id: string;
  };
}

export async function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export default async function ProductPage({ params }: ProductPageProps) {
  const product = products.find(p => p.id === params.id);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb Navigation */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center space-x-2 text-sm">
            <Link
              href="/"
              className="text-amber-600 hover:text-amber-800 transition-colors"
            >
              Home
            </Link>
            <span className="text-gray-400">›</span>
            <Link
              href="/#products"
              className="text-amber-600 hover:text-amber-800 transition-colors"
            >
              Products
            </Link>
            <span className="text-gray-400">›</span>
            <span className="text-gray-600">{product.title}</span>
          </nav>
        </div>
      </div>

      {/* Product Detail */}
      <main className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
            {/* Product Image */}
            <div className="relative h-96 lg:h-[600px] bg-gradient-to-br from-amber-100 to-orange-100 flex items-center justify-center">
              <div className="text-9xl opacity-30">
                {product.category === "Beverages" && "☕"}
                {product.category === "Art & Crafts" && "🎨"}
                {product.category === "Fashion" && "👗"}
                {product.category === "Food" && "🍯"}
                {product.category === "Home Decor" && "🏺"}
                {product.category === "Books" && "📚"}
                {product.category === "Beauty" && "💄"}
              </div>
              {product.featured && (
                <div className="absolute top-4 left-4 bg-amber-500 text-white px-4 py-2 rounded-full font-bold">
                  Featured Product
                </div>
              )}
            </div>

            {/* Product Info */}
            <div className="p-8 lg:p-12">
              <div className="mb-4">
                <span className="inline-block bg-amber-100 text-amber-800 text-sm font-semibold px-3 py-1 rounded-full">
                  {product.category}
                </span>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                {product.title}
              </h1>

              {/* Rating */}
              <div className="flex items-center mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <svg
                      key={i}
                      className={`w-5 h-5 ${i < Math.floor(product.rating) ? "text-amber-400" : "text-gray-300"}`}
                      fill="currentColor"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
                <span className="ml-2 text-gray-600">
                  {product.rating} / 5.0
                </span>
              </div>

              {/* Description */}
              <p className="text-gray-600 text-lg leading-relaxed mb-8">
                {product.description}
              </p>

              {/* Price and Stock */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 p-6 bg-gray-50 rounded-lg">
                <div>
                  <p className="text-gray-500 text-sm mb-1">Price</p>
                  <p className="text-3xl font-bold text-green-600">
                    {product.price.toLocaleString()} RWF
                  </p>
                </div>
                <div className="mt-4 sm:mt-0 text-center sm:text-right">
                  <p className="text-gray-500 text-sm mb-1">Availability</p>
                  <span className={`inline-block px-4 py-2 rounded-full font-semibold ${
                    product.stock > 20 ? "bg-green-100 text-green-700" :
                    product.stock > 5 ? "bg-yellow-100 text-yellow-700" :
                    "bg-red-100 text-red-700"
                  }`}>
                    {product.stock > 0 ? `${product.stock} units in stock` : "Out of Stock"}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <button className="flex-1 bg-amber-600 text-white px-8 py-4 rounded-lg font-semibold text-lg hover:bg-amber-700 transition-colors flex items-center justify-center gap-2">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                  Add to Cart
                </button>
                <button className="flex-1 border-2 border-amber-600 text-amber-600 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-amber-50 transition-colors">
                  Buy Now
                </button>
              </div>

              {/* Back to Home Link */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <Link
                  href="/"
                  className="inline-flex items-center text-amber-600 hover:text-amber-800 font-semibold transition-colors"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to Home
                </Link>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-800 text-white mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-3">ABC Company</h3>
              <p className="text-gray-300 text-sm">
                Your premier e-commerce destination in Kimihurura, Kigali.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Contact</h3>
              <p className="text-gray-300 text-sm">
                Kimihurura, Kigali City<br />
                Rwanda
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
              <p className="text-gray-300 text-sm">
                <Link href="/" className="hover:text-amber-400">Home</Link><br />
                <Link href="/#products" className="hover:text-amber-400">Products</Link>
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
