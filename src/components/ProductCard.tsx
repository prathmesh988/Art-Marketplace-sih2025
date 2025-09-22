import { Card, CardContent, CardFooter } from "./ui/card";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Heart, Eye, ShoppingCart } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: string;
  artisan: {
    name: string;
    avatar?: string;
    rating: number;
  };
  has3DModel: boolean;
  tags: string[];
  likes: number;
  isLiked?: boolean;
}

interface ProductCardProps {
  product: Product;
  onProductClick: (productId: string) => void;
  onAddToCart?: (productId: string) => void;
  onToggleLike?: (productId: string) => void;
}

export function ProductCard({ product, onProductClick, onAddToCart, onToggleLike }: ProductCardProps) {
  return (
    <Card className="group cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-1">
      <div className="relative overflow-hidden rounded-t-lg">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-105"
          onClick={() => onProductClick(product.id)}
        />

        {/* 3D Badge */}
        {product.has3DModel && (
          <Badge className="absolute top-2 left-2 bg-primary text-primary-foreground">
            3D View
          </Badge>
        )}

        {/* Like Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleLike?.(product.id);
          }}
          className="absolute top-2 right-2 p-2 bg-white/90 rounded-full hover:bg-white transition-colors"
        >
          <Heart
            className={`h-4 w-4 ${
              product.isLiked
                ? "fill-red-500 text-red-500"
                : "text-muted-foreground"
            }`}
          />
        </button>

        {/* Quick View */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onProductClick(product.id);
            }}
            className="transform translate-y-2 group-hover:translate-y-0 transition-transform"
          >
            <Eye className="mr-2 h-4 w-4" />
            Quick View
          </Button>
        </div>
      </div>

      <CardContent className="p-4">
        <div className="flex items-center space-x-2 mb-2">
          <Avatar className="h-6 w-6">
            <AvatarImage src={product.artisan.avatar} />
            <AvatarFallback>{product.artisan.name[0]}</AvatarFallback>
          </Avatar>
          <span className="text-sm text-muted-foreground">
            {product.artisan.name}
          </span>
          <div className="flex items-center">
            <span className="text-xs text-yellow-500">★</span>
            <span className="text-xs text-muted-foreground ml-1">
              {product.artisan.rating}
            </span>
          </div>
        </div>

        <h3
          className="font-medium mb-1 line-clamp-1"
          onClick={() => onProductClick(product.id)}
        >
          {product.name}
        </h3>
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {product.description}
        </p>

        <div className="flex flex-wrap gap-1 mb-3">
          {product.tags.slice(0, 2).map((tag) => (
            <Badge key={tag} variant="secondary" className="text-xs">
              {tag}
            </Badge>
          ))}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <span className="text-lg font-semibold">₹{product.price}</span>
          <div className="flex items-center text-sm text-muted-foreground">
            <Heart className="h-3 w-3 mr-1" />
            {product.likes}
          </div>
        </div>

        {onAddToCart && (
          <Button
            size="sm"
            onClick={(e) => {
              e.stopPropagation();
              onAddToCart(product.id);
            }}
          >
            <ShoppingCart className="mr-2 h-4 w-4" />
            Add to Cart
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}