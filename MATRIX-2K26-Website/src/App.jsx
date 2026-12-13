import { Navigate, Route, Routes, useLocation } from 'react-router';
import SiteLayout from './components/SiteLayout.jsx';
import Home from './pages/Home.jsx';
import Events from './pages/Events.jsx';
import Technical from './pages/Technical.jsx';
import Sports from './pages/Sports.jsx';
import Cultural from './pages/Cultural.jsx';
import Schedule from './pages/Schedule.jsx';
import Register from './pages/Register.jsx';

export default function App() {
  const location = useLocation();

  return (
    <SiteLayout key={location.pathname}>
      <Routes location={location}>
        <Route path="/" element={<Home />} />
        <Route path="/events" element={<Events />} />
        <Route path="/technical" element={<Technical />} />
        <Route path="/sports" element={<Sports />} />
        <Route path="/cultural" element={<Cultural />} />
        <Route path="/schedule" element={<Schedule />} />
        <Route path="/register" element={<Register />} />
        <Route path="/technical.html" element={<Navigate to="/technical" replace />} />
        <Route path="/sports.html" element={<Navigate to="/sports" replace />} />
        <Route path="/cultural.html" element={<Navigate to="/cultural" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </SiteLayout>
  );
}
