
import { Route, Routes } from "react-router-dom";
import Navbar from "./component/Navbar";
import Home from "./pages/Home";
import Landowners from "./pages/Landowners";
import Farmers from "./pages/Farmers";

import Products from "./pages/Products";
import Login from "./pages/Login";
import Footer from "./component/Footer";
import { useState } from "react";

function App() {
  const [showLogin, setShowLogin] = useState(false);
  // Function to open login modal
  const openLogin = () => {
    console.log("Opening login modal"); // Debug
    setShowLogin(true);
  };

  // Function to close login modal
  const closeLogin = () => {
    console.log("Closing login modal"); // Debug
    setShowLogin(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar onLoginClick={openLogin} />
      {/* Navbar visible on all pages */}
      {/* <Navbar /> */}

      {/* Main content area */}
      <main className="container mx-auto px-4 py-8">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/landowners" element={<Landowners />} />
          <Route path="/farmers" element={<Farmers />} />
          
          <Route path="/products" element={<Products />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
      {showLogin && <Login onClose={closeLogin} />}
      <Footer />
    </div>
  );
}

export default App;
