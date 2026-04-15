function Projetos() {
  const projetos = [
    {
      titulo: "App de Restaurantes",
      descricao: "Avalia tempo de espera e qualidade.",
      link: "https://github.com/alvescristina407-gif/Portfolio"
    },
    {
      titulo: "Portfólio Web",
      descricao: "Site pessoal desenvolvido com HTML, CSS e JS.",
      link: "https://alvescristina407-gif.github.io/Portfolio/"
    }
  ];

  return (
    <section className="projetos">
      <h2>Meus Projetos</h2>

      <div className="container-projetos">
        {projetos.map((p, index) => (
          <div className="card" key={index}>
            <h3>{p.titulo}</h3>
            <p>{p.descricao}</p>

            <a href={p.link} target="_blank">
              Ver projeto →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projetos;