import { Outlet, Link } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/loja">Loja</Link>
          </li>
          <li>
            <Link to="/lancamentos">Lancamentos</Link>
          </li>
          <li>
            <Link to="/liquidacao">Liquidacao</Link>
          </li>
          <li>
            <Link to="/liquidacao">Liquidacao</Link>
          </li>
          <li>
            <Link to="/novidades">Novidades</Link>
          </li>
          <li>
            <Link to="/quem-somos">Quem Somos</Link>
          </li>
         
        </ul>
      </nav>

      <Outlet />
    </div>
  )
};
export default Layout;