import { useState } from 'react'

import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from './Home.jsx'
import Rooms from './Rooms.jsx'
import Dining from './Dining.jsx';
import Amb from './Amb.jsx';
import Booking from './Booking.jsx';

function App() {
  const [count, setCount] = useState(0)

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/home" element={<Home />} />
       <Route path="/dining" element={<Dining />} />
        <Route path="/amb" element={<Amb />} />
         <Route path="/booking" element={<Booking />} />
      </Routes>
    </Router>
  )
}

export default App
