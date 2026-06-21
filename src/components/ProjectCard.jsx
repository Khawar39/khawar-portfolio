function ProjectCard({ project, index }) {
  const projectNumber = String(index + 1).padStart(2, '0');

  return (
    <article className="project-card">
      <div className="project-content">
        <span className="project-number">{projectNumber}</span>
        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="tech-list">
          {project.techStack.map((tech) => (
            <span key={tech}>{tech}</span>
          ))}
        </div>

        <a
          className="project-link"
          href={project.liveLink}
          target="_blank"
          rel="noreferrer"
        >
          View Live Demo
          <span>↗</span>
        </a>
      </div>

      <div className="project-preview">
        <div className="desktop-frame">
          <img
            src={project.desktopImage}
            alt={`${project.title} desktop screenshot`}
          />
        </div>

        <div className="mobile-frame">
          <img
            src={project.mobileImage}
            alt={`${project.title} mobile screenshot`}
          />
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
