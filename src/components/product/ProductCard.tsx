
"use client";

import Image from 'next/image';
import Link from 'next/link';
import { Plus, Heart } from 'lucide-react';
import { Product } from '@/app/lib/types';
import { useApp } from '@/components/providers/AppProvider';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useApp();

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your shopping bag.`,
    });
  };

  return (
    <Link href={`/products/${product.id}`}>
      <Card className="group overflow-hidden border-none shadow-sm hover:shadow-md transition-all duration-300 bg-card rounded-xl">
        <div className="relative aspect-square overflow-hidden bg-muted">
          <Image
            src={product.imageUrl}
            alt={product.name}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-110"
            data-ai-hint="product image"
          />
          <div className="absolute top-2 right-2 flex flex-col gap-2">
            <Button
              variant="secondary"
              size="icon"
              className="h-8 w-8 rounded-full shadow-sm opacity-0 group-hover:opacity-100 transition-opacity"
              onClick={(e) => { e.preventDefault(); e.stopPropagation(); }}
            >
              <Heart className="h-4 w-4" />
            </Button>
          </div>
          {product.stock < 10 && product.stock > 0 && (
            <Badge className="absolute bottom-2 left-2 bg-amber-500 hover:bg-amber-600 border-none text-[10px]">
              Low Stock
            </Badge>
          )}
        </div>
        <CardContent className="p-4">
          <p className="text-xs font-medium text-muted-foreground mb-1 uppercase tracking-wider">{product.category}</p>
          <h3 className="font-headline font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">
            {product.name}
          </h3>
          <p className="text-sm text-muted-foreground line-clamp-2 mt-1 h-10">
            {product.description}
          </p>
        </CardContent>
        <CardFooter className="p-4 pt-0 flex items-center justify-between">
          <div className="flex flex-col">
            <span className="text-xl font-bold font-headline">${product.price.toFixed(2)}</span>
          </div>
          <Button
            size="sm"
            onClick={handleAddToCart}
            className="bg-accent text-accent-foreground hover:bg-accent/80 h-9 px-4 rounded-full"
          >
            <Plus className="h-4 w-4 mr-1" />
            Add
          </Button>
        </CardFooter>
      </Card>
    </Link>
  );
}
