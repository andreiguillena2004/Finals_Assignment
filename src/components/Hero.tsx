import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <div className="hero">
      <div className="hero-bg-glow"></div>
      <div className="container">
        <div className="hero-content">
          <h1 className="hero-title">
            Build Something <span className="gradient-text">Extraordinary</span>
          </h1>
          <p className="hero-subtitle">
            Experience the next generation of web design with our beautifully crafted, highly performant React components.
          </p>
          <div className="hero-buttons">
            <Link to="/about" className="btn btn-primary">
              Learn More
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
