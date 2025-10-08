const products = [
  { id: 1, name: "Remera Nike", category: "ropa", price: 25000 },
  { id: 2, name: "Celular Samsung", category: "electronica", price: 350000 },
  { id: 3, name: "Pantalón Adidas", category: "ropa", price: 30000 },
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products), 1000);
  });
};

export const getProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products.find(p => p.id === Number(id))), 1000);
  });
};

export const getProductsByCategory = (category) => {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products.filter(p => p.category === category)), 1000);
  });
};

