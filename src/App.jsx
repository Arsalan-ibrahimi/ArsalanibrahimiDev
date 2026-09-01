import { Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence } from "framer-motion";
import Nav from "./components/nav";
import PageWrapper from "./components/PageWrapper";
import Home from "./pages/home";
import About from "./pages/about";
import Footer from "./components/Footer";
import Story from './pages/story'
import ComponentLibrary from './pages/componentlibrary'
import Services from './pages/services'

export default function App() {
  const location = useLocation();

  return (
    <div className="app-container">
      <Nav />
      <div className="page-outlet">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
            <Route path="/about" element={<PageWrapper><About /></PageWrapper>} />
            <Route path="/story" element={<PageWrapper><Story /></PageWrapper>} />
            <Route path="/componentlibrary" element={<PageWrapper><ComponentLibrary /></PageWrapper>} />
            <Route path="/services" element={<PageWrapper><Services /></PageWrapper>} />
          </Routes>
        </AnimatePresence>
{/* <Footer/> */}
      </div>



      
    </div>
  );
}