import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/navbar/Navbar";
import Footer from "./components/footer/Footer";
import PageContainer from "./container/PageContainer";
import Detail from "./pages/Detail";
import Cart from "./pages/Cart";
import Discount from "./pages/Discount";
import Hearts from "./pages/Hearts";

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      <Router>
        <Navbar />
        <main className="flex-grow ">
          <PageContainer>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products/:id" element={<Detail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/discount" element={<Discount />} />
              <Route path="/hearts" element={<Hearts />} />
            </Routes>
          </PageContainer>
        </main>
        <Footer />
      </Router>
    </div>
  );
}

export default App;
