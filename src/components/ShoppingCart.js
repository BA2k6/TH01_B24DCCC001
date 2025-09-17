import { useState } from "react";
import ProductList from "./ProductList";
import Cart from "./Cart";

function ShoppingCart() {
  const [cart, setCart] = useState([]);

  const products = [
    { name: "Sách", price: 10000 },
    { name: "Bút", price: 5000 },
    { name: "Vở", price: 7000 },
  ];

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <h2>Bài 3: Giỏ hàng</h2>
      <ProductList products={products} addToCart={addToCart} />
      <Cart items={cart} />
    </div>
  );
}

export default ShoppingCart;
