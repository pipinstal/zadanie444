"use client";

import { Products } from "@/types";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface ProductListProps {
  products: Products[];
}

export default function ProductList({ products }: ProductListProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {products.map((product) => (
        <Card key={product.id} className="flex flex-col justify-between hover:shadow-lg transition-shadow duration-300">
          <CardHeader>
            <div className="w-full h-48 bg-green-50 rounded-md flex items-center justify-center mb-4 overflow-hidden">
              <span className="text-purple-300 text-sm italic">{product.brand}</span>
            </div>
            <CardTitle className="text-xl">{product.name}</CardTitle>
            <CardDescription className="text-sm font-medium text-gray-500">
              {product.brand}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 line-clamp-3">
              {product.description}
            </p>
            <div className="mt-4 font-semibold text-lg">
              {product.price} руб. <span className="text-sm text-purple-400 font-normal">/ {product.volume}</span>
            </div>
          </CardContent>
          <CardFooter>
            <Button className="w-full bg-green-600 hover:bg-green-700 text-white">
              В корзину
            </Button>
          </CardFooter>
        </Card>
      ))}
    </div>
  );
}