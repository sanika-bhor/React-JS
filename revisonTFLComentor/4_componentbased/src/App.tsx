
// import { BrowserRouter, Routes, Route } from 'react-router-dom'
// import './App.css'
import ProductList from './components/ProductList'

function App() {
 
  return (
    <>
      {/* <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="/products" element={<Product/>}/>
        <Route path="/products/:id" element={<ProductDetails/>}/>
        <Route path="/cart" element={<Cart/>}/>

      </Routes>
      </BrowserRouter> */}
  <h1>Product List</h1>
      <ProductList/>
    </>
  )
}

export default App
