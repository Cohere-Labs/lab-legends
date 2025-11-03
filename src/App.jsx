import React, { useState } from 'react';
import Gallery from './Gallery';
import LegendMode from './components/LegendMode';
import './styles/App.css';

function App() {
  const [activeMode, setActiveMode] = useState('index');
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="app">
      {/* Sticky Sidebar */}
      <aside className="sidebar">
        <div className="sidebar-content">
          <img src="/images/Cohere Labs-LockUp-White-RGB.svg" alt="Cohere Labs" className="sidebar-logo" />
          <h1 className="sidebar-title">LAB LEGENDS</h1>
          <p className="sidebar-subtitle"></p> 
                  <nav className="sidebar-nav">
          <button
            className={`nav-button ${activeMode === 'index' ? 'active' : ''}`}
            onClick={() => setActiveMode('index')}
          >
            Index
          </button>
          <button
            className={`nav-button ${activeMode === 'legend' ? 'active' : ''}`}
            onClick={() => setActiveMode('legend')}
          >
            Build your Legend
          </button>
        </nav>
          {activeMode === 'index' ? (
            <p className="sidebar-message">
              Every lab has its legends. The patterns that haunt pull requests, the phenomena proliferated on X threads, the inexplicable breakthroughs. Which ones have you encountered?
            </p>
          ) : (
            <p className="sidebar-message">
            Build your legend by selecting 4 cards that define your journey. Choose wisely. Your deck reveals your strengths, your challenges, and the chaos you've learned to wield.
            </p>
          )}
      


          </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        {activeMode === 'index' && (
          <Gallery isExpanded={isExpanded} setIsExpanded={setIsExpanded} />
        )}
        {activeMode === 'legend' && (
          <LegendMode />
        )}
      </main>
    </div>
  );
}

export default App;
