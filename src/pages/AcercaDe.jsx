import AnimateInView from '../components/AnimateInView';
import './AcercaDe.css';

function AcercaDe() {
  return (
    <main className="acerca-de page-enter">
      <section className="about-section">
        <div className="container about-grid">
          <AnimateInView animation="anim-left">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=600&fit=crop"
                alt="Dr. Carlos"
              />
            </div>
          </AnimateInView>
          <AnimateInView animation="anim-right">
            <div className="about-content">
              <div className="about-card">
                <div className="hero-badge-about">SOBRE EL DOCTOR</div>
                <h1 className="about-title">Dr. Carlos</h1>
                <p className="about-description">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
                  eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
                  enim ad minim veniam, quis nostrud exercitation ullamco laboris
                  nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor
                  in reprehenderit in voluptate velit esse cillum dolore eu fugiat
                  nulla pariatur. Excepteur sint occaecat cupidatat non proident,
                  sunt in culpa qui officia deserunt mollit anim id est laborum.
                </p>
                <p className="about-description">
                  Sed ut perspiciatis unde omnis iste natus error sit voluptatem
                  accusantium doloremque laudantium, totam rem aperiam, eaque ipsa
                  quae ab illo inventore veritatis et quasi architecto beatae
                  vitae dicta sunt explicabo.
                </p>
              </div>
            </div>
          </AnimateInView>
        </div>
      </section>
    </main>
  );
}

export default AcercaDe;