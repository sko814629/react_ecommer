import './App.css';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Shop from './Pages/Shop';
import LoginSign from './Pages/LoginSign';
import Product from './Pages/Product';
import Cart from './Pages/Cart';
import { ShopCategory } from './Pages/ShopCategory';
import Footer from './Components/Footer/Footer';
import men_banner from './assets/men_banner.png';
import women_banner from './assets/women_banner.png';
import kids_banner from './assets/kids_banner1.jpg';


// import Checkout from './Pages/Checkout';
// 
// import OrderDetails from './Pages/OrderDetails';

function App() {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/login" element={<LoginSign />} />
          <Route path="/product" element={<Product />} />
          <Route path="/product/:productId" element={<Product />} />
          <Route path="men" element={<ShopCategory category="Men" banner={men_banner} />}  />
          <Route path="women" element={<ShopCategory category="Women"  banner={women_banner}/>} />
          <Route path="kids" element={<ShopCategory  category="Kids"  banner={kids_banner}/>} />
          // <Route path="/shop" element={<Shop />} />
          // <Route path="/cart" element={<Cart />} />
          {/* <Route path="/checkout" element={<Checkout />} /> */}
          {/* <Route path="/order" element={<Order />} /> */}
          {/* <Route path="/order/:id" element={<OrderDetails />} /> */}
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
