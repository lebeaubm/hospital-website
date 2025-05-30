// import logo from './logo.svg';
// import './App.css';

// function App() {
//   return (
//     <div className="App">
//       <header className="App-header">
//         <img src={logo} className="App-logo" alt="logo" />
//         <p>
//           Edit <code>src/App.js</code> and save to reload.
//         </p>
//         <a
//           className="App-link"
//           href="https://reactjs.org"
//           target="_blank"
//           rel="noopener noreferrer"
//         >
//           Learn React
//         </a>
//       </header>
//     </div>
//   );
// }

// export default App;


import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import DoctorList from './pages/DoctorList';
import AppointmentForm from './pages/AppointmentForm';
import Login from './pages/Login';
import Register from './pages/Register';
import Navbar from './components/Navbar';
import CustomNavbar from './components/Navbar';



function App() {
  return (
    <Router>
      <CustomNavbar />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/doctors' element={<DoctorList />} />
        <Route path="/appointments" element={<AppointmentForm />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ... other routes */}
      </Routes>
    </Router>
  );
}

export default App;
