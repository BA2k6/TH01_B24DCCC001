function Product({ name, price, onAdd }) {
  return (
    <div style={{ marginBottom: "8px" }}>
      {name} - {price}₫
      <button onClick={onAdd} style={{ marginLeft: "10px" }}>
        Thêm vào giỏ
      </button>
    </div>
  );
}
export default Product;
