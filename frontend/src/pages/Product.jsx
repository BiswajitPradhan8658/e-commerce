import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { toast } from "sonner";

function Product() {
  const navigate = useNavigate();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      category: "Electronics",
      price: 1999,
      image:
        "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500",
    },
    {
      id: 2,
      name: "Smart Watch",
      category: "Electronics",
      price: 2999,
      image:
        "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500",
    },
    {
      id: 3,
      name: "Laptop",
      category: "Electronics",
      price: 54999,
      image:
        "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=500",
    },
    {
      id: 4,
      name: "Running Shoes",
      category: "Fashion",
      price: 3499,
      image:
        "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500",
    },
    {
      id: 5,
      name: "Bluetooth Speaker",
      category: "Electronics",
      price: 2499,
      image:
        "https://images.unsplash.com/photo-1589003077984-894e133dabab?w=500",
    },
    {
      id: 6,
      name: "Gaming Mouse",
      category: "Accessories",
      price: 1499,
      image:
        "https://images.unsplash.com/photo-1527814050087-3793815479db?w=500",
    },
    {
      id: 7,
      name: "Leather Wallet",
        category: "Fashion",
        price: 999,
        image:
          "https://images.unsplash.com/photo-1519741499290-9e5c8a1b9b1c?w=500",
      },

        {
            id: 8,
            name: "Sunglasses",
            category: "Accessories",
            price: 1299,
            image:
              "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500",
          },    
     {
        id: 9,
        name: "Backpack",
        category: "Accessories",
        price: 1999,
        image:
          "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=500",     

     },
     {
        id: 10,
        name: "Smartphone",
        category: "Electronics",
        price: 19999,
        image:
          "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=500",
     },
        {
        id: 11,
        name: "Denim Jacket",
        category: "Fashion",
        price: 2999,
        image:
            
            "https://images.unsplash.com/photo-1521334884684-d80222895322?w=500",
     },
     {  
        id: 12,
        name: "Wireless Earbuds",
        category: "Electronics",
        price: 1499,
        image:
          "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
     },
        {
        id: 13,
        name: "Fitness Tracker",
        category: "Electronics",
        price: 2499,
        image:
          "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=500",
        },
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase());

    const matchesCategory =
      selectedCategory === "All" ||
      product.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  const handleAddToCart = (product) => {
    const existingCart =
      JSON.parse(localStorage.getItem("cart")) || [];

    existingCart.push(product);

    localStorage.setItem(
      "cart",
      JSON.stringify(existingCart)
    );

    toast.success(`${product.name} added to cart`);

    setTimeout(() => {
      navigate("/cart");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-100 py-10">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-4xl font-bold mb-8">
          All Products
        </h1>

        {/* Search & Category Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-8">
          <input
            type="text"
            placeholder="Search Products..."
            value={searchTerm}
            onChange={(e) =>
              setSearchTerm(e.target.value)
            }
            className="border p-3 rounded-lg flex-1 bg-white"
          />

          <select
            value={selectedCategory}
            onChange={(e) =>
              setSelectedCategory(e.target.value)
            }
            className="border p-3 rounded-lg bg-white"
          >
            <option value="All">
              All Categories
            </option>
            <option value="Electronics">
              Electronics
            </option>
            <option value="Fashion">
              Fashion
            </option>
            <option value="Accessories">
              Accessories
            </option>
            <option value="Shoes">
              Shoes
            </option>
            <option value="Home Decor">
              Home Decor
            </option>
            <option value="Furniture">
              Furniture
            </option>
          </select>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((product) => (
              <div
                key={product.id}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 overflow-hidden"
              >
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-56 w-full object-cover"
                />

                <div className="p-4">
                  <span className="text-sm text-gray-500">
                    {product.category}
                  </span>

                  <h2 className="text-lg font-semibold mt-1">
                    {product.name}
                  </h2>

                  <p className="text-green-600 font-bold mt-2">
                    ₹{product.price}
                  </p>

                  <Button
                    className="w-full mt-4 flex items-center gap-2"
                    onClick={() =>
                      handleAddToCart(product)
                    }
                  >
                    <ShoppingCart size={18} />
                    Add To Cart
                  </Button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center text-xl font-semibold">
              No products found
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Product;