import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { useLocation, useNavigate } from "react-router-dom";
import { toast } from "sonner";

function VerifyOTP() {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  const [otp, setOtp] = useState([
    "",
    "",
    "",
    "",
    "",
    "",
  ]);

  const inputRefs = useRef([]);

  const handleChange = (index, value) => {
    if (!/^\d*$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (
      e.key === "Backspace" &&
      !otp[index] &&
      index > 0
    ) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const otpValue = otp.join("");

    if (otpValue.length !== 6) {
      toast.error("Please enter a valid 6-digit OTP");
      return;
    }

    try {
      const response = await fetch(
        "http://localhost:3000/api/users/verify-otp",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            email,
            otp: otpValue,
          }),
        }
      );

      const data = await response.json();

      if (response.ok) {
        toast.success(
          "OTP Verified Successfully 🎉",
          {
            description:
              "Your account has been verified. Please login to continue.",
          }
        );

        setTimeout(() => {
          navigate("/login");
        }, 2000);
      } else {
        toast.error("Verification Failed ❌", {
          description: data.message,
        });
      }
    } catch (error) {
      console.error(error);

      toast.error("Server Error ❌", {
        description:
          "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        <h1 className="text-3xl font-bold text-center mb-2">
          Verify OTP
        </h1>

        <p className="text-center text-gray-500 mb-2">
          We've sent a verification code to
        </p>

        <p className="text-center font-medium mb-8">
          {email}
        </p>

        <form onSubmit={handleSubmit}>
          <div className="flex justify-center gap-3 mb-8">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) =>
                  (inputRefs.current[index] = el)
                }
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) =>
                  handleChange(
                    index,
                    e.target.value
                  )
                }
                onKeyDown={(e) =>
                  handleKeyDown(index, e)
                }
                className="
                  w-12
                  h-14
                  text-center
                  text-xl
                  font-bold
                  border-2
                  rounded-lg
                  focus:outline-none
                  focus:ring-2
                  focus:ring-black
                  focus:border-black
                "
              />
            ))}
          </div>

          <Button
            type="submit"
            className="w-full"
          >
            Verify OTP
          </Button>

          <div className="text-center mt-6">
            <button
              type="button"
              className="text-sm text-blue-600 hover:underline"
            >
              Resend OTP
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default VerifyOTP;