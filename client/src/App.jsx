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

const AppContent = () => {
  const { user, token } = useContext(AuthContext);
  const location = useLocation();
  
  // Routes that should NOT show the main Navbar/Sidebar (e.g. Auth pages)
  const isAuthPage = ['/login', '/signup'].includes(location.pathname);
  
  // Routes that should show the Sidebar
  const isDashboardPage = ['/farmer-dashboard', '/buyer-dashboard', '/add-product'].includes(location.pathname) || 
                          (location.pathname === '/products' && token);

  return (
    <div className={`min-h-screen flex ${isDashboardPage ? 'bg-[#F4F7F4]' : 'bg-white'}`}>
      {isDashboardPage && token && (
        <Sidebar role={user?.role} />
      )}
      
      <div className="flex-1 flex flex-col min-h-screen relative">
        {!isDashboardPage && !isAuthPage && <Navbar />}
        <main className={`flex-1 ${isDashboardPage ? 'p-0' : ''}`}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/login" element={<Login />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/products" element={<ProductListing />} />
            <Route path="/add-product" element={<AddProduct />} />
            <Route path="/farmer-dashboard" element={<FarmerDashboard />} />
            <Route path="/buyer-dashboard" element={<BuyerDashboard />} />
            <Route path="/about" element={
              <div className="py-20 text-center px-4">
                <h1 className="text-5xl font-black text-emerald-900 mb-6 tracking-tight">About FarmConnect AI</h1>
                <p className="text-xl text-emerald-700/60 max-w-2xl mx-auto leading-relaxed">
                  We are building the future of agriculture by bridging the gap between hardware-bound farmers and the global marketplace using AI-driven price discovery.
                </p>
              </div>
            } />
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
