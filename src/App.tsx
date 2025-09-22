import { useState } from "react";
import { BrowserRouter as Router, Routes, Route, Navigate, useNavigate } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { Marketplace } from "./components/Marketplace";
import { ProductDetail } from "./components/ProductDetail";
import { ArtisanDashboard } from "./components/ArtisanDashboard";
import { BuyerDashboard } from "./components/BuyerDashboard";
import { AuthModal } from "./components/AuthModal";
import { ArView } from "./components/ArView";
import { toast } from "sonner";
import Maps from "./components/Maps";

type UserType = 'buyer' | 'artisan' | null;

interface User {
  name: string;
  email: string;
  userType: UserType;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [cartItems, setCartItems] = useState<string[]>([]);
  const handleLogin = (userType: UserType, userData: User) => {
    setIsAuthenticated(true);
    setUser(userData);
    setShowAuthModal(false);
    
    toast.success(`Welcome ${userData.name}!`, {
      description: `Signed in as ${userType === 'artisan' ? 'an artisan' : 'a buyer'}`
    });
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setUser(null);
    setCartItems([]);
    toast.success('Signed out successfully');
  };

  const handleAddToCart = (productId: string) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }

    if (user?.userType !== 'buyer') {
      toast.error('Only buyers can add items to cart');
      return;
    }

    setCartItems(prev => [...prev, productId]);
    toast.success('Added to cart!', {
      description: 'Item has been added to your cart'
    });
  };

  const handleToggleLike = (productId: string) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return;
    }
    
    toast.success('Added to favorites!');
  };

  // Protected Route Component
  const ProtectedRoute = ({ children, requiredUserType }: { children: React.ReactNode, requiredUserType?: UserType }) => {
    if (!isAuthenticated) {
      setShowAuthModal(true);
      return <Navigate to="/" replace />;
    }

    if (requiredUserType && user?.userType !== requiredUserType) {
      toast.error('Access denied', {
        description: `You need ${requiredUserType === 'artisan' ? 'an artisan' : 'a buyer'} account to access this page`
      });
      return <Navigate to="/" replace />;
    }

    return <>{children}</>;
  };

  // Cart Component
  const CartPage = () => (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
      {cartItems.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-muted-foreground mb-4">Your cart is empty</p>
          <a href="/" className="text-primary hover:underline">
            Continue Shopping
          </a>
        </div>
      ) : (
        <div>
          <p>You have {cartItems.length} items in your cart</p>
          {/* Cart implementation would go here */}
        </div>
      )}
    </div>
  );

  return (
    <Router>
      <div className="min-h-screen bg-background">
        <Navigation
          isAuthenticated={isAuthenticated}
          userType={user?.userType || null}
          userName={user?.name}
          onLogin={() => setShowAuthModal(true)}
          onLogout={handleLogout}
          cartCount={cartItems.length}
        />
        
        <main>
          <Routes>
            <Route 
              path="/" 
              element={
                <Marketplace
                  onAddToCart={handleAddToCart}
                  onToggleLike={handleToggleLike}
                />
              } 
            />
            <Route 
              path="/product/:productId" 
              element={<ProductDetail onAddToCart={handleAddToCart} />} 
            />
            <Route 
              path="/maps" 
              element={<Maps />} 
            />
            <Route 
              path="/arview/:id" 
              element={<ArView />} 
            />
            <Route 
              path="/artisan-dashboard" 
              element={
                <ProtectedRoute requiredUserType="artisan">
                  <ArtisanDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/buyer-dashboard" 
              element={
                <ProtectedRoute requiredUserType="buyer">
                  <BuyerDashboard />
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/cart" 
              element={
                <ProtectedRoute requiredUserType="buyer">
                  <CartPage />
                </ProtectedRoute>
              } 
            />

            <Route
            path='/ar'
            element={
              // <ProtectedRoute requiredUserType="buyer">
                <Maps />
              // </ProtectedRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onLogin={handleLogin}
        />
      </div>
    </Router>
  );
}