import AnimateInView from "../components/AnimateInView";
import carlos from "../assets/carlos4.jpeg";
import "./Contacto.css";

function Contacto() {
  return (
    <main className="contacto page-enter">
      <section className="contact-section">
        <div className="container">
          <div className="contact-box">
            {/* Left column - 40% green */}
            <div className="contact-info">
              <AnimateInView animation="anim-left">
                <div className="contact-info-inner">
                  <h2 className="contact-info-title">
                    Informacion de contacto
                  </h2>
                  <p className="contact-info-description">
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed
                    do eiusmod tempor incididunt ut labore et dolore magna
                    aliqua. Ut enim ad minim veniam.
                  </p>

                  <div className="contact-details">
                    <div className="contact-detail-item">
                      <span className="detail-icon">📍</span>
                      <div>
                        <strong>Dirección</strong>
                        <p>Av. Principal, San José, Costa Rica</p>
                      </div>
                    </div>
                    <div className="contact-detail-item">
                      <span className="detail-icon">📞</span>
                      <div>
                        <strong>Teléfono</strong>
                        <p>+506 8888-8888</p>
                      </div>
                    </div>
                    <div className="contact-detail-item">
                      <span className="detail-icon">✉️</span>
                      <div>
                        <strong>Correo electrónico</strong>
                        <p>info@drcarlos.com</p>
                      </div>
                    </div>
                  </div>

                  <div className="hours-card">
                    <h3 className="hours-title">Horas de trabajo</h3>
                    <div className="hours-grid">
                      <div className="hours-days">
                        <span>Lunes - Viernes</span>
                        <span>Sábados</span>
                        <span>Domingos</span>
                      </div>
                      <div className="hours-times">
                        <span>8am - 6pm</span>
                        <span>9am - 2pm</span>
                        <span>Cerrado</span>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimateInView>
            </div>

            {/* Right column - 60% form */}
            <div className="contact-form-wrapper">
              <AnimateInView animation="anim-right">
                <div className="contact-form-inner">
                  <div className="image-size">
                    <img src={carlos} alt="Consultorio médico" />
                    <p className="form-description">
                      Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                      Sed do eiusmod tempor incididunt ut labore et dolore magna
                      aliqua.
                    </p>
                  </div>
                </div>
              </AnimateInView>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Contacto;
