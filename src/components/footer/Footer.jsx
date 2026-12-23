import './Footer.css';

const Footer = () => {
  return (
    <footer class="footer" id="contacto" >
    <div class="contenedor">
      <h3>Contacto</h3>
      <p>Estudiante en formación en desarrollo de software, con conocimientos en tecnologías frontend y backend. Interesado en aprender nuevas tecnologías y desarrollar soluciones informáticas funcionales e innovadoras.</p>
      <a href="#">diegotoapantayanchaguano@gmail.com</a>
      <div className="footer__icons">
                    <a href="#" className="fab fa-facebook"></a>
                    <a href="#" className="fab fa-x-twitter"></a>
                    <a href="#" className="fab fa-github"></a>
                    <a href="#" className="fab fa-whatsapp"></a>
                </div>
    </div>
  </footer>
  )
}

export default Footer