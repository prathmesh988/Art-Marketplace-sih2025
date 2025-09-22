import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./ui/dropdown-menu";
import { ShoppingCart, Search, Menu, User, LogOut, Settings, Package } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";
interface NavigationProps {
  isAuthenticated: boolean;
  userType: 'buyer' | 'artisan' | null;
  userName?: string;
  onLogin: () => void;
  onLogout: () => void;
  cartCount: number;
}

export function Navigation({ 
  isAuthenticated, 
  userType, 
  userName,
  onLogin,
  onLogout,
  cartCount 
}: NavigationProps) {
  const location = useLocation();
  const currentPath = location.pathname;
  const navigate = useNavigate();
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-4">
            <Link 
              to="/"
              className="text-xl font-semibold text-primary hover:text-primary/80"
            >
              Virtual Virasat
            </Link>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search unique crafts..."
                className="w-full pl-10 pr-4 py-2 border rounded-lg bg-input-background"
              />
            </div>
          </div>

          {/* Right Side Actions */}
          <div className="flex items-center space-x-4">
            {/* Cart */}
            {isAuthenticated && userType === 'buyer' && (
              <Link 
                to="/cart"
                className="relative p-2 hover:bg-accent rounded-lg"
              >
                <ShoppingCart className="h-5 w-5" />
                {cartCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center text-xs">
                    {cartCount}
                  </Badge>
                )}
              </Link>
            )}

            {/* User Menu */}
            {isAuthenticated ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center space-x-2 hover:bg-accent rounded-lg p-2">
                    <Avatar className="h-6 w-6">
                      <AvatarImage src="" />
                      <AvatarFallback>{userName?.[0]?.toUpperCase() || 'U'}</AvatarFallback>
                    </Avatar>
                    <span className="hidden md:block text-sm">{userName}</span>
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuItem asChild>
                    <Link to={userType === 'artisan' ? '/artisan-dashboard' : '/buyer-dashboard'}>
                      <User className="mr-2 h-4 w-4" />
                      {userType === 'artisan' ? 'Artisan Dashboard' : 'My Account'}
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem>
                    <Settings className="mr-2 h-4 w-4" />
                    Settings
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={onLogout}>
                    <LogOut className="mr-2 h-4 w-4" />
                    Sign Out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>

                <Button onClick={() => {
                  //if the route is /ar go to home page
                  if (window.location.pathname === "/ar") {
                    navigate("/");
                  } else {
                    navigate("/ar");
                  }

                }}>
                  {
                    window.location.pathname === "/ar" ? "Home" : "Ar View"
                  }
                </Button>
              <Button onClick={onLogin} size="sm">
                Sign In
              </Button>
              </>
              
            )}

            {/* Mobile Menu */}
            <button className="md:hidden p-2 hover:bg-accent rounded-lg">
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
}