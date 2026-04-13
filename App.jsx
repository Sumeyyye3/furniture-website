import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'
import Cursor from './Cursor'
import ScrollProgress from './ScrollProgress'
import Home from './Home'
import Products from './Products'
import Login from './Login'
import Contact from './Contact'

export default function App() {
  return (
    <BrowserRouter>
      <Cursor />
      <ScrollProgress />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/urunler" element={<Products />} />
        <Route path="/giris" element={<Login />} />
        <Route path="/iletisim" element={<Contact />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}
