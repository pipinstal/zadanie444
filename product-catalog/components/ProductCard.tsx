// components/ProductCard.tsx
"use client";

import { Product } from "@/types/product";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useState } from "react";

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [addedToCart, setAddedToCart] = useState(false);

  const handleAddToCart = () => {
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  return (
    <Card 
      className="overflow-hidden transition-all duration-300 hover:shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <CardHeader className="p-0">
        <div className="relative">
          <img 
            src={product.image} 
            alt={product.name}
            className="w-full h-48 object-cover transition-transform duration-300"
            style={{ transform: isHovered ? 'scale(1.05)' : 'scale(1)' }}
          />
          
          <Badge 
            className={`absolute top-2 right-2 ${
              product.inStock ? "bg-green-500" : "bg-red-500"
            }`}
          >
            {product.inStock ? "✅ В наличии" : "❌ Нет в наличии"}
          </Badge>
          
          <Badge className="absolute top-2 left-2 bg-yellow-500">
            ⭐ {product.rating}
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-4">
        <div className="text-sm text-gray-500 mb-1">{product.category}</div>
        <h3 className="font-semibold text-lg mb-2 line-clamp-1">{product.name}</h3>
        <p className="text-gray-600 text-sm mb-3 line-clamp-2">{product.description}</p>
        <div className="text-2xl font-bold text-blue-600">
          {product.price.toLocaleString()} ₸
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0">
        <Button 
          onClick={handleAddToCart}
          disabled={!product.inStock || addedToCart}
          className={`w-full ${
            addedToCart ? "bg-green-500" : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {addedToCart ? "✓ В корзине" : "🛒 Купить"}
        </Button>
      </CardFooter>
    </Card>
  );
}