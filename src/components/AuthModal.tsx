import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Badge } from "./ui/badge";
import { Separator } from "./ui/separator";
import { Eye, EyeOff, User, Palette } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onLogin: (userType: 'buyer' | 'artisan', userData: any) => void;
}

export function AuthModal({ isOpen, onClose, onLogin }: AuthModalProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
    userType: 'buyer' as 'buyer' | 'artisan'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Mock authentication - in real app, this would call an API
    const userData = {
      name: formData.name || (formData.userType === 'buyer' ? 'John Smith' : 'Maya Chen'),
      email: formData.email,
      userType: formData.userType
    };
    
    onLogin(formData.userType, userData);
    onClose();
    
    // Reset form
    setFormData({
      email: '',
      password: '',
      name: '',
      userType: 'buyer'
    });
    setIsSignUp(false);
  };

  const handleDemoLogin = (userType: 'buyer' | 'artisan') => {
    const demoUsers = {
      buyer: {
        name: 'John Smith',
        email: 'john@demo.com',
        userType: 'buyer' as const
      },
      artisan: {
        name: 'Maya Chen',
        email: 'maya@demo.com',
        userType: 'artisan' as const
      }
    };
    
    onLogin(userType, demoUsers[userType]);
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>
            {isSignUp ? 'Create Account' : 'Welcome to Virtual Virasat'}
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          {/* Demo Login Options */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium text-center">Try Demo Account</h3>
            <div className="grid grid-cols-2 gap-3">
              <Button 
                variant="outline" 
                onClick={() => handleDemoLogin('buyer')}
                className="flex items-center justify-center space-x-2"
              >
                <User className="h-4 w-4" />
                <span>Buyer Demo</span>
              </Button>
              <Button 
                variant="outline" 
                onClick={() => handleDemoLogin('artisan')}
                className="flex items-center justify-center space-x-2"
              >
                <Palette className="h-4 w-4" />
                <span>Artisan Demo</span>
              </Button>
            </div>
          </div>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <Separator />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-background px-2 text-muted-foreground">
                Or continue with email
              </span>
            </div>
          </div>

          {/* Account Type Selection */}
          {isSignUp && (
            <Tabs value={formData.userType} onValueChange={(value) => setFormData(prev => ({...prev, userType: value as 'buyer' | 'artisan'}))}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="buyer">Buyer</TabsTrigger>
                <TabsTrigger value="artisan">Artisan</TabsTrigger>
              </TabsList>
              
              <TabsContent value="buyer" className="text-sm text-muted-foreground text-center">
                Browse and purchase unique handcrafted items
              </TabsContent>
              <TabsContent value="artisan" className="text-sm text-muted-foreground text-center">
                Sell your handcrafted items to a global audience
              </TabsContent>
            </Tabs>
          )}

          {/* Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {isSignUp && (
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData(prev => ({...prev, name: e.target.value}))}
                  placeholder="Enter your full name"
                  required={isSignUp}
                />
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({...prev, email: e.target.value}))}
                placeholder="Enter your email"
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={(e) => setFormData(prev => ({...prev, password: e.target.value}))}
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-muted-foreground hover:text-foreground"
                >
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <Button type="submit" className="w-full">
              {isSignUp ? 'Create Account' : 'Sign In'}
            </Button>
          </form>

          {/* Toggle Sign Up/Sign In */}
          <div className="text-center">
            <button
              type="button"
              onClick={() => setIsSignUp(!isSignUp)}
              className="text-sm text-primary hover:underline"
            >
              {isSignUp 
                ? 'Already have an account? Sign in' 
                : "Don't have an account? Sign up"
              }
            </button>
          </div>

          {/* Forgot Password */}
          {!isSignUp && (
            <div className="text-center">
              <button className="text-sm text-muted-foreground hover:text-foreground">
                Forgot your password?
              </button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}