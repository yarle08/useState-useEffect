import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import TestDataList from './TestDataList';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/test" element={<TestDataList />} />
        {/* Puedes agregar más rutas aquí */}
      </Routes>
    </Router>
  );
}

export default App;
