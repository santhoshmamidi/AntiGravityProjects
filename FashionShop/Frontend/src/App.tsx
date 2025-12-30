import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navbar } from './components/Navbar';
import { Home } from './pages/Home';

import { Shop } from './pages/Shop';
import { CartProvider } from './context/CartContext';
import { CartSidebar } from './components/CartSidebar';

function App() {
  return (
    <CartProvider>
      <Router>
        <div className="app">
          <Navbar />
          <CartSidebar />
          <main>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/shop" element={<Shop />} />
            </Routes>
          </main>
        </div>
      </Router>
    </CartProvider>
  );
}

export default App;
