import {useNavigate, Link } from 'react-router'
import "./Login.css"

const Login = () => {
    
const navigate = useNavigate()
 
  return (
    <div className="login-pagina">
      <form className="login-tarjeta" >
        <span className="login-icono">➜]</span>
        <h1>Iniciar sesión</h1>

        <label htmlFor="login-correo">Correo electrónico</label>
        <input id="login-correo" type="email" placeholder="correo@ejemplo.com" required />

        <label htmlFor="login-clave">Contraseña</label>
        <input id="login-clave" type="password" placeholder="••••••••" required />

        <button type="submit" className="login-btn login-btn-lleno">Ingresar</button>
        <button type="button" className="login-btn login-btn-borde" onClick={() => navigate('/')}>
          Regresar
        </button>

        <p className="login-texto">¿No tienes cuenta? <Link to="/register">Regístrate</Link></p>
      </form>
    </div>
  )
  
}

export default Login