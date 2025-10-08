import { Link } from "react-router-dom";

const NavBar = () => {
  return (
    <nav>
      <h1>Mi Tienda React</h1>
      <div>
        <Link to="/">Inicio</Link>
        <Link to="/category/remeras">Remeras</Link>
        <Link to="/category/pantalones">Pantalones</Link>
        <Link to="/category/zapatillas">Zapatillas</Link>
      </div>
    </nav>
  );
};

export default NavBar;