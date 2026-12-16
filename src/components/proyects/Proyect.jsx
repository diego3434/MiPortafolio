import './Proyect.css';

const Proyect = () => {
  return (
     <section class="proyectos" id="proyectos">
    <h2>PROJECTS</h2>
    <div class="carrusel">
      <span class="flecha">⬅</span>
      <a href="#" class="card">
        <div class="portada html">PProyecto en <b>HTML</b></div>
        <div class="info"><div><small>Click para visitar</small><strong>HTML</strong></div><span>↗</span></div>
      </a>
      <a href="#" class="card">
        <div class="portada css">Proyecto en  <b>CSS </b></div>
        <div class="info"><div><small>Click para visitar</small><strong>CSS</strong></div><span>↗</span></div>
      </a>
      <span class="flecha">➡</span>
    </div>
  </section>
  )
}

export default Proyect