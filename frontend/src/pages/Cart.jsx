import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Trash2, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

function Cart() {
  const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    const items =
      JSON.parse(localStorage.getItem("cart")) || [];

    setCartItems(items);
  }, []);

  const handleDelete = (indexToDelete) => {
    const updatedCart = cartItems.filter(
      (_, index) => index !== indexToDelete
    );

    setCartItems(updatedCart);

    localStorage.setItem(
      "cart",
      JSON.stringify(updatedCart)
    );

    toast.success("Item removed from cart");
  };

  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price),
    0
  );

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold mb-8">
          My Cart
        </h1>

        {cartItems.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center shadow-lg">
            <ShoppingCart
              size={80}
              className="mx-auto text-gray-400 mb-4"
            />

            <h2 className="text-3xl font-bold mb-2">
              Your Cart is Empty
            </h2>

            <p className="text-gray-500 mb-6">
              Looks like you haven't added
              anything yet.
            </p>

            <Button
              onClick={() =>
                navigate("/products")
              }
            >
              Continue Shopping
            </Button>
          </div>
        ) : (
          <>
            {/* Cart Items */}
            <div className="space-y-4">
              {cartItems.map((item, index) => (
                <div
                  key={index}
                  className="bg-white p-4 rounded-2xl shadow flex flex-col md:flex-row justify-between items-center gap-4"
                >
                  <div className="flex items-center gap-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-24 h-24 object-cover rounded-lg"
                    />

                    <div>
                      <h2 className="text-xl font-semibold">
                        {item.name}
                      </h2>

                      <p className="text-gray-500">
                        {item.category}
                      </p>

                      <p className="text-green-600 font-bold mt-2">
                        ₹{item.price}
                      </p>
                    </div>
                  </div>

                  <Button
                    variant="destructive"
                    onClick={() =>
                      handleDelete(index)
                    }
                  >
                    <Trash2 size={18} />
                  </Button>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="bg-white rounded-2xl shadow-lg mt-8 p-6">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">
                  Total Amount
                </h2>

                <span className="text-3xl font-bold text-green-600">
                  ₹{total}
                </span>
              </div>

              <div className="flex flex-col md:flex-row gap-4">
                <Button
                  variant="outline"
                  className="flex-1"
                  onClick={() =>
                    navigate("/products")
                  }
                >
                  Continue Shopping
                </Button>

                <Button
                  className="flex-1"
                  onClick={() =>
                    navigate("/checkout")
                  }
                >
                  Proceed To Checkout
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default Cart;