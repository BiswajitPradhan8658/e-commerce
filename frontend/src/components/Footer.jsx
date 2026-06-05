import React from "react";
import { Link } from "react-router-dom";
import {
  Mail,
  Phone,
  MapPin,
  ShoppingBag,
} from "lucide-react";

function Footer() {
  return (
    <footer className="bg-gray-950 text-white mt-20">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Company Info */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <ShoppingBag size={28} />
              <h2 className="text-2xl font-bold">
                E-Kart
              </h2>
            </div>

            <p className="text-gray-400 leading-7">
              Your one-stop destination for
              electronics, fashion, furniture,
              sports accessories and much more.
            </p>

            <div className="flex gap-4 mt-5 text-2xl">
              <span className="cursor-pointer hover:scale-110 transition">
                📷
              </span>

              <span className="cursor-pointer hover:scale-110 transition">
                🐦
              </span>

              <span className="cursor-pointer hover:scale-110 transition">
                💼
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Quick Links
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>
                <Link
                  to="/"
                  className="hover:text-white"
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  to="/products"
                  className="hover:text-white"
                >
                  Products
                </Link>
              </li>

              <li>
                <Link
                  to="/cart"
                  className="hover:text-white"
                >
                  Cart
                </Link>
              </li>

              <li>
                <Link
                  to="/profile"
                  className="hover:text-white"
                >
                  Profile
                </Link>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Categories
            </h3>

            <ul className="space-y-3 text-gray-400">
              <li>📱 Mobiles</li>
              <li>💻 Laptops</li>
              <li>🎧 Electronics</li>
              <li>👟 Fashion</li>
              <li>⌚ Accessories</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              Contact Us
            </h3>

            <div className="space-y-4 text-gray-400">
              <div className="flex items-center gap-3">
                <Mail size={18} />
                <span>support@ekart.com</span>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} />
                <span>+91 9876543210</span>
              </div>

              <div className="flex items-center gap-3">
                <MapPin size={18} />
                <span>Bhubaneswar, Odisha</span>
              </div>
            </div>
          </div>

        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 mt-10 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
            <p>
              © {new Date().getFullYear()} E-Kart.
              All Rights Reserved.
            </p>

            <p className="mt-2 md:mt-0">
              Made with ❤️ using React & Tailwind CSS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;