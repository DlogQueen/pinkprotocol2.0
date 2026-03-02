import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Home.css';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      {/* Hero Section - High-Impact & Centered */}
      <section className="hero-section">
        <h1>Your Journey to Total Submission Begins</h1>
        <p className="sub-headline">The premier sanctuary for expert-guided sissification, where your transformation is absolute and your discretion is paramount.</p>
        <button className="cta-button" onClick={() => navigate('/signup')}>Begin Your Transformation</button>
      </section>

      {/* Features Grid - Modern Card-Based Layout */}
      <section className="features-grid">
        <div className="feature-card">
          <div className="feature-icon">🔐</div>
          <h3>Total Anonymity & Discretion</h3>
          <p>We don’t just ban rule-breakers; we ban their devices. Our device fingerprinting technology ensures a secure, predator-free environment. Your journey is yours alone.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🎓</div>
          <h3>Expert-Designed Protocols</h3>
          <p>Engage with a structured, two-tiered training system, from the foundational skills of the Pink Protocol to the intense psychological conditioning of Pink Protocol X.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">👑</div>
          <h3>Mistress-Led Guidance</h3>
          <p>Connect with our AI guide, Mistress Xenia, for immediate interaction, or request guidance from our roster of ID-verified, expert human Mistresses to lead your transformation.</p>
        </div>
        <div className="feature-card">
          <div className="feature-icon">🧠</div>
          <h3>Hypnotic Conditioning</h3>
          <p>Our training incorporates advanced psychological techniques, including daily affirmations and hypnotic audio-visuals, to deepen your submission and accelerate your feminization.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
