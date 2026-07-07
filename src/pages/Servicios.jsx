import ServiceCard from '../components/ServiceCard';
import AnimateInView from '../components/AnimateInView';
import './Servicios.css';

const LOREM_SHORT = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

const services = [
  { title: 'Título 1', description: LOREM_SHORT },
  { title: 'Título 2', description: LOREM_SHORT },
  { title: 'Título 3', description: LOREM_SHORT },
  { title: 'Título 4', description: LOREM_SHORT },
];

function Servicios() {
  return (
    <main className="servicios page-enter">
      <section className="services-page-section">
        <div className="container">
          <h1 className="services-page-title">Título</h1>
          <p className="services-page-description">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat.
          </p>
          <div className="services-page-grid">
            {services.map((service, index) => (
              <AnimateInView key={index} animation="anim-up" delay={index * 0.1}>
                <ServiceCard
                  title={service.title}
                  description={service.description}
                  horizontal
                />
              </AnimateInView>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

export default Servicios;