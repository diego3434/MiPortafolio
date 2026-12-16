import './Main.css';
import usuario from "../../assets/usuario.png";

const Main = () => {
  return (
     <main class="main" >
   

    <div class="avatar"> <img src={usuario} alt="Foto de perfil del usuario" width={200} height={200}/> </div>
    <h1>I code and I love what I <span>do!</span></h1>
    <p>Soy un estudiante en formación en el área de desarrollo de software, con conocimientos en tecnologías como Java, Python, HTML, CSS y Angular.</p>
    <p>Cuento con conocimientos en gestión de bases de datos PostgreSQL. Me interesa seguir fortaleciendo mis habilidades en programación y adquirir experiencia en la creación de aplicaciones web.</p>
    <div class="botones">
      <a href="#" class="btn btn-lleno">Contáctame</a>
      <a href="#" class="btn" download>Descargar CV</a>
    </div>
    <h3>Experiencia en:</h3>
    <ul class="tecnologias">
      <li>JS</li><li>N</li><li>HTML</li><li>CSS</li><li>⚛</li>
    </ul>
  </main>
  )
}

export default Main