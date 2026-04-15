import foto from "../assets/perfil.jpg";

function Sobre() {
  return (
    <section className="sobre">
      <img src={foto} alt="Foto de Cristina" className="foto" />

      <h2>Sobre Mim</h2>
      <p>Sou psicóloga e estudante de Sistemas para Internet.</p>
    </section>
  );
}

export default Sobre;