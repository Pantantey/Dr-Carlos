import './Footer.css';

const FOOTER_LINKS = [
  { key: 'inicio', label: 'Inicio' },
  { key: 'acerca', label: 'Acerca de' },
  { key: 'servicios', label: 'Servicios' },
  { key: 'contacto', label: 'Contacto' },
];

function Footer({ activeTab, onTabChange }) {
  const handleNavClick = (key) => {
    if (key === activeTab) return;
    onTabChange(key);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-brand">
            <h3>Dr. Carlos</h3>
            <p>Tu salud es nuestra prioridad. Atención médica profesional y humana.</p>
          </div>
          <div className="footer-links">
            <h4>Enlaces rápidos</h4>
            <ul>
              {FOOTER_LINKS.map((item) => (
                <li key={item.key}>
                  <button
                    className={`footer-nav-btn ${activeTab === item.key ? 'active' : ''}`}
                    onClick={() => handleNavClick(item.key)}
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contacto</h4>
            <p>📍 Av. Principal, San José, Costa Rica</p>
            <p>📞 +506 8888-8888</p>
            <p>✉️ info@drcarlos.com</p>
          </div>
          <div className="footer-hours">
            <h4>Horario</h4>
            <div className="footer-hours-grid">
              <span>Lunes - Viernes</span>
              <span>8am - 6pm</span>
              <span>Sábados</span>
              <span>9am - 2pm</span>
              <span>Domingos</span>
              <span>Cerrado</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;