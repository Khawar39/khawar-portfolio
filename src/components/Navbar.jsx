const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' }
];

function Navbar() {
  return (
    <header className="navbar">
      <a className="brand" href="#home" aria-label="Khawar Hussain home">
        <span>KH</span>
        <strong>Khawar Hussain</strong>
      </a>

      <nav className="nav-links" aria-label="Main navigation">
        {navLinks.map((link) => (
          <a key={link.href} href={link.href}>
            {link.label}
          </a>
        ))}
      </nav>

      <a className="nav-cta" href="#contact">
        Contact
      </a>
    </header>
  );
}

export default Navbar;
