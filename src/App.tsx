import { BrowserRouter, Routes, Route } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import ProductPage from "./pages/ProductPage/ProductPage";
import Nav from "./widgets/Nav/Nav.tsx"
import Footer from "./widgets/Footer/Footer.tsx"


const App:React.FC = () => {
  return (
    <BrowserRouter>
      <Nav />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/" element={<ProductPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>      

  )
}

export default App