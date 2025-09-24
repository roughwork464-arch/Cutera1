import './App.css';
import './cutera.css';
import data from './ControlTower';
import { Routes, Route } from 'react-router-dom';

import Home from './Home';
import HairFall from './HairFall';
import BodyContouring from './BodyContouring';
import FaceSculpting from './facesculpting';
import SkinTreatments from './skintreatmen';
import MenSpecial from './menspeacial';
import LaserHair from './laserhair';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/hairfall" element={<HairFall />} />
      <Route path="/bodycontouring" element={<BodyContouring />} />
      <Route path="/facesculpting" element={<FaceSculpting />} />
      <Route path="/skintreatment" element={<SkinTreatments />} />
      <Route path="/menspecial" element={<MenSpecial />} />
      <Route path="/laserhair" element={<LaserHair />} />
      <Route path="*" element={<div>404 — page not found</div>} />
    </Routes>
  );
}

export default App;
