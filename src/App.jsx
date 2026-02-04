import { Routes, Route, Link } from 'react-router-dom';
import './App.css';

function Home() {
  return (
    <div className="page">
      <p>Welcome to Home Page</p>
    </div>
  );
}

function About() {
  return (
    <div className="page">
      <p>About our company</p>
    </div>
  );
}

function Contact() {
  return (
    <div className="page">
      <p>Contact us here</p>
    </div>
  );
}

function Navigation() {
  return (
    <nav className="navigation">
      <ul>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  );
}

function App() {
  return (
    <div className="app">
      <header className="header">
        <h1>React Router Demo</h1>
      </header>
      
      <Navigation />
      
      <main className="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
        
          <Route path="*" element={<div className="page"><h2>404 - Page Not Found</h2><p>The page you're looking for doesn't exist.</p></div>} />
        </Routes>
      </main>
      
    </div>
  );
}

export default App
