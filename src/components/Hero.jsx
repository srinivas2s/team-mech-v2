import { motion } from 'framer-motion';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__bg-glow"></div>
      <div className="container hero__container">
        <div className="hero__content">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="section-label">Premium Gear</span>
            <h1 className="hero__title">
              Elevate Your <br />
              <span className="highlight">Robotics</span> Build
            </h1>
            <p className="hero__subtitle">
              High-performance motors, precision ESCs, and industrial-grade components for drones, RC vehicles, and custom robotics projects.
            </p>
            <div className="hero__actions">
              <button className="btn btn--primary">
                Shop Components
              </button>
              <button className="btn btn--primary">
                Explore Categories
              </button>
            </div>
          </motion.div>

          {/* Stats */}
          <motion.div 
            className="hero__stats"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <div className="stat">
              <div className="stat__value">5k+</div>
              <div className="stat__label">Premium Parts</div>
            </div>
            <div className="stat">
              <div className="stat__value">24h</div>
              <div className="stat__label">Fast Shipping</div>
            </div>
            <div className="stat">
              <div className="stat__value">99%</div>
              <div className="stat__label">Satisfaction</div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
