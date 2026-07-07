import { useState } from 'react';
import reactLogo from '../assets/react.svg';
import './Header.css';

const NAV_ITEMS = [
  { key: 'inicio', label: 'Inicio' },
  { key: 'acerca', label: 'Acerca de' },
  { key: 'servicios', label: 'Servicios' },
  { key: 'contacto', label: 'Contacto' },
];

function Header({ activeTab, onTabChange }) {
  const [menuOpen, setMenuOpen] = useState(false);

  const handleTabChange = (key) => {
    onTabChange(key);
    setMenuOpen(false);
  };

  return (
    <header className="header">
      <div className="header-container">
        <div className="header-logo">
          <img src={reactLogo} alt="Logo" className="logo-img" />
          <span className="logo-text">Dr. Carlos</span>
        </div>

        <button
          className={`hamburger ${menuOpen ? 'open' : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menú de navegación"
        >
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
          <span className="hamburger-line"></span>
        </button>

        <nav className={`header-nav ${menuOpen ? 'nav-open' : ''}`}>
          <ul className="nav-list">
            {NAV_ITEMS.map((item) => (
              <li key={item.key}>
                <button
                  className={`nav-link ${activeTab === item.key ? 'active' : ''}`}
                  onClick={() => handleTabChange(item.key)}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Header;