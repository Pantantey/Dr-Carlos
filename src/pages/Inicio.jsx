import ServiceCard from '../components/ServiceCard';
import AnimateInView from '../components/AnimateInView';
import './Inicio.css';

const LOREM_SHORT = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';
const LOREM_MEDIUM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.';

const services = [
  { title: 'Título 1', description: LOREM_SHORT },
  { title: 'Título 2', description: LOREM_SHORT },
  { title: 'Título 3', description: LOREM_SHORT },
  { title: 'Título 4', description: LOREM_SHORT },
];

const urgentPoints = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  'Sed do eiusmod tempor incididunt ut labore et dolore.',
  'Ut enim ad minim veniam, quis nostrud exercitation.',
  'Duis aute irure dolor in reprehenderit in voluptate.',
];

function Inicio() {
  return (
    <main className="inicio page-enter">
      {/* Hero section - overlapping image + text */}
      <section className="hero-section">
        <div className="container hero-wrapper">
          <AnimateInView animation="anim-left">
            <div className="hero-image-col">
              <div className="hero-image">
                <img
                  src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=600&h=700&fit=crop"
                  alt="Consultorio médico"
                />
              </div>
            </div>
          </AnimateInView>
          <AnimateInView animation="anim-up">
            <div className="hero-text-col">
              <div className="hero-text-box">
                <div className="hero-badge">Bienvenidos a</div>
                <h1 className="hero-title">Hola he llegado</h1>
                <p className="hero-description">
                  {LOREM_MEDIUM}
                </p>
              </div>
            </div>
          </AnimateInView>
        </div>
      </section>

      {/* Services intro section */}
      <section className="services-intro">
        <div className="container">
          <p className="section-subtitle">¿Cómo te puedo ayudar?</p>
          <h2 className="section-title">Nuestros servicios</h2>
          <p className="section-description">
            {LOREM_MEDIUM}
          </p>
        </div>
      </section>

      {/* Cards section */}
      <section className="cards-section">
        <div className="container">
          <div className="cards-grid">
            {services.map((service, index) => (
              <AnimateInView key={index} animation="anim-up" delay={index * 0.1}>
                <ServiceCard
                  title={service.title}
                  description={service.description}
                />
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>

      {/* Urgent section - green background */}
      <section className="urgent-section">
        <div className="container">
          <div className="urgent-grid">
            <AnimateInView animation="anim-left">
              <div className="urgent-left">
                <p className="urgent-label">Consultas urgentes</p>
                <h2 className="urgent-title">Nuevo Título</h2>
                <p className="urgent-description">
                  {LOREM_MEDIUM}
                </p>
              </div>
            </AnimateInView>
            <AnimateInView animation="anim-up">
              <div className="urgent-right">
                <div className="urgent-card">
                  <h3 className="urgent-card-title">Cuando usar</h3>
                  <ul className="urgent-list">
                    {urgentPoints.map((point, index) => (
                      <li key={index}>{point}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </AnimateInView>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Inicio;