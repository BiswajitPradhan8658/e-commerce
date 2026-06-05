import React from "react";
import { Button } from "./components/ui/button";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Navbar from "./components/Navbar";
import  Home  from "./pages/Home";
import  Signup  from "./pages/Signup";
import  Login  from "./pages/Login";
import  VerifyOTP  from "./pages/verifyOTP";
import  ForgotPassword  from "./pages/forgotPassword";
import Product from "./pages/Product";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import Checkout from "./pages/Checkout";
import OrderSuccess from "./pages/OrderSuccess";

const router = createBrowserRouter([
  {
    path: "/",
    element: <><Navbar /><Home /></>,
  },
  {
    path: "/signup",
    element: <><Signup /></>,
  },
  {
    path: "/login",
    element: <><Login /></>,
  },
  {
    path: "/verify-otp",
    element: <><VerifyOTP /></>,
  },
  {
    path: "/forgot-password",
    element: <><ForgotPassword /></>,
  },
  {
    path: "/products",
    element: <><Product /></>,
  },
  {
    path: "/cart",
    element: <><Cart /></>,
  },
  {
    path: "/profile",
    element: <><Profile /></>,
  },
  {
    path: "/checkout",
    element: <><Checkout /></>,
  },
  {
    path: "/order-success",
    element: <><OrderSuccess /></>,
  }
]);

function App() {
  return (
    <RouterProvider router={router} />
  )
}

export default App;