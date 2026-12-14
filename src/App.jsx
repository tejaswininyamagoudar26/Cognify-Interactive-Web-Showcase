import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Task1 from './pages/Task1';
import Task2 from './pages/Task2';
import Task3 from './pages/Task3';
import Task4 from './pages/Task4';
import Task5 from './pages/Task5';
import Task6 from './pages/Task6';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <div className="ambient-bg" aria-hidden="true">
          <div className="ambient-grid" />
          <div className="ambient-orb ambient-orb--purple" />
          <div className="ambient-orb ambient-orb--blue" />
        </div>

        <Navbar />

        <main className="app-main">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/task/1" element={<Task1 />} />
            <Route path="/task/2" element={<Task2 />} />
            <Route path="/task/3" element={<Task3 />} />
            <Route path="/task/4" element={<Task4 />} />
            <Route path="/task/5" element={<Task5 />} />
            <Route path="/task/6" element={<Task6 />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
