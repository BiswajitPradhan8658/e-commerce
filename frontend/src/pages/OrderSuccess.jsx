import React from "react";
import { CheckCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

function OrderSuccess() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4">
      <div className="bg-white rounded-3xl shadow-xl p-10 max-w-lg w-full text-center">

        <CheckCircle
          size={100}
          className="mx-auto text-green-500 mb-6"
        />

        <h1 className="text-4xl font-bold text-gray-800">
          Payment Successful 🎉
        </h1>

        <p className="text-gray-500 mt-4">
          Thank you for your purchase.
          Your order has been placed successfully.
        </p>

        <div className="bg-slate-100 rounded-xl p-4 mt-8">
          <p className="text-gray-600">
            Order Status
          </p>

          <h2 className="text-xl font-bold text-green-600">
            Confirmed
          </h2>
        </div>

        <div className="flex flex-col gap-4 mt-8">
          <Button
            onClick={() => navigate("/products")}
            className="w-full"
          >
            Continue Shopping
          </Button>

          <Button
            variant="outline"
            onClick={() => navigate("/")}
            className="w-full"
          >
            Go To Home
          </Button>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;