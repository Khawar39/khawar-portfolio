import { skills } from '../data/skills';

function Skills() {
  return (
    <section className="skills section" id="skills">
      <div className="section-heading">
        <p className="section-kicker">Skills</p>
        <h2>Tools and technologies</h2>
        <p>
          Practical frontend skills used across the projects shown in this
          portfolio.
        </p>
      </div>

      <div className="skills-grid">
        {skills.map((skillGroup) => (
          <article className="skill-card" key={skillGroup.group}>
            <h3>{skillGroup.group}</h3>

            <div className="skill-tags">
              {skillGroup.items.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Skills;
