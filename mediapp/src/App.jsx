import { useState } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Login from './pages/Login';
import AppLayout from './layouts/AppLayout';
import Dashboard from './pages/Dashboard';
import SoapNoteEditor from './pages/SoapNoteEditor';
import LiveConsultation from './pages/LiveConsultation';
import PatientSummary from './pages/PatientSummary';

function App() {
  return (
    <BrowserRouter>
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route element={< AppLayout />} /> 
      <Route path="/ Dashboard" element={< Dashboard />} />
      <Route path="/Soapnotes/:id" element={< SoapNoteEditor  />} />
      <Route path="/Live-scribe" element={< LiveConsultation />} />
      <Route path="/patients/:id" element={< PatientSummary />} />
      
      
    </Routes>
    </BrowserRouter>
  );
}
export default App;
