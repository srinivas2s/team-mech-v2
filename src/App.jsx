import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Products from './components/Products';
import './App.css';

function App() {
  const [cartCount, setCartCount] = useState(2);

  return (
    <div className="app-container">
      <Navbar cartCount={cartCount} />
      <main>
        <Hero />
        <Products />
      </main>
      
      <footer className="footer">
        <div className="container">
          <div className="footer__top">
            <div className="footer__brand">
              <div className="footer__logo">
                <img src="/images/logo.png" alt="Team Mechanics" />
                <span>Team <span className="highlight">Mechanics</span></span>
              </div>
              <p>Premium electronic components for drones, RC vehicles, and robotics projects.</p>
            </div>
          </div>
          <div className="footer__bottom">
            <p>&copy; {new Date().getFullYear()} Team Mechanics. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
