import { Route, Routes } from 'react-router-dom'
import './styles/global.css'
import { Home } from './pages/Home/Home'
import { Categories } from './pages/Categories/Categories'
import { CategoryProducts } from './pages/CategoryProducts/CategoryProducts'
import { AllProducts } from './pages/AllProducts/AllProducts'
import { Sale } from './pages/Sale/Sale'
import { Product } from './pages/Product/Product'
import { Cart } from './pages/Cart/Cart'
import { NotFound } from './pages/NotFound/NotFound'
import { Header } from './components/Header/Header'
import { Footer } from './components/Footer/Footer'

function App() {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="categories" element={<Categories />} />
          <Route path="categories/:id" element={<CategoryProducts />} />
          <Route path="products/all" element={<AllProducts />} />
          <Route path="sale" element={<Sale />} />
          <Route path="products/:id" element={<Product />} />
          <Route path="cart" element={<Cart />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
