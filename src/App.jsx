import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import MenuPage from './pages/MenuPage';
import DishDetailPage from './pages/DishDetailPage';
import BlogPage from './pages/BlogPage';
import AdminPage from './pages/AdminPage';

function App() {
  return (
    <Router>
      <div className="bg-[#F5F5DC] min-h-screen text-[#64731e] font-sans selection:bg-[#64731e] selection:text-[#F5F5DC] flex flex-col">
        <Navbar />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<MenuPage />} />
            <Route path="/menu/:id" element={<DishDetailPage />} />
            <Route path="/blog" element={<BlogPage />} />
            <Route path="/admin" element={<AdminPage />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;
