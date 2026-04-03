import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout';
import Dashboard from './pages/Dashboard/Dashboard';
import District from './pages/District/District';
import Complaints from './pages/Complaints/Complaints';
import Cameras from './pages/Cameras/Cameras';
import AiAnalysis from './pages/AiAnalysis/AiAnalysis';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="district/:id" element={<District />} />
          <Route path="complaints" element={<Complaints />} />
          <Route path="cameras" element={<Cameras />} />
          <Route path="ai-analysis" element={<AiAnalysis />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

// ВОТ ЭТА СТРОЧКА БЫЛА ПРОПУЩЕНА
export default App;