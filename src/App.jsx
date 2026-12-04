import { BrowserRouter, Routes, Route } from 'react-router-dom';

import { CartProvider } from './Context/CartContext';

import Header from './Components/Header';
import Footer from './Components/Footer';

import Homepage from './Pages/Homepage';
import Products from './Pages/Products';
import Cart from './Pages/Cart';

function App() {

  return (
    <CartProvider>

      <BrowserRouter>

        <Header />

        <main>
          <Routes>

            <Route path="/" element={<Homepage />} />

            <Route path="/products" element={<Products />} />

            <Route path="/cart" element={<Cart />} />

          </Routes>
        </main>

        <Footer />

      </BrowserRouter>

    </CartProvider>
  );
}

export default App;