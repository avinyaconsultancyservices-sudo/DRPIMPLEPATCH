import React, { useState } from "react";
import BasketDrawer from "./BasketDrawer";

export default function ParentDemo() {
  const [basketOpen, setBasketOpen] = useState(false);
  const [cartQty, setCartQty] = useState(1);

  const addToCart = (amount) => {
    setCartQty((prev) => prev + amount);
  };

  const removeFromCart = () => {
    setCartQty((prev) => (prev > 0 ? prev - 1 : 0));
  };

  const removeItem = () => {
    setCartQty(0);
  };

  return (
    <>
      <button onClick={() => setBasketOpen(true)}>Open Basket</button>
      <BasketDrawer
        basketOpen={basketOpen}
        setBasketOpen={setBasketOpen}
        cartQty={cartQty}
        addToCart={addToCart}
        removeFromCart={removeFromCart}
        removeItem={removeItem}
      />
    </>
  );
}
