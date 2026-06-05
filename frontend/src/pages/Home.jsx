import React from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Feature from "../components/Feature";
import Footer from "../components/Footer";

function Home() {
  const navigate = useNavigate();

  const featuredProducts = [
    {
      id: 1,
      name: "iPhone 15",
      price: "₹79,999",
      image: "https://picsum.photos/400?random=1",
    },
    {
      id: 2,
      name: "MacBook Air M4",
      price: "₹99,999",
      image: "https://picsum.photos/400?random=2",
    },
    {
      id: 3,
      name: "Nike Running Shoes",
      price: "₹3,499",
      image: "https://picsum.photos/400?random=3",
    },
    {
      id: 4,
      name: "Sony Headphones",
      price: "₹24,999",
      image: "https://picsum.photos/400?random=4",
    },
  ];

  return (
    <div className="bg-slate-100 min-h-screen">
      {/* HERO SECTION */}
      <section className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-6 py-24">
          <div className="grid md:grid-cols-2 gap-10 items-center">
            <div>
              <span className="bg-white text-blue-600 px-4 py-2 rounded-full text-sm font-semibold">
                🔥 Biggest Sale of the Year
              </span>

              <h1 className="text-5xl md:text-6xl font-bold mt-6 leading-tight">
                Discover Amazing Products at
                <span className="text-yellow-300">
                  {" "}Best Prices
                </span>
              </h1>

              <p className="mt-6 text-lg text-gray-200">
                Shop from thousands of products
                including mobiles, laptops,
                fashion, electronics and more.
              </p>

              <div className="flex gap-4 mt-8">
                <Button
                  size="lg"
                  className="bg-white text-black hover:bg-gray-200"
                  onClick={() => navigate("/products")}
                >
                  Shop Now
                </Button>

                <Button
                  size="lg"
                  variant="secondary"
                >
                  Learn More
                </Button>
              </div>
            </div>

            <div className="flex justify-center">
              <img
                src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=1000"
                alt="Shopping Banner"
                className="rounded-3xl shadow-2xl w-full max-w-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORY SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <h2 className="text-4xl font-bold text-center mb-10">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            "📱 Mobiles",
            "💻 Laptops",
            "🎧 Electronics",
            "👟 Fashion",
            "⌚ Accessories",
            "🪑 Furniture",
            "🏏 Sports",
            "🎮 Gaming",
          ].map((category, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-2xl shadow-md hover:shadow-xl transition cursor-pointer text-center font-semibold text-lg"
              onClick={() => navigate("/products")}
            >
              {category}
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <Feature />

      {/* FEATURED PRODUCTS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-4xl font-bold">
            Featured Products
          </h2>

          <Button
            onClick={() => navigate("/products")}
          >
            View All
          </Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={product.image}
                alt={product.name}
                className="w-full h-56 object-cover"
              />

              <div className="p-4">
                <h3 className="font-bold text-lg">
                  {product.name}
                </h3>

                <p className="text-green-600 font-semibold mt-2">
                  {product.price}
                </p>

                <Button
                  className="w-full mt-4"
                  onClick={() => navigate("/products")}
                >
                  View Product
                </Button>
              </div>
            </div>
          ))}
        </div>
      </section>

     

      {/* FOOTER */}
      <Footer />
    </div>
  );
}

export default Home;