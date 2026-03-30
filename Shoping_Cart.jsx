import React, { useState, useEffect } from "react";

export default function ShoppingCart() {
  const [products] = useState([
    { id: 1, name: "Shirt", price: 500 },
    { id: 2, name: "Shoes", price: 1500 },
    { id: 3, name: "Watch", price: 2500 }
  ]);

  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);
  const [itemCount, setItemCount] = useState(0);

  // 🔁 Recalculate total + count
  useEffect(() => {
    let totalPrice = 0;
    let count = 0;

    cart.forEach((item) => {
      totalPrice += item.price * item.qty;
      count += item.qty;
    });

    setTotal(totalPrice);
    setItemCount(count);
  }, [cart]);

  // ➕ Add item
  const addToCart = (product) => {
    const exists = cart.find((item) => item.id === product.id);

    if (exists) {
      setCart(
        cart.map((item) =>
          item.id === product.id
            ? { ...item, qty: item.qty + 1 }
            : item
        )
      );
    } else {
      setCart([...cart, { ...product, qty: 1 }]);
    }
  };

  // ➖ Remove item completely
  const removeItem = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  // 🔄 Update quantity
  const updateQty = (id, newQty) => {
    if (newQty < 1) return;

    setCart(
      cart.map((item) =>
        item.id === id ? { ...item, qty: newQty } : item
      )
    );
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>🛒 Shopping Cart ({itemCount})</h2>

      {/* Products */}
      <h3>Products</h3>
      {products.map((p) => (
        <div key={p.id}>
          {p.name} - ₹{p.price}
          <button onClick={() => addToCart(p)}>Add</button>
        </div>
      ))}

      {/* Cart */}
      <h3>Cart</h3>
      {cart.length === 0 && <p>Cart is empty</p>}

      {cart.map((item) => (
        <div key={item.id}>
          {item.name} - ₹{item.price} × {item.qty}

          <button onClick={() => updateQty(item.id, item.qty + 1)}>
            +
          </button>
          <button onClick={() => updateQty(item.id, item.qty - 1)}>
            -
          </button>

          <button onClick={() => removeItem(item.id)}>
            Remove
          </button>
        </div>
      ))}

      {/* Total */}
      <h3>Total: ₹{total}</h3>
    </div>
  );
}