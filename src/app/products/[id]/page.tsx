
"use client";

import { use, useState } from 'react';
import Image from 'next/image';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { MOCK_PRODUCTS } from '@/app/lib/mock-data';
import { Button } from '@/components/ui/button';
import { useApp } from '@/components/providers/AppProvider';
import { ShoppingBag, Heart, ShieldCheck, Truck, RefreshCw, Check } from 'lucide-react';
import { toast } from '@/hooks/use-toast';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';

export default function ProductDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const product = MOCK_PRODUCTS.find(p => p.id === resolvedParams.id);
  const { addToCart } = useApp();
  const [quantity, setQuantity] = useState(1);

  if (!product) {
    return (
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
            <Button asChild><a href="/products">Back to Shop</a></Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
    toast({
      title: "Success",
      description: `Added ${quantity} ${product.name}(s) to your cart.`,
    });
  };

  return (
    <div className="flex-1 flex flex-col">
      <Header />
      
      <main className="flex-1 py-12 lg:py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Image Gallery */}
            <div className="space-y-4">
              <div className="aspect-square relative rounded-3xl overflow-hidden bg-muted">
                <Image
                  src={product.imageUrl}
                  alt={product.name}
                  fill
                  className="object-cover"
                  priority
                />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="aspect-square relative rounded-xl overflow-hidden bg-muted border-2 border-transparent hover:border-primary cursor-pointer transition-all">
                    <Image
                      src={`https://picsum.photos/seed/${product.id}-${i}/400/400`}
                      alt={`${product.name} view ${i}`}
                      fill
                      className="object-cover"
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Product Info */}
            <div className="flex flex-col">
              <div className="mb-6">
                <Badge variant="outline" className="mb-4 text-primary border-primary">{product.category}</Badge>
                <h1 className="text-4xl md:text-5xl font-headline font-bold mb-4">{product.name}</h1>
                <div className="flex items-center gap-4 mb-6">
                  <span className="text-3xl font-bold font-headline">${product.price.toFixed(2)}</span>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <span className="flex items-center mr-2">
                      {"★★★★★".split("").map((s, i) => <span key={i} className="text-amber-400">{s}</span>)}
                    </span>
                    (128 Reviews)
                  </div>
                </div>
                <p className="text-lg text-muted-foreground leading-relaxed">
                  {product.description}
                </p>
              </div>

              <div className="space-y-6 mb-8">
                <div>
                  <h3 className="font-semibold mb-3">Key Features</h3>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {product.features.map((feature, i) => (
                      <li key={i} className="flex items-center text-sm">
                        <Check className="h-4 w-4 mr-2 text-accent" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center border rounded-full h-12">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="px-4 h-full hover:bg-muted rounded-l-full transition-colors"
                    >
                      -
                    </button>
                    <span className="w-12 text-center font-medium">{quantity}</span>
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="px-4 h-full hover:bg-muted rounded-r-full transition-colors"
                    >
                      +
                    </button>
                  </div>
                  <Button 
                    size="lg" 
                    className="flex-1 h-12 bg-primary hover:bg-primary/90 rounded-full"
                    onClick={handleAddToCart}
                  >
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Add to Cart
                  </Button>
                  <Button variant="outline" size="icon" className="h-12 w-12 rounded-full">
                    <Heart className="h-5 w-5" />
                  </Button>
                </div>
              </div>

              <Separator className="my-8" />

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                    <Truck className="h-5 w-5" />
                  </div>
                  <div className="text-xs">
                    <p className="font-bold">Fast Shipping</p>
                    <p className="text-muted-foreground">2-4 business days</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                    <RefreshCw className="h-5 w-5" />
                  </div>
                  <div className="text-xs">
                    <p className="font-bold">30-Day Returns</p>
                    <p className="text-muted-foreground">Hassle-free process</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-muted flex items-center justify-center">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <div className="text-xs">
                    <p className="font-bold">2-Year Warranty</p>
                    <p className="text-muted-foreground">Certified quality</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
