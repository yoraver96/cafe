import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import Menu from "./Menu.jsx";
import StaffView from "./StaffView.jsx";
import SalesView from "./SalesView.jsx";
import NavBar from "./NavBar.jsx";
import Footer from "./Footer.jsx";

import { db } from "./firebase.js";
import { ref, push, onValue } from "firebase/database";

const initialMenu = [
  { name: "Pizza", price: 499, image: "/src/assets/pizza.jpg" },
  { name: "Pasta", price: 299, image: "/src/assets/pasta.jpg" },
  { name: "Burger", price: 199, image: "/src/assets/burger.jpg" },
  { name: "Cappuccino", price: 149, image: "/src/assets/cappuccino.jpg" },
];

function App() {
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);

  // Listen for real-time updates from Realtime Database
  useEffect(() => {
    const ordersRef = ref(db, "orders");
    const unsubscribe = onValue(ordersRef, (snapshot) => {
      const data = snapshot.val();
      if (data) {
        const ordersArray = Object.keys(data).map((key) => ({
          id: key,
          ...data[key],
        }));
        setOrders(ordersArray);
      } else {
        setOrders([]);
      }
    });
    return () => unsubscribe();
  }, []);

  // ✅ Add to cart: increment quantity if exists
  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.name === item.name);
      if (existing) {
        return prev.map((i) =>
          i.name === item.name ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  // ✅ Remove from cart: decrement quantity or remove
  const removeFromCart = (name) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.name === name ? { ...i, quantity: i.quantity - 1 } : i
        )
        .filter((i) => i.quantity > 0)
    );
  };

  const placeOrder = async (clientName, clientPhone) => {
    if (!clientName) return alert("Client name is required!");
    if (cart.length === 0) return alert("Cart is empty!");

    const now = new Date();
    const newOrder = {
      client: clientName,
      phone: clientPhone || "",
      items: cart,
      status: "Pending",
      time: now.toLocaleTimeString(),
      date: now.toLocaleDateString(),
    };

    try {
      await push(ref(db, "orders"), newOrder);
      setCart([]);
      alert("Order placed!");
    } catch (error) {
      console.error("Error placing order:", error);
    }
  };

  return (
    <div>
      <NavBar />

      <Routes>
        <Route
          path="/"
          element={
            <Menu
              items={initialMenu}
              cart={cart}
              onAddToCart={addToCart}
              onRemoveFromCart={removeFromCart}
              onPlaceOrder={placeOrder}
            />
          }
        />
        <Route
          path="/staff"
          element={<StaffView orders={orders} setOrders={setOrders} />}
        />
        <Route path="/sales" element={<SalesView orders={orders} />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;
