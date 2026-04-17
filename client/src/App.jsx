import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useContext } from 'react';
import { AuthProvider, AuthContext } from './context/AuthContext';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Home from './pages/Home';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ProductListing from './pages/ProductListing';
import AddProduct from './pages/AddProduct';
import FarmerDashboard from './pages/FarmerDashboard';
import BuyerDashboard from './pages/BuyerDashboard';
import Chats from './pages/Chats';
import About from './pages/About';
import Research from './pages/Research';

const AppContent = () => {
  const { user, token } = useContext(AuthContext);
  const location = useLocation();
  
  // Routes that should NOT show the main Navbar/Sidebar (e.g. Auth pages)
  const isAuthPage = ['/login', '/signup'].includes(location.pathname);
  
  // Routes that should show the Sidebar
  const isDashboardPage = ['/farmer-dashboard', '/buyer-dashboard', '/add-product', '/chats'].includes(location.pathname) || 
                          (location.pathname === '/products' && token);

  return (
    <div className={`min-h-screen flex flex-col md:flex-row ${isDashboardPage ? 'bg-[#0A0F0D]' : 'bg-white'}`}>
      {isDashboardPage && token && (
        <Sidebar role={user?.role} />
      )}
      
      <div className="flex-1 flex flex-col min-h-screen min-w-0 w-full relative">
        {!isDashboardPage && !isAuthPage && <Navbar />}
        <main className={`flex-1 min-w-0 w-full ${isDashboardPage ? 'p-0' : ''}`}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/products" element={<ProductListing />} />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
            <Route path="/buyer-dashboard" element={<BuyerDashboard />} />
            <Route path="/chats" element={<Chats />} />
            <Route path="/about" element={<About />} />
            <Route path="/research" element={<Research />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;
