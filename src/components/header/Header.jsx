import './Header.css';
import { Link } from "react-router";

const Header = () => {
    return (
        <header id="navbar">
            <nav class="navbar">
    <a href="#inicio" class="logo">LOGO</a>
    <ul>
       <li><a href="#navbar">Inicio</a></li>
                    
                    <li><a href="#proyectos">Proyectos</a></li>
                    
                    <li><a href="#contacto">Contacto</a></li>

                     <Link to="/login">Ingresar</Link>
                      <Link to="/register">Registrar</Link>

    </ul>
  </nav>
        </header>
    )
}

export default Header