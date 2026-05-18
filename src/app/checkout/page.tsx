
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useApp } from '@/components/providers/AppProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { CheckCircle2, ShieldCheck, ArrowLeft, ArrowRight } from 'lucide-react';
import { Progress } from "@/components/ui/progress";
import { toast } from '@/hooks/use-toast';

export default function CheckoutPage() {
  const router = useRouter();
  const { cart, cartTotal, clearCart } = useApp();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    address: '',
    city: '',
    zip: '',
    cardNumber: '',
    expiry: '',
    cvv: ''
  });

  if (cart.length === 0 && step < 3) {
    return (
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 flex flex-col items-center justify-center py-20">
          <h1 className="text-2xl font-bold mb-4">Your cart is empty</h1>
          <Button asChild><Link href="/products">Return to Shop</Link></Button>
        </main>
        <Footer />
      </div>
    );
  }

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    if (step === 2) {
      // Complete purchase simulation
      setTimeout(() => {
        clearCart();
        setStep(3);
        toast({
          title: "Order Placed!",
          description: "Thank you for your purchase. We're preparing your order.",
        });
      }, 1500);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="flex-1 flex flex-col">
      <Header />
      
      <main className="flex-1 py-12 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="mb-12">
            <div className="flex justify-between items-center mb-4">
              <h1 className="text-3xl font-headline font-bold">Secure Checkout</h1>
              <span className="text-sm font-medium text-muted-foreground">Step {step} of 3</span>
            </div>
            <Progress value={step * 33.33} className="h-2" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            <div className="lg:col-span-3">
              {step === 1 && (
                <div className="bg-card p-8 rounded-3xl border shadow-sm space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <h2 className="text-xl font-headline font-bold">Shipping Information</h2>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" name="name" placeholder="John Doe" value={formData.name} onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" name="email" type="email" placeholder="john@example.com" value={formData.email} onChange={handleInputChange} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Shipping Address</Label>
                      <Input id="address" name="address" placeholder="123 Main St" value={formData.address} onChange={handleInputChange} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="city">City</Label>
                        <Input id="city" name="city" placeholder="New York" value={formData.city} onChange={handleInputChange} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="zip">ZIP Code</Label>
                        <Input id="zip" name="zip" placeholder="10001" value={formData.zip} onChange={handleInputChange} />
                      </div>
                    </div>
                  </div>
                  <Button onClick={handleNext} className="w-full h-12 bg-primary text-lg mt-4 rounded-xl">
                    Continue to Payment
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              )}

              {step === 2 && (
                <div className="bg-card p-8 rounded-3xl border shadow-sm space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-headline font-bold">Payment Details</h2>
                    <div className="flex gap-2">
                      <div className="h-6 w-10 bg-muted rounded border flex items-center justify-center text-[8px] font-bold">VISA</div>
                      <div className="h-6 w-10 bg-muted rounded border flex items-center justify-center text-[8px] font-bold">MC</div>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2">
                      <Label htmlFor="cardNumber">Card Number</Label>
                      <Input id="cardNumber" name="cardNumber" placeholder="0000 0000 0000 0000" value={formData.cardNumber} onChange={handleInputChange} />
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="expiry">Expiry (MM/YY)</Label>
                        <Input id="expiry" name="expiry" placeholder="12/26" value={formData.expiry} onChange={handleInputChange} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="cvv">CVV</Label>
                        <Input id="cvv" name="cvv" placeholder="123" value={formData.cvv} onChange={handleInputChange} />
                      </div>
                    </div>
                  </div>
                  <div className="p-4 bg-muted/50 rounded-xl flex items-start gap-3">
                    <ShieldCheck className="h-5 w-5 text-accent mt-0.5" />
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Your transaction is secure and encrypted. We do not store your full card details.
                    </p>
                  </div>
                  <div className="flex gap-4">
                    <Button variant="outline" onClick={() => setStep(1)} className="h-12 w-1/3 rounded-xl">
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back
                    </Button>
                    <Button onClick={handleNext} className="h-12 flex-1 bg-accent text-accent-foreground hover:bg-accent/90 text-lg font-bold rounded-xl">
                      Complete Order
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="bg-card p-12 rounded-3xl border shadow-sm text-center space-y-6 animate-in zoom-in duration-500">
                  <div className="h-20 w-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
                    <CheckCircle2 className="h-10 w-10" />
                  </div>
                  <h2 className="text-3xl font-headline font-bold">Order Confirmed!</h2>
                  <p className="text-muted-foreground max-w-sm mx-auto">
                    Thank you for shopping with ShopEase Next. Your order #SEN-8942 has been placed and is being processed.
                  </p>
                  <div className="py-8">
                    <Button asChild className="h-14 px-10 text-lg font-bold rounded-full">
                      <Link href="/profile#orders">Track My Order</Link>
                    </Button>
                  </div>
                  <p className="text-sm text-muted-foreground">
                    A confirmation email has been sent to <span className="font-bold text-foreground">{formData.email}</span>
                  </p>
                </div>
              )}
            </div>

            <div className="lg:col-span-2">
              <div className="bg-card rounded-3xl p-6 border sticky top-24">
                <h3 className="font-headline font-bold text-lg mb-4">Summary</h3>
                <div className="space-y-3 mb-6 max-h-48 overflow-auto pr-2">
                  {cart.map(item => (
                    <div key={item.id} className="flex justify-between items-center text-sm">
                      <span className="text-muted-foreground line-clamp-1 flex-1 pr-2">{item.name} x {item.quantity}</span>
                      <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  ))}
                </div>
                <Separator className="my-4" />
                <div className="space-y-2 text-sm mb-6">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>${cartTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-accent">Free</span>
                  </div>
                </div>
                <div className="flex justify-between text-xl font-headline font-bold">
                  <span>Total</span>
                  <span>${cartTotal.toFixed(2)}</span>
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
