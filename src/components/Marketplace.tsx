import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ProductCard, Product } from "./ProductCard";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Grid3X3, List, Filter, Star, TrendingUp } from "lucide-react";

interface MarketplaceProps {
  onAddToCart: (productId: string) => void;
  onToggleLike: (productId: string) => void;
}

const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Handcrafted Ceramic Vase',
    description: 'Beautiful handmade ceramic vase with unique glazing technique passed down through generations.',
    price: 890.99,
    image: 'https://images.unsplash.com/photo-1675604587136-f91dc1a4473b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYW5kbWFkZSUyMHBvdHRlcnklMjBjZXJhbWljJTIwdmFzZXxlbnwxfHx8fDE3NTc1MjkzMjB8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Pottery',
    artisan: {
      name: 'Maya Chen',
      rating: 4.9
    },
    has3DModel: true,
    tags: ['ceramic', 'handmade', 'home-decor'],
    likes: 245,
    isLiked: false
  },
  {
    id: '2',
    name: 'Wooden Sculpture Art',
    description: 'Intricate wooden sculpture carved from sustainably sourced oak wood.',
    price: 1500.00,
    image: 'https://images.unsplash.com/photo-1722412084496-77d9c4b72edd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b29kZW4lMjBzY3VscHR1cmUlMjBhcnQlMjBjcmFmdHxlbnwxfHx8fDE3NTc1MjkzMjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Woodwork',
    artisan: {
      name: 'David Martinez',
      rating: 4.8
    },
    has3DModel: true,
    tags: ['wood', 'sculpture', 'eco-friendly'],
    likes: 189,
    isLiked: true
  },
  {
    id: '3',
    name: 'Handmade Silver Jewelry',
    description: 'Elegant silver necklace with semi-precious stones, handcrafted with traditional techniques.',
    price: 1250.50,
    image: 'https://images.unsplash.com/photo-1641443659808-5e3477f7e195?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqZXdlbHJ5JTIwaGFuZG1hZGUlMjBjcmFmdHxlbnwxfHx8fDE3NTc1MjkzMjF8MA&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Jewelry',
    artisan: {
      name: 'Sarah Johnson',
      rating: 4.7
    },
    has3DModel: false,
    tags: ['silver', 'jewelry', 'gemstones'],
    likes: 312,
    isLiked: false
  },
  {
    id: '4',
    name: 'Woven Textile Art',
    description: 'Traditional hand-woven textile with intricate patterns and natural dyes.',
    price: 750.00,
    image: 'https://images.unsplash.com/photo-1719462193202-7064a0b3fd04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZXh0aWxlJTIwd2VhdmluZyUyMGZhYnJpYyUyMGNyYWZ0fGVufDF8fHx8MTc1NzUyOTMyMnww&ixlib=rb-4.1.0&q=80&w=1080',
    category: 'Textiles',
    artisan: {
      name: 'Maria Rodriguez',
      rating: 4.9
    },
    has3DModel: false,
    tags: ['textile', 'weaving', 'natural-dyes'],
    likes: 156,
    isLiked: false
  }
];

const CATEGORIES = ['All', 'Pottery', 'Woodwork', 'Jewelry', 'Textiles', 'Glass', 'Metalwork'];

export function Marketplace({ onAddToCart, onToggleLike }: MarketplaceProps) {
  const navigate = useNavigate();
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');

  const handleProductClick = (productId: string) => {
    navigate(`/product/${productId}`);
  };

  const filteredProducts = products.filter(product => 
    selectedCategory === 'All' || product.category === selectedCategory
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.artisan.rating - a.artisan.rating;
      case 'popular':
        return b.likes - a.likes;
      default:
        return 0;
    }
  });

  const handleToggleLike = (productId: string) => {
    setProducts(prev => prev.map(product => 
      product.id === productId 
        ? { ...product, isLiked: !product.isLiked, likes: product.isLiked ? product.likes - 1 : product.likes + 1 }
        : product
    ));
    onToggleLike(productId);
  };

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Hero Section */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold mb-4">Discover Unique Handcrafted Treasures</h1>
        <p className="text-xl text-muted-foreground mb-8">
          Support artisans from all over the country and bring authentic craftsmanship to your home
        </p>
        <div className="flex items-center justify-center space-x-6 text-sm">
          <div className="flex items-center">
          </div>
          <div className="flex items-center">
          </div>
        </div>
      </div>

      {/* Filters and Controls */}
      <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 mb-8">
        {/* Categories */}
        <Tabs value={selectedCategory} onValueChange={setSelectedCategory}>
          <TabsList className="grid grid-cols-4 lg:grid-cols-7 w-full lg:w-auto">
            {CATEGORIES.map((category) => (
              <TabsTrigger key={category} value={category} className="text-xs lg:text-sm">
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Controls */}
        <div className="flex items-center space-x-4">
          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger className="w-40">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="featured">Featured</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
              <SelectItem value="popular">Most Popular</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex border rounded-lg">
            <Button
              variant={viewMode === 'grid' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('grid')}
            >
              <Grid3X3 className="h-4 w-4" />
            </Button>
            <Button
              variant={viewMode === 'list' ? 'default' : 'ghost'}
              size="sm"
              onClick={() => setViewMode('list')}
            >
              <List className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Filter Badges */}
      <div className="flex flex-wrap gap-2 mb-6">
        {selectedCategory !== 'All' && (
          <Badge variant="secondary" className="px-3 py-1">
            {selectedCategory}
            <button 
              onClick={() => setSelectedCategory('All')}
              className="ml-2 hover:text-destructive"
            >
              ×
            </button>
          </Badge>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-muted-foreground">
          Showing {sortedProducts.length} {sortedProducts.length === 1 ? 'result' : 'results'}
        </p>
      </div>

      {/* Products Grid */}
      <div className={`grid gap-6 ${
        viewMode === 'grid' 
          ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4' 
          : 'grid-cols-1 max-w-4xl mx-auto'
      }`}>
        {sortedProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            onProductClick={handleProductClick}
            onAddToCart={onAddToCart}
            onToggleLike={handleToggleLike}
          />
        ))}
      </div>

      {/* Load More */}
      <div className="text-center mt-12">
        <Button variant="outline" size="lg">
          Load More Products
        </Button>
      </div>
    </div>
  );
}