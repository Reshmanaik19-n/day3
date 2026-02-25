"use client";

import { useState, useEffect } from "react";

export default function Page() {
  const [activePage, setActivePage] = useState("home");
  const [cart, setCart] = useState([]);

  const products = [
    { id: 1, name: "Notebook", price: 50, image: "https://via.placeholder.com/200" },
    { id: 2, name: "Pen", price: 20, image: "https://images.unsplash.com/photo-1583484963886-cfe2bff2945f" },
    { id: 3, name: "Bag", price: 500, image: "data:image/jpeg;base64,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" },
    { id: 4, name: "Bottle", price: 150, image: "https://via.placeholder.com/200data:image/jpeg;base64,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" },
  ];

  // Load cart
  useEffect(() => {
    const saved = localStorage.getItem("cart");
    if (saved) setCart(JSON.parse(saved));
  }, []);

  // Save cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const increase = (id) => {
    setCart(
      cart.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decrease = (id) => {
    setCart(
      cart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const tax = subtotal * 0.1;
  const total = subtotal + tax;

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const checkout = () => {
    alert("Order placed successfully!");
    setCart([]);
  };

  return (
    <div className="min-h-screen bg-gray-100">

      {/* NAVBAR */}
      <nav className="bg-purple-700 text-white p-4 flex justify-between items-center">
        <h1 className="text-xl font-bold">🛍 MyStore</h1>
        <div className="space-x-6">
          <button onClick={() => setActivePage("home")}>Home</button>
          <button onClick={() => setActivePage("shop")}>Shop</button>
          <button onClick={() => setActivePage("cart")}>
            Cart ({totalItems})
          </button>
          <button onClick={() => setActivePage("contact")}>Contact</button>
        </div>
      </nav>

      {/* HOME */}
      {activePage === "home" && (
        <div className="flex items-center justify-center h-[80vh]">
          <h2 className="text-4xl font-bold">
            Welcome to MyStore 🛒
          </h2>
        </div>
      )}

      {/* SHOP */}
      {activePage === "shop" && (
        <div className="p-8 grid md:grid-cols-4 gap-6">
          {products.map((product) => (
            <div key={product.id} className="bg-white p-4 rounded shadow">
              <img src={product.image} className="mb-4 w-full rounded" />
              <h3 className="font-semibold">{product.name}</h3>
              <p>₹{product.price}</p>
              <button
                onClick={() => addToCart(product)}
                className="mt-3 bg-purple-600 text-white px-4 py-2 rounded w-full"
              >
                Add to Cart
              </button>
            </div>
          ))}
        </div>
      )}

      {/* CART PAGE */}
      {activePage === "cart" && (
        <div className="p-8">
          <h2 className="text-2xl font-bold mb-6">Your Cart</h2>

          {cart.length === 0 ? (
            <p>Cart is empty</p>
          ) : (
            <>
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex justify-between items-center bg-white p-4 mb-4 rounded shadow"
                >
                  <div>
                    <h3>{item.name}</h3>
                    <p>₹{item.price}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() => decrease(item.id)}
                      className="bg-red-500 text-white px-3 rounded"
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      onClick={() => increase(item.id)}
                      className="bg-green-500 text-white px-3 rounded"
                    >
                      +
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="bg-gray-700 text-white px-3 rounded"
                    >
                      Remove
                    </button>
                  </div>
                </div>
              ))}

              {/* ORDER SUMMARY */}
              <div className="bg-white p-6 rounded shadow mt-6">
                <p>Subtotal: ₹{subtotal.toFixed(2)}</p>
                <p>Tax (10%): ₹{tax.toFixed(2)}</p>
                <p className="font-bold text-lg">
                  Total: ₹{total.toFixed(2)}
                </p>

                <button
                  onClick={checkout}
                  className="mt-4 bg-purple-700 text-white w-full py-2 rounded"
                >
                  Checkout
                </button>
              </div>
            </>
          )}
        </div>
      )}

      {/* CONTACT */}
      {activePage === "contact" && (
        <div className="flex items-center justify-center h-[80vh]">
          <div className="bg-white p-8 rounded shadow text-center">
            <h2 className="text-2xl font-bold mb-4">Contact Us</h2>
            <p>Email: support@mystore.com</p>
            <p>Phone: +91 9876543210</p>
            <p>Location: India</p>
          </div>
        </div>
      )}
    </div>
  );
}
