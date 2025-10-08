import ItemCount from "./itemcount";

const ItemDetail = ({ product }) => {
  return (
    <div style={{ background: "white", padding: "2rem", borderRadius: "10px" }}>
      <h2>{product.name}</h2>
      <img
        src={product.image}
        alt={product.name}
        style={{ width: "300px", height: "300px", objectFit: "cover" }}
      />
      <p>{product.description}</p>
      <h3>${product.price}</h3>
      <ItemCount stock={5} initial={1} />
    </div>
  );
};

export default ItemDetail;