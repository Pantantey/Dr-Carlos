import reactLogo from '../assets/react.svg';
import './ServiceCard.css';

function ServiceCard({ title, description, horizontal = false, className = '' }) {
  return (
    <div className={`service-card ${horizontal ? 'horizontal' : ''} ${className}`}>
      <div className="card-icon">
        <img src={reactLogo} alt="icono" />
      </div>
      <h3 className="card-title">{title}</h3>
      <p className="card-description">{description}</p>
    </div>
  );
}

export default ServiceCard;