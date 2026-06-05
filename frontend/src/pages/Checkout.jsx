import React from "react";
import axios from "axios";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";

function Checkout() {
  const navigate = useNavigate();

  const handlePayment = async () => {
    try {
      // Create order from backend
      const { data } = await axios.post(
        "http://localhost:3000/api/payments/create-order",
        {
          amount: 1000,
        }
      );

      console.log("Order Response:", data);

      if (!window.Razorpay) {
        toast.error("Razorpay SDK not loaded");
        return;
      }

      const options = {
        key: "rzp_test_SwFCtVnREEVOUY", // Replace with your Key ID

        amount: data.order.amount,

        currency: data.order.currency,

        name: "E-Kart",

        description: "Product Purchase",

        image:
          "https://cdn-icons-png.flaticon.com/512/3081/3081559.png",

        order_id: data.order.id,

        handler: async function (response) {
          console.log(
            "Payment Success:",
            response
          );

          toast.success(
            "Payment Successful 🎉"
          );

          navigate("/order-success");
        },

        prefill: {
          name: "Customer",
          email: "customer@gmail.com",
          contact: "9999999999",
        },

        notes: {
          address: "E-Kart Corporate Office",
        },

        theme: {
          color: "#2563eb",
        },

        modal: {
          ondismiss: function () {
            toast.error(
              "Payment Cancelled"
            );
          },
        },
      };

      const razorpay =
        new window.Razorpay(options);

      razorpay.open();
    } catch (error) {
      console.error(error);

      toast.error(
        "Failed to initiate payment"
      );
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-xl p-10 w-full max-w-md text-center">
        <h1 className="text-3xl font-bold mb-4">
          Checkout
        </h1>

        <p className="text-gray-500 mb-6">
          Complete your payment securely using
          Razorpay.
        </p>

        <div className="bg-slate-100 rounded-xl p-6 mb-6">
          <h2 className="text-xl font-semibold">
            Total Amount
          </h2>

          <p className="text-4xl font-bold text-green-600 mt-2">
            ₹1000
          </p>
        </div>

        <Button
          onClick={handlePayment}
          className="w-full h-12 text-lg"
        >
          Pay ₹1000
        </Button>
      </div>
    </div>
  );
}

export default Checkout;