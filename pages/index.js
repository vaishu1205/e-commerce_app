import { useState } from "react";
import { useSession, signOut } from "next-auth/react";
import Link from "next/link";
import prisma from "../lib/prisma";

export default function Home({
  products,
  currentPage,
  totalPages,
  searchQuery,
}) {
  const { data: session } = useSession();
  const [addingToCart, setAddingToCart] = useState({});

  const handleAddToCart = async (productId) => {
    setAddingToCart((prev) => ({ ...prev, [productId]: true }));

    try {
      const response = await fetch("/api/cart", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, quantity: 1 }),
      });

      if (response.ok) {
        alert("Product added to cart!");
      } else if (response.status === 401) {
        alert("Please sign in to add items to cart");
      } else {
        alert("Failed to add to cart");
      }
    } catch (error) {
      alert("Error adding to cart");
    } finally {
      setAddingToCart((prev) => ({ ...prev, [productId]: false }));
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <nav className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Link
                href="/"
                className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent"
              >
                TechStore
              </Link>
            </div>

            <div className="flex items-center gap-4">
              {session ? (
                <>
                  <Link
                    href="/cart"
                    className="flex items-center gap-2 text-gray-700 hover:text-purple-600 transition-colors"
                  >
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                      />
                    </svg>
                    Cart
                  </Link>
                  <div className="flex items-center gap-3">
                    <span className="text-sm text-gray-600">
                      {session.user.name}
                    </span>
                    <button
                      onClick={() => signOut()}
                      data-testid="signout-button"
                      className="px-4 py-2 bg-gray-200 hover:bg-gray-300 text-gray-800 rounded-lg transition-colors"
                    >
                      Sign Out
                    </button>
                  </div>
                </>
              ) : (
                <Link
                  href="/api/auth/signin"
                  data-testid="signin-button"
                  className="px-6 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-semibold transition-all transform hover:scale-105 shadow-lg"
                >
                  Sign In
                </Link>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="bg-gradient-to-r from-purple-600 to-blue-600 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Discover Amazing Tech Products
          </h1>
          <p className="text-xl text-purple-100">
            Premium quality electronics at unbeatable prices
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 mb-12">
        <form
          method="GET"
          action="/"
          className="bg-white rounded-2xl shadow-xl p-6"
        >
          <div className="flex gap-4">
            <input
              type="text"
              name="q"
              data-testid="search-input"
              defaultValue={searchQuery}
              placeholder="Search for products..."
              className="flex-1 px-6 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none text-gray-800"
            />
            <button
              type="submit"
              data-testid="search-button"
              className="px-8 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-semibold transition-all shadow-lg"
            >
              Search
            </button>
          </div>
        </form>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {searchQuery && (
          <div className="mb-6">
            <p className="text-gray-600">
              Search results for:{" "}
              <span className="font-semibold text-gray-900">{searchQuery}</span>
            </p>
          </div>
        )}

        {products.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">No products found</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <div
                key={product.id}
                data-testid={`product-card-${product.id}`}
                className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group"
              >
                <Link href={`/products/${product.id}`}>
                  <div className="relative overflow-hidden bg-gray-100 aspect-square">
                    <img
                      src={product.imageUrl}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                </Link>

                <div className="p-5">
                  <Link href={`/products/${product.id}`}>
                    <h3 className="font-bold text-lg text-gray-900 mb-2 hover:text-purple-600 transition-colors line-clamp-2">
                      {product.name}
                    </h3>
                  </Link>

                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {product.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-purple-600">
                      ${product.price.toFixed(2)}
                    </span>

                    <button
                      onClick={() => handleAddToCart(product.id)}
                      disabled={addingToCart[product.id] || !session}
                      data-testid={`add-to-cart-button-${product.id}`}
                      className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                    >
                      {addingToCart[product.id] ? "Adding..." : "Add to Cart"}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="flex justify-center items-center gap-4 mt-12">
            {currentPage > 1 && (
              <Link
                href={`/?page=${currentPage - 1}${searchQuery ? `&q=${searchQuery}` : ""}`}
                data-testid="pagination-prev"
                className="px-6 py-3 bg-white hover:bg-gray-50 text-gray-800 rounded-lg font-semibold transition-all shadow-md"
              >
                ← Previous
              </Link>
            )}

            <span className="text-gray-700 font-medium">
              Page {currentPage} of {totalPages}
            </span>

            {currentPage < totalPages && (
              <Link
                href={`/?page=${currentPage + 1}${searchQuery ? `&q=${searchQuery}` : ""}`}
                data-testid="pagination-next"
                className="px-6 py-3 bg-white hover:bg-gray-50 text-gray-800 rounded-lg font-semibold transition-all shadow-md"
              >
                Next →
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export async function getServerSideProps(context) {
  const { q = "", page = "1" } = context.query;
  const productsPerPage = 12;
  const currentPage = parseInt(page);

  const where = q
    ? {
        OR: [
          { name: { contains: q, mode: "insensitive" } },
          { description: { contains: q, mode: "insensitive" } },
        ],
      }
    : {};

  const [products, totalCount] = await Promise.all([
    prisma.product.findMany({
      where,
      skip: (currentPage - 1) * productsPerPage,
      take: productsPerPage,
      orderBy: { createdAt: "desc" },
    }),
    prisma.product.count({ where }),
  ]);

  const totalPages = Math.ceil(totalCount / productsPerPage);

  return {
    props: {
      products: JSON.parse(JSON.stringify(products)),
      currentPage,
      totalPages,
      searchQuery: q,
    },
  };
}
