import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout/Layout'
import Home from './pages/Home/Home'
import WinterSale from './pages/Products/WinterSale'
import New from './pages/Products/New'
import Men from './pages/Products/Men'
import Women from './pages/Products/Women'
import Kids from './pages/Products/Kids'
import Equipment from './pages/Products/Equipment'
import Collections from './pages/Products/Collections'
import Custom from './pages/Products/Custom'
import VenumxUFC from './pages/Products/VenumxUFC'
import ProductDetail from './pages/ProductDetail/ProductDetail'
import Cart from './pages/Cart/Cart'
import Checkout from './pages/Checkout/Checkout'
import Login from './pages/Login/Login'
import Register from './pages/Register/Register'
import './App.css'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/winter-sale" element={<WinterSale />} />
          <Route path="/products/new" element={<New />} />
          <Route path="/products/men" element={<Men />} />
          <Route path="/products/women" element={<Women />} />
          <Route path="/products/kids" element={<Kids />} />
          <Route path="/products/equipment" element={<Equipment />} />
          <Route path="/products/collections" element={<Collections />} />
          <Route path="/products/custom" element={<Custom />} />
          <Route path="/products/venum-ufc" element={<VenumxUFC />} />
          <Route path="/products/:id" element={<ProductDetail />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
