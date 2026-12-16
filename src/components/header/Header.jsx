import './Header.css';

const Header = ({ children }) => {
    return (
        <header id="navbar">
            <nav class="navbar">
    <a href="#inicio" class="logo">LOGO</a>
    <ul>
      <li><a href="#inicio">Inicio</a></li>
      <li><a href="#proyectos">Proyectos</a></li>
      <li><a href="#experiencia">Experiencia</a></li>
      <li><a href="#contacto">Contacto</a></li>
    </ul>
  </nav>
        </header>
    )
}

export default Header