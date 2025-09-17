import { useState } from "react";

function ColorBox() {
  const [color, setColor] = useState("white");

  return (
    <div>
      <h2>Bài 2: Color Box</h2>
      <div
        style={{
          width: "150px",
          height: "150px",
          backgroundColor: color,
          margin: "20px auto",
          border: "2px solid #333",
        }}
      ></div>

      <div>
        <button onClick={() => setColor("red")}>Đỏ</button>
        <button onClick={() => setColor("blue")}>Xanh</button>
        <button onClick={() => setColor("yellow")}>Vàng</button>
      </div>
    </div>
  );
}

export default ColorBox;
