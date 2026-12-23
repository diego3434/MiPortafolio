
import { useNavigate, Link } from 'react-router'
import "./Register.css"

const Register = () => {
   const navigate = useNavigate()


  return (

     <div className="registro-pagina">
      <form className="registro-tarjeta" >
        <span className="registro-icono">👤+</span>
        <h1>Registro</h1>

        <label htmlFor="registro-nombre">Nombre</label>
        <input id="registro-nombre" type="text" placeholder="Tu nombre" required />

        <label htmlFor="registro-correo">Correo electrónico</label>
        <input id="registro-correo" type="email" placeholder="correo@ejemplo.com" required />

        <label htmlFor="registro-clave">Contraseña</label>
        <input id="registro-clave" type="password" placeholder="••••••••" required />

        <button type="submit" className="registro-btn registro-btn-lleno">
          Continuar al inicio de sesión
        </button>
        <button type="button" className="registro-btn registro-btn-borde" onClick={() => navigate('/')}>
          Regresar
        </button>

        <p className="registro-texto">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
      </form>
    </div>
  )
}

export default Register