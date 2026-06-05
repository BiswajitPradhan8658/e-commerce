import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingCart, User, Search } from "lucide-react";
import { Button } from "@/components/ui/button";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const handleLogout = () => {
    localStorage.removeItem("token");

    navigate("/login");
  };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link
            to="/"
            className="text-2xl font-bold text-black"
          >
            E-Kart
          </Link>

          {/* Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              to="/"
              className="hover:text-blue-600 transition"
            >
              Home
            </Link>

            <Link
              to="/products"
              className="hover:text-blue-600 transition"
            >
              Products
            </Link>

            <Link
              to="/cart"
              className="flex items-center gap-1 hover:text-blue-600 transition"
            >
              <ShoppingCart size={18} />
              Cart
            </Link>
          </div>

          {/* Search Box */}
          <div className="hidden md:flex items-center border rounded-lg px-3 py-2 w-72">
            <Search size={18} className="text-gray-500" />

            <input
              type="text"
              placeholder="Search products..."
              className="outline-none ml-2 w-full"
            />
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            {token ? (
              <>
                <Button
                  variant="outline"
                  className="flex items-center gap-2"
                    onClick={() => navigate("/profile")}
                >
                  <User size={18} />
                  Profile
                </Button>

                <Button
                  onClick={handleLogout}
                  variant="destructive"
                >
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Button
                  variant="outline"
                  onClick={() =>
                    navigate("/login")
                  }
                >
                  Login
                </Button>

                <Button
                  onClick={() =>
                    navigate("/signup")
                  }
                >
                  Signup
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;