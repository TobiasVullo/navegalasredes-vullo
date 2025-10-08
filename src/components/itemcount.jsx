import { useState } from "react";

const ItemCount = ({ stock, initial }) => {
  const [count, setCount] = useState(initial);

  const increase = () => count < stock && setCount(count + 1);
  const decrease = () => count > 1 && setCount(count - 1);

  return (
    <div>
      <div style={{ display: "flex", gap: "10px", justifyContent: "center" }}>
        <button onClick={decrease}>-</button>
        <p>{count}</p>
        <button onClick={increase}>+</button>
      </div>
      <button style={{ marginTop: "10px" }}>Agregar al carrito</button>
    </div>
  );
};

export default ItemCount;