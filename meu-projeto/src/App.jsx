import { Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Contatos from './pages/Contatos';
import QuemSomos from './pages/QuemSomos';
import './App.css';

function App() {
  return (
    <div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/contatos">Contatos</Link>
        <Link to="/quem-somos">Quem Somos</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/contatos" element={<Contatos />} />
        <Route path="/quem-somos" element={<QuemSomos />} />
      </Routes>
    </div>
  );
}

export default App;
