import Product from "./Product";

function ProductList({ products, addToCart }) {
  return (
    <div>
      <h3>Sản phẩm</h3>
      {products.map((p, index) => (
        <Product
          key={index}
          name={p.name}
          price={p.price}
          onAdd={() => addToCart(p)}
        />
      ))}
    </div>
  );
}
export default ProductList;
