import khawarImage from '../assets/profile/khawar.webp';

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-content">
        <p className="section-kicker">Frontend Portfolio</p>
        <h1>Khawar Hussain</h1>
        <h2>Frontend / React Developer</h2>
        <p className="hero-description">
          I build responsive, modern, and user-friendly web applications using
          React.js, JavaScript, and clean UI design.
        </p>

        <div className="hero-actions">
          <a className="primary-button" href="#projects">
            View Projects
          </a>
          <a className="secondary-button" href="#contact">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-visual" aria-label="Portrait of Khawar Hussain">
        <div className="portrait-card">
          <img src={khawarImage} alt="Khawar Hussain portrait" />
        </div>

      </div>
    </section>
  );
}

export default Hero;
