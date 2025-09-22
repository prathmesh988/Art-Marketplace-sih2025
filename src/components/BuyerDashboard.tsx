import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Progress } from "./ui/progress";
import { 
  ShoppingBag, 
  Heart, 
  Star,
  Package,
  Truck,
  CheckCircle,
  Clock,
  Eye,
  MessageSquare,
  User,
  MapPin,
  Calendar,
  CreditCard
} from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface BuyerDashboardProps {}

const MOCK_USER = {
  name: 'John Smith',
  email: 'john.smith@email.com',
  joinDate: 'January 2023',
  totalOrders: 15,
  totalSpent: 1250.75,
  favoriteCategories: ['Pottery', 'Jewelry', 'Textiles']
};

const MOCK_ORDERS = [
  {
    id: 'ORD-001',
    product: {
      name: 'Handcrafted Ceramic Vase',
      artisan: 'Maya Chen',
      price: 89.99,
      image: 'https://images.unsplash.com/photo-1675604587136-f91dc1a4473b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHBvdHRlcnklMjBjZXJhbWljJTIwdmFzZXxlbnwxfHx8fDE3NTc1MjkzMjB8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    status: 'delivered',
    orderDate: '2024-01-15',
    deliveryDate: '2024-01-20',
    tracking: 'TRK123456789'
  },
  {
    id: 'ORD-002',
    product: {
      name: 'Wooden Sculpture Art',
      artisan: 'David Martinez',
      price: 150.00,
      image: 'https://images.unsplash.com/photo-1722412084496-77d9c4b72edd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBzY3VscHR1cmUlMjBhcnQlMjBjcmFmdHxlbnwxfHx8fDE3NTc1MjkzMjF8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    status: 'shipped',
    orderDate: '2024-01-10',
    estimatedDelivery: '2024-01-18',
    tracking: 'TRK987654321'
  },
  {
    id: 'ORD-003',
    product: {
      name: 'Silver Jewelry Set',
      artisan: 'Sarah Johnson',
      price: 125.50,
      image: 'https://images.unsplash.com/photo-1641443659808-5e3477f7e195?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwaGFuZG1hZGUlMjBjcmFmdHxlbnwxfHx8fDE3NTc1MjkzMjF8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    status: 'processing',
    orderDate: '2024-01-08',
    estimatedDelivery: '2024-01-16'
  }
];

const MOCK_FAVORITES = [
  {
    id: '1',
    name: 'Ceramic Coffee Mug Set',
    artisan: 'Elena Vasquez',
    price: 45.99,
    image: 'https://images.unsplash.com/photo-1675604587136-f91dc1a4473b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHBvdHRlcnklMjBjZXJhbWljJTIwdmFzZXxlbnwxfHx8fDE3NTc1MjkzMjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    inStock: true
  },
  {
    id: '2',
    name: 'Hand-woven Blanket',
    artisan: 'Maria Rodriguez',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1719462193202-7064a0b3fd04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMGZhYnJpYyUyMGNyYWZ0fGVufDF8fHx8MTc1NzUyOTMyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    inStock: false
  }
];

export function BuyerDashboard({}: BuyerDashboardProps) {
  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'shipped': return <Truck className="h-4 w-4 text-blue-500" />;
      case 'processing': return <Clock className="h-4 w-4 text-yellow-500" />;
      default: return <Package className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'delivered': return <Badge className="bg-green-500">Delivered</Badge>;
      case 'shipped': return <Badge className="bg-blue-500">Shipped</Badge>;
      case 'processing': return <Badge className="bg-yellow-500">Processing</Badge>;
      default: return <Badge variant="secondary">{status}</Badge>;
    }
  };

  const [selectedProduct, setSelectedProduct] = useState<string | null>(null);

  const onProductClick = (id: string): void => {
    // In a real app, this would navigate to the product detail page
    // For now, we'll just log or could show a modal/toast
    console.log(`Navigating to product with ID: ${id}`);
    setSelectedProduct(id);
    
    // Alternative implementation could be:
    // window.open(`/products/${id}`, '_blank');
    // or with a router: navigate(`/products/${id}`);
  };
  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold">My Account</h1>
          <p className="text-muted-foreground">Welcome back, {MOCK_USER.name}!</p>
        </div>
        <Button disabled>
          Continue Shopping
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Orders</CardTitle>
            <ShoppingBag className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_USER.totalOrders}</div>
            <p className="text-xs text-muted-foreground">
              Member since {MOCK_USER.joinDate}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Spent</CardTitle>
            <CreditCard className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${MOCK_USER.totalSpent.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Supporting {MOCK_USER.totalOrders} artisans
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Favorites</CardTitle>
            <Heart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{MOCK_FAVORITES.length}</div>
            <p className="text-xs text-muted-foreground">
              Items in wishlist
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Main Content Tabs */}
      <Tabs defaultValue="orders" className="space-y-6">
        <TabsList>
          <TabsTrigger value="orders">My Orders</TabsTrigger>
          <TabsTrigger value="favorites">Favorites</TabsTrigger>
          <TabsTrigger value="profile">Profile</TabsTrigger>
          <TabsTrigger value="reviews">Reviews</TabsTrigger>
        </TabsList>

        <TabsContent value="orders" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Recent Orders</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {MOCK_ORDERS.map((order) => (
                  <Card key={order.id}>
                    <CardContent className="p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">Order #{order.id}</span>
                          {getStatusBadge(order.status)}
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {new Date(order.orderDate).toLocaleDateString()}
                        </span>
                      </div>
                      
                      <div className="flex items-center space-x-4">
                        <ImageWithFallback
                          src={order.product.image}
                          alt={order.product.name}
                          className="w-16 h-16 object-cover rounded-lg"
                        />
                        <div className="flex-1">
                          <h3 className="font-medium">{order.product.name}</h3>
                          <p className="text-sm text-muted-foreground">by {order.product.artisan}</p>
                          <p className="font-medium">${order.product.price}</p>
                        </div>
                        <div className="flex space-x-2">
                          <Button variant="outline" size="sm" disabled>
                            <Eye className="mr-2 h-4 w-4" />
                            View
                          </Button>
                          {order.status === 'delivered' && (
                            <Button variant="outline" size="sm">
                              <Star className="mr-2 h-4 w-4" />
                              Review
                            </Button>
                          )}
                        </div>
                      </div>
                      
                      {/* Order Progress */}
                      <div className="mt-4 pt-4 border-t">
                        <div className="flex items-center justify-between text-sm">
                          <div className="flex items-center space-x-2">
                            {getStatusIcon(order.status)}
                            <span className="capitalize">{order.status}</span>
                          </div>
                          {order.tracking && (
                            <span className="text-muted-foreground">
                              Tracking: {order.tracking}
                            </span>
                          )}
                        </div>
                        
                        {order.status !== 'delivered' && order.estimatedDelivery && (
                          <p className="text-sm text-muted-foreground mt-2">
                            Estimated delivery: {new Date(order.estimatedDelivery).toLocaleDateString()}
                          </p>
                        )}
                        
                        {order.deliveryDate && (
                          <p className="text-sm text-green-600 mt-2">
                            Delivered on {new Date(order.deliveryDate).toLocaleDateString()}
                          </p>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="favorites" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Favorites</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {MOCK_FAVORITES.map((item) => (
                  <Card key={item.id} className="cursor-pointer hover:shadow-lg transition-shadow">
                    <CardContent className="p-4">
                      <div className="aspect-square mb-4 overflow-hidden rounded-lg">
                        <ImageWithFallback
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform"
                          onClick={() => onProductClick(item.id)}
                        />
                      </div>
                      <h3 className="font-medium mb-1">{item.name}</h3>
                      <p className="text-sm text-muted-foreground mb-2">by {item.artisan}</p>
                      <div className="flex items-center justify-between">
                        <span className="font-medium">${item.price}</span>
                        {item.inStock ? (
                          <Badge className="bg-green-500">In Stock</Badge>
                        ) : (
                          <Badge variant="secondary">Out of Stock</Badge>
                        )}
                      </div>
                      <div className="flex space-x-2 mt-4">
                        <Button 
                          size="sm" 
                          className="flex-1"
                          disabled={!item.inStock}
                        >
                          <ShoppingBag className="mr-2 h-4 w-4" />
                          {item.inStock ? 'Add to Cart' : 'Notify Me'}
                        </Button>
                        <Button variant="outline" size="sm">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="profile" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-4">
                  <Avatar className="h-16 w-16">
                    <AvatarImage src="" />
                    <AvatarFallback>{MOCK_USER.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="text-lg font-medium">{MOCK_USER.name}</h3>
                    <p className="text-muted-foreground">{MOCK_USER.email}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div className="flex items-center space-x-2">
                    <Calendar className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">Member since {MOCK_USER.joinDate}</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <MapPin className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm">New York, NY</span>
                  </div>
                </div>
                
                <Button variant="outline" className="w-full">
                  <User className="mr-2 h-4 w-4" />
                  Edit Profile
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Preferences</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <h4 className="text-sm font-medium mb-2">Favorite Categories</h4>
                  <div className="flex flex-wrap gap-2">
                    {MOCK_USER.favoriteCategories.map((category) => (
                      <Badge key={category} variant="secondary">
                        {category}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div>
                  <h4 className="text-sm font-medium mb-2">Spending Progress</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Collector Status</span>
                      <span>${MOCK_USER.totalSpent} / $2,000</span>
                    </div>
                    <Progress value={62} className="h-2" />
                    <p className="text-xs text-muted-foreground">
                      ${2000 - MOCK_USER.totalSpent} more to reach Premium Collector status
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="reviews" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Your Reviews</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-center py-12">
                <MessageSquare className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-lg font-medium mb-2">No reviews yet</h3>
                <p className="text-muted-foreground mb-4">
                  Share your experience with purchased items to help other buyers
                </p>
                <Button disabled>
                  View Orders to Review
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}