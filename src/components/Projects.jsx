import ProjectCard from './ProjectCard';
import { projects } from '../data/projects';

function Projects() {
  return (
    <section className="projects section" id="projects">
      <div className="section-heading">
        <p className="section-kicker">Selected Work</p>
        <h2>Project Showcase</h2>
        <p>
          A focused collection of frontend projects built with React.js,
          JavaScript, APIs, localStorage, and responsive CSS.
        </p>
      </div>

      <div className="projects-list">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} index={index} />
        ))}
      </div>
    </section>
  );
}

export default Projects;
