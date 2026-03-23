import './App.css';
import { useState, useEffect } from 'react';
import Navbar from './Components/Navbar/Navbar';
import Footer from './Components/Footer/Footer';
import Contact from './Components/Contact/Contact'
import About from './Components/About/About';
import Home from './Components/Home/Home';
import { Route, Routes } from 'react-router-dom';
import Gallery from './Components/Gallery/Gallery';
import Preloader from './Components/Preloader/Preloader';
import Team from './Components/Team/Team';
import Floatingbtn from './Components/Floting Buttons/Floatingbtn';
function App() {
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);

    return () => clearTimeout(timer);
  }, []);


  return (
    <>
      {loading ? (
        <Preloader />
      ) : (
        <>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/team" element={<Team />} />
            <Route path="/gallery" element={<Gallery />} />
          </Routes>
          <Footer />
          <Floatingbtn />
        </>
      )}
    </>
  );

}

export default App;
