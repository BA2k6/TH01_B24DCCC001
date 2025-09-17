function Cart({ items }) {
  const total = items.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ marginTop: "20px" }}>
      <h3>Giỏ hàng</h3>
      {items.length === 0 ? (
        <p>Chưa có sản phẩm nào</p>
      ) : (
        <ul>
          {items.map((item, index) => (
            <li key={index}>
              {item.name} - {item.price}₫
            </li>
          ))}
        </ul>
      )}
      <p><b>Tổng tiền:</b> {total}₫</p>
    </div>
  );
}
export default Cart;
