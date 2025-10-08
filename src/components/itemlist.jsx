import Item from "./item";

function ItemList({ items }) {
  return (
    <div>
      {items.map(prod => (
        <Item key={prod.id} {...prod} />
      ))}
    </div>
  );
}

export default ItemList;
