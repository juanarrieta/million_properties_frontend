import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import Property from './pages/Property';
import DetailsProperty from './pages/DetailsProperty';
import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Property />} />
        <Route path="/DetailsProperty/:id" element={<DetailsProperty />} />
      </Routes>
    </Router>
  );
}

export default App;