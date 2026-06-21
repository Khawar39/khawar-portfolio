function Contact() {
  return (
    <section className="contact section" id="contact">
      <div className="contact-card">
        <p className="section-kicker">Contact</p>
        <h2>Interested in working together?</h2>
        <p>
          Interested in working together or discussing an internship
          opportunity? Feel free to reach out.
        </p>

        <div className="contact-actions">
          <a className="primary-button" href="mailto:khawarali180@gmail.com">
            Email Me
          </a>

          <a
            className="secondary-button"
            href="https://www.linkedin.com/in/khawar-hussain-k1234567/"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn Profile
          </a>
        </div>

        <div className="contact-details">
          <a href="mailto:khawarali180@gmail.com">khawarali180@gmail.com</a>
          <a
            href="https://www.linkedin.com/in/khawar-hussain-k1234567/"
            target="_blank"
            rel="noreferrer"
          >
            linkedin.com/in/khawar-hussain-k1234567
          </a>
        </div>
      </div>
    </section>
  );
}

export default Contact;
