import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import PatientView from './components/PatientView';
// import DoctorView from './components/DoctorView';
// import AdminView from './components/AdminView';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-slate-50">
        <Routes>
          {/* Mobile Patient App */}
          <Route path="/" element={<PatientView />} />

          {/* Tablet Doctor Dashboard */}
          {/* <Route path="/doctor/:id" element={<DoctorView />} /> */}

          {/* Desktop Receptionist Dashboard */}
          {/* <Route path="/admin" element={<AdminView />} /> */}
        </Routes>
      </div>
    </Router>
  );
}

export default App;