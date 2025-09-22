import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Card, CardContent } from "./ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { ThreeDViewer } from "./ThreeDViewer";
import { Separator } from "./ui/separator";
import { Heart, ShoppingCart, Share2, Shield, Truck, RotateCcw, Star, MapPin } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface ProductDetailProps {
  onAddToCart: (productId: string) => void;
}

const MOCK_PRODUCT = {
  id: '1',
  name: 'Handcrafted Ceramic Vase',
  description: 'This beautiful ceramic vase represents hours of meticulous craftsmanship. Created using traditional pottery techniques passed down through generations, each piece features a unique glazing pattern that makes it truly one-of-a-kind.',
  price: 890.99,
  originalPrice: 1200.00,
  image: 'https://images.unsplash.com/photo-1675604587136-f91dc1a4473b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHBvdHRlcnklMjBjZXJhbWljJTIwdmFzZXxlbnwxfHx8fDE3NTc1MjkzMjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
  category: 'Pottery',
  artisan: {
    name: 'Maya Chen',
    avatar: '',
    rating: 4.9,
    reviewCount: 156,
    location: 'Indore, India',
    bio: 'Master potter with 20+ years of experience specializing in traditional Indian ceramics.',
    totalSales: 1240
  },
  has3DModel: true,
  tags: ['ceramic', 'handmade', 'home-decor', 'vase', 'traditional'],
  likes: 245,
  isLiked: false,
  inStock: 5,
  materials: ['High-fire ceramic', 'Natural glazes', 'Lead-free finish'],
  dimensions: {
    height: '12 inches',
    width: '6 inches',
    weight: '2.5 lbs'
  },
  careInstructions: 'Hand wash only. Avoid sudden temperature changes. Not microwave safe.',
  story: 'This vase was inspired by the changing seasons in Indore. The glaze pattern mimics the flow of cherry blossoms in spring wind, created using a technique that has been refined over three generations in my family workshop.',
  reviews: [
    {
      id: 1,
      user: 'Emily Davis',
      rating: 5,
      comment: 'Absolutely stunning piece! The craftsmanship is exceptional.',
      date: '2 days ago'
    },
    {
      id: 2,
      user: 'Michael Brown',
      rating: 5,
      comment: 'Perfect addition to my collection. Fast shipping and great packaging.',
      date: '1 week ago'
    }
  ]
};

