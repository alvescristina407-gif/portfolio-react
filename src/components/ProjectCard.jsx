function ProjectCard({ titulo, descricao }) {
  return (
    <div className="card">
      <h3>{titulo}</h3>
      <p>{descricao}</p>
      <button>Ver mais</button>
    </div>
  );
}

export default ProjectCard;