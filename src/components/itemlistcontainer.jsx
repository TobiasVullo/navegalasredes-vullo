import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { getProducts, getProductsByCategory } from "../data/products";
import ItemList from "./itemlist";

function ItemListContainer() {
  const [items, setItems] = useState([]);
  const { categoriaId } = useParams();

  useEffect(() => {
    const asyncFn = categoriaId ? getProductsByCategory : getProducts;
    asyncFn(categoriaId).then(setItems);
  }, [categoriaId]);

  return (
    <div>
      <h2>Productos</h2>
      <ItemList items={items} />
    </div>
  );
}

export default ItemListContainer;
