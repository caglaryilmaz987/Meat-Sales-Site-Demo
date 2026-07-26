import { Routes, Route } from 'react-router-dom';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import CartDrawer from './components/cart/CartDrawer';
import { CartProvider } from './context/CartContext';

// Pages
import Home from './pages/Home';
import About from './pages/Corporate/About';
import MissionVision from './pages/Corporate/MissionVision';
import FoodSafety from './pages/Corporate/FoodSafety';
import HumanResources from './pages/Corporate/HumanResources';
import Products from './pages/Products';
import MeatCutsGuide from './pages/MeatCutsGuide';
import Certificates from './pages/Certificates';
import Contact from './pages/Contact';

function App() {
  return (
    <CartProvider>
      <div className="flex flex-col min-h-screen bg-zinc-950 text-zinc-100 selection:bg-red-600 selection:text-white">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            
            {/* Kurumsal Pages */}
            <Route path="/kurumsal/hakkimizda" element={<About />} />
            <Route path="/kurumsal/misyon-vizyon" element={<MissionVision />} />
            <Route path="/kurumsal/gida-guvenligi" element={<FoodSafety />} />
            <Route path="/kurumsal/insan-kaynaklari" element={<HumanResources />} />

            <Route path="/urunler" element={<Products />} />
            <Route path="/et-kesim-rehberi" element={<MeatCutsGuide />} />
            <Route path="/sertifikalar" element={<Certificates />} />
            <Route path="/iletisim" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
        <CartDrawer />
      </div>
    </CartProvider>
  );
}

export default App;