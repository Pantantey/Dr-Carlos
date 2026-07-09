import { useState, useEffect } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Inicio from './pages/Inicio';
import AcercaDe from './pages/AcercaDe';
import Servicios from './pages/Servicios';
import Contacto from './pages/Contacto';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('inicio');

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const renderPage = () => {
    switch (activeTab) {
      case 'inicio':
        return <Inicio />;
      case 'acerca':
        return <AcercaDe />;
      case 'servicios':
        return <Servicios />;
      case 'contacto':
        return <Contacto />;
      default:
        return <Inicio />;
    }
  };

  return (
    <div className="app">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <div className="main-content">
        {renderPage()}
      </div>
      <Footer activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
}

export default App;