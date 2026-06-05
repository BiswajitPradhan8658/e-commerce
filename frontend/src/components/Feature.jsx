import React from "react";

function Feature() {
  const features = [
    {
      id: 1,
      icon: "🚚",
      title: "Free Shipping",
      description: "Free shipping on orders above ₹999",
    },
    {
      id: 2,
      icon: "🔒",
      title: "Secure Payment",
      description: "100% secure payment gateway",
    },
    {
      id: 3,
      icon: "🎁",
      title: "Best Deals",
      description: "Daily exciting offers and discounts",
    },
    {
      id: 4,
      icon: "⭐",
      title: "Quality Products",
      description: "Trusted by thousands of customers",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-4xl font-bold text-center mb-12">
          Why Shop With Us?
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className="bg-slate-50 rounded-2xl shadow-md p-6 text-center hover:shadow-xl transition"
            >
              <div className="text-5xl mb-4">
                {feature.icon}
              </div>

              <h3 className="text-xl font-bold mb-2">
                {feature.title}
              </h3>

              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Feature;