import { BrowserRouter, Routes, Route, NavLink } from 'react-router-dom';
import './App.css';
import Home from './Components/home';
import About from './Components/about';
import Contact from './Components/contact';

function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <nav className="navbar" role="navigation" aria-label="Main navigation">
          <NavLink 
            to="/" 
            className="nav-link"
            end
            aria-current="page"
          >
            Home
          </NavLink>
          <NavLink 
            to="/about" 
            className="nav-link"
            aria-current="page"
          >
            About
          </NavLink>
          <NavLink 
            to="/contact" 
            className="nav-link"
            aria-current="page"
          >
            Contact
          </NavLink>
        </nav>

        <main className="main-content" role="main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;