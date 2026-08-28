import { BrowserRouter, Routes, Route } from "react-router-dom";
import './App.css';
import Home from "./Home";
import About from "./About";
import Career from "./Career"
import Contact from "./Contact"
import Footer from "./Footer"
import Navigation from "./Navigation";

function App() {
  return (
   
      <BrowserRouter>
        <Navigation />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/career" element={<Career />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </BrowserRouter>
 
  );
}
export default App;