export function ProductDetail({ onAddToCart }: ProductDetailProps) {
  const { productId } = useParams<{ productId: string }>();
  const navigate = useNavigate();
  
  const [selectedTab, setSelectedTab] = useState('overview');
  const [selectedMediaTab, setSelectedMediaTab] = useState('photos'); // Add state for media tabs
  const [quantity, setQuantity] = useState(1);
  const [isLiked, setIsLiked] = useState(MOCK_PRODUCT.isLiked);
  const [showFullscreen3D, setShowFullscreen3D] = useState(false);
  
  const product = MOCK_PRODUCT; // In real app, fetch by productId

  const handleAddToCart = () => {
    if (productId) {
      onAddToCart(productId);
    }
  };

  const handleToggleLike = () => {
    setIsLiked(!isLiked);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Breadcrumb */}
      <div className="mb-6">
        <button
          onClick={() => navigate("/")}
          className="text-primary hover:underline"
        >
          ← Back to Marketplace
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Product Images and 3D Viewer */}
        <div className="space-y-4">
          <Tabs
            value={selectedMediaTab}
            onValueChange={setSelectedMediaTab}
            className="w-full"
          >
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="photos">2D View</TabsTrigger>
              {product.has3DModel && (
                <TabsTrigger value="3d">3D View</TabsTrigger>
              )}
            </TabsList>

            <TabsContent value="photos" className="space-y-4">
              <div className="grid grid-cols-1 gap-4">
                {/* Main image */}
                <div className="aspect-square rounded-lg overflow-hidden">
                  <ImageWithFallback
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Additional photos from assets */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="aspect-square rounded-lg overflow-hidden">
                    <img
                      src="/assets/sampleAssets/vase/top.png"
                      alt={`${product.name} - Top view`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                    />
                    <p className="text-xs text-center text-muted-foreground mt-1">
                      Top View
                    </p>
                  </div>

                  <div className="aspect-square rounded-lg overflow-hidden">
                    <img
                      src="/assets/sampleAssets/vase/side.png"
                      alt={`${product.name} - Side view`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                    />
                    <p className="text-xs text-center text-muted-foreground mt-1">
                      Side View
                    </p>
                  </div>

                  <div className="aspect-square rounded-lg overflow-hidden">
                    <img
                      src="/assets/sampleAssets/vase/bottom.png"
                      alt={`${product.name} - Bottom view`}
                      className="w-full h-full object-cover hover:scale-105 transition-transform cursor-pointer"
                    />
                    <p className="text-xs text-center text-muted-foreground mt-1">
                      Bottom View
                    </p>
                  </div>
                </div>
              </div>
            </TabsContent>

            {product.has3DModel && (
              <TabsContent value="3d">
                <ThreeDViewer
                  productName={product.name}
                  isFullscreen={showFullscreen3D}
                  onToggleFullscreen={() =>
                    setShowFullscreen3D(!showFullscreen3D)
                  }
                />
              </TabsContent>
            )}
          </Tabs>
        </div>

        {/* Product Information */}
        <div className="space-y-6">
          {/* Header */}
          <div>
            <Badge className="mb-2">{product.category}</Badge>
            <h1 className="text-3xl font-bold mb-2">{product.name}</h1>
            <div className="flex items-center space-x-4">
              <div className="flex items-center">
                <Star className="h-4 w-4 text-yellow-500 mr-1" />
                <span className="font-medium">{product.artisan.rating}</span>
                <span className="text-muted-foreground ml-1">
                  ({product.artisan.reviewCount} reviews)
                </span>
              </div>
              <div className="flex items-center text-muted-foreground">
                <Heart className="h-4 w-4 mr-1" />
                {product.likes + (isLiked ? 1 : 0)} likes
              </div>
            </div>
          </div>

          {/* Price */}
          <div className="flex items-baseline space-x-2">
            <span className="text-3xl font-bold">₹{product.price}</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">
                ₹{product.originalPrice}
              </span>
            )}
            <Badge variant="destructive">25% OFF</Badge>
          </div>

          {/* Artisan Info */}
          <Card>
            <CardContent className="p-4">
              <div className="flex items-center space-x-3">
                <Avatar className="h-12 w-12">
                  <AvatarImage src={product.artisan.avatar} />
                  <AvatarFallback>{product.artisan.name[0]}</AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-2">
                    <h3 className="font-medium">{product.artisan.name}</h3>
                    <Badge variant="secondary">Verified Artisan</Badge>
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground mt-1">
                    <MapPin className="h-3 w-3 mr-1" />
                    {product.artisan.location}
                  </div>
                </div>
                <div className="text-right text-sm">
                  <div className="font-medium">
                    {product.artisan.totalSales}+ sales
                  </div>
                  <div className="text-muted-foreground">Master Artisan</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Stock Status */}
          <div className="flex items-center space-x-2">
            <div className="h-2 w-2 bg-green-500 rounded-full"></div>
            <span className="text-sm text-green-600">
              In Stock ({product.inStock} available)
            </span>
          </div>

          {/* Quantity and Actions */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="flex items-center border rounded-lg">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  disabled={quantity <= 1}
                >
                  -
                </Button>
                <span className="px-4 py-2 min-w-[60px] text-center">
                  {quantity}
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() =>
                    setQuantity(Math.min(product.inStock, quantity + 1))
                  }
                  disabled={quantity >= product.inStock}
                >
                  +
                </Button>
              </div>
              <span className="text-sm text-muted-foreground">
                Total: ₹{(product.price * quantity).toFixed(2)}
              </span>
            </div>

            <div className="flex space-x-3">
              <Button onClick={handleAddToCart} className="flex-1">
                <ShoppingCart className="mr-2 h-4 w-4" />
                Add to Cart
              </Button>
              <Button variant="outline" onClick={handleToggleLike}>
                <Heart
                  className={`mr-2 h-4 w-4 ${
                    isLiked ? "fill-red-500 text-red-500" : ""
                  }`}
                />
                {isLiked ? "Liked" : "Like"}
              </Button>
              <Button variant="outline">
                <Share2 className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Guarantees */}
          <div className="grid grid-cols-3 gap-4 py-4 border-y">
            <div className="text-center">
              <Truck className="h-5 w-5 mx-auto mb-1" />
              <div className="text-xs font-medium">Free Shipping</div>
              <div className="text-xs text-muted-foreground">
                Orders over ₹300
              </div>
            </div>
            <div className="text-center">
              <RotateCcw className="h-5 w-5 mx-auto mb-1" />
              <div className="text-xs font-medium">30-Day Returns</div>
              <div className="text-xs text-muted-foreground">Easy returns</div>
            </div>
            <div className="text-center">
              <Shield className="h-5 w-5 mx-auto mb-1" />
              <div className="text-xs font-medium">Authenticity</div>
              <div className="text-xs text-muted-foreground">Guaranteed</div>
            </div>
          </div>
        </div>
      </div>

      {/* Product Details Tabs */}
      <div className="mt-12">
        <Tabs value={selectedTab} onValueChange={setSelectedTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="story">Artisan Story</TabsTrigger>
            <TabsTrigger value="details">Details</TabsTrigger>
            <TabsTrigger value="reviews">Reviews</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-6">
            <div className="space-y-4">
              <p className="text-muted-foreground leading-relaxed">
                {product.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="secondary">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </TabsContent>

          <TabsContent value="story" className="mt-6">
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <Avatar className="h-16 w-16">
                  <AvatarImage src={product.artisan.avatar} />
                  <AvatarFallback>{product.artisan.name[0]}</AvatarFallback>
                </Avatar>
                <div>
                  <h3 className="text-lg font-medium">
                    {product.artisan.name}
                  </h3>
                  <p className="text-muted-foreground">{product.artisan.bio}</p>
                </div>
              </div>
              <Separator />
              <p className="leading-relaxed">{product.story}</p>
            </div>
          </TabsContent>

          <TabsContent value="details" className="mt-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="font-medium mb-3">Dimensions & Materials</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Height:</span>
                    <span>{product.dimensions.height}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Width:</span>
                    <span>{product.dimensions.width}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Weight:</span>
                    <span>{product.dimensions.weight}</span>
                  </div>
                </div>
                <div className="mt-4">
                  <h4 className="font-medium mb-2">Materials</h4>
                  <ul className="text-sm text-muted-foreground space-y-1">
                    {product.materials.map((material, index) => (
                      <li key={index}>• {material}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div>
                <h3 className="font-medium mb-3">Care Instructions</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {product.careInstructions}
                </p>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-6">
              <div className="flex items-center space-x-4">
                <div className="text-center">
                  <div className="text-3xl font-bold">
                    {product.artisan.rating}
                  </div>
                  <div className="flex justify-center">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-4 w-4 ${
                          i < Math.floor(product.artisan.rating)
                            ? "text-yellow-500 fill-yellow-500"
                            : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {product.artisan.reviewCount} reviews
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {product.reviews.map((review) => (
                  <Card key={review.id}>
                    <CardContent className="p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{review.user}</span>
                          <div className="flex">
                            {[...Array(review.rating)].map((_, i) => (
                              <Star
                                key={i}
                                className="h-3 w-3 text-yellow-500 fill-yellow-500"
                              />
                            ))}
                          </div>
                        </div>
                        <span className="text-sm text-muted-foreground">
                          {review.date}
                        </span>
                      </div>
                      <p className="text-sm">{review.comment}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}