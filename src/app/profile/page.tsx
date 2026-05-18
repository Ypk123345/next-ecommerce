
"use client";

import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useApp } from '@/components/providers/AppProvider';
import { MOCK_ORDERS } from '@/app/lib/mock-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { User, Package, MapPin, CreditCard, ChevronRight } from 'lucide-react';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';

export default function ProfilePage() {
  const { user } = useApp();

  if (!user) {
    return (
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Please Sign In</h1>
            <Button asChild><Link href="/login">Login</Link></Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col">
      <Header />
      
      <main className="flex-1 py-12 md:py-20 bg-muted/30">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
            {/* Sidebar Navigation */}
            <div className="space-y-4">
              <div className="bg-card rounded-3xl p-8 border shadow-sm text-center">
                <div className="h-24 w-24 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4 text-3xl font-headline font-bold">
                  {user.name.charAt(0)}
                </div>
                <h2 className="text-xl font-headline font-bold">{user.name}</h2>
                <p className="text-sm text-muted-foreground">{user.email}</p>
                <Badge className="mt-4 bg-muted text-muted-foreground hover:bg-muted border-none uppercase tracking-tighter text-[10px]">
                  {user.role} Account
                </Badge>
              </div>

              <nav className="bg-card rounded-3xl border shadow-sm overflow-hidden">
                <button className="w-full flex items-center justify-between p-4 text-sm font-medium hover:bg-muted border-b bg-muted/50">
                  <div className="flex items-center gap-3">
                    <User className="h-4 w-4" />
                    Personal Info
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </button>
                <button className="w-full flex items-center justify-between p-4 text-sm font-medium hover:bg-muted border-b">
                  <div className="flex items-center gap-3">
                    <Package className="h-4 w-4" />
                    My Orders
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </button>
                <button className="w-full flex items-center justify-between p-4 text-sm font-medium hover:bg-muted border-b">
                  <div className="flex items-center gap-3">
                    <MapPin className="h-4 w-4" />
                    Saved Addresses
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </button>
                <button className="w-full flex items-center justify-between p-4 text-sm font-medium hover:bg-muted">
                  <div className="flex items-center gap-3">
                    <CreditCard className="h-4 w-4" />
                    Payment Methods
                  </div>
                  <ChevronRight className="h-4 w-4 opacity-50" />
                </button>
              </nav>
            </div>

            {/* Main Content Area */}
            <div className="lg:col-span-3 space-y-10">
              <section id="orders">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-2xl font-headline font-bold">Recent Orders</h2>
                  <Button variant="link" className="text-primary font-bold">View all history</Button>
                </div>
                
                <div className="space-y-4">
                  {MOCK_ORDERS.map((order) => (
                    <Card key={order.id} className="rounded-2xl border shadow-sm overflow-hidden hover:border-primary/50 transition-colors">
                      <div className="bg-muted/30 p-4 flex flex-wrap justify-between items-center gap-4">
                        <div className="flex items-center gap-8">
                          <div>
                            <p className="text-[10px] text-muted-foreground uppercase font-bold">Order Placed</p>
                            <p className="text-sm font-medium">{new Date(order.createdAt).toLocaleDateString()}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-muted-foreground uppercase font-bold">Total</p>
                            <p className="text-sm font-bold">${order.total.toFixed(2)}</p>
                          </div>
                          <div>
                            <p className="text-[10px] text-muted-foreground uppercase font-bold">Ship To</p>
                            <p className="text-sm font-medium">{order.shippingAddress.name}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-[10px] text-muted-foreground uppercase font-bold">Order ID</p>
                          <p className="text-xs font-mono">{order.id}</p>
                        </div>
                      </div>
                      <CardContent className="p-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-6">
                            {order.items.map((item, i) => (
                              <div key={i} className="relative h-20 w-20 rounded-lg overflow-hidden border bg-muted">
                                <img src={item.imageUrl} alt={item.name} className="h-full w-full object-cover" />
                                <Badge className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center bg-primary border-none text-[10px]">
                                  {item.quantity}
                                </Badge>
                              </div>
                            ))}
                            <div>
                              <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none capitalize mb-2">
                                {order.status}
                              </Badge>
                              <h3 className="font-bold text-lg">{order.items[0].name}{order.items.length > 1 ? ` + ${order.items.length - 1} more` : ''}</h3>
                              <p className="text-sm text-muted-foreground">Arrived on Aug 12, 2024</p>
                            </div>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Button size="sm" className="bg-primary rounded-full px-6">Track Package</Button>
                            <Button size="sm" variant="outline" className="rounded-full">Order Details</Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </section>

              <section>
                <h2 className="text-2xl font-headline font-bold mb-6">Personal Details</h2>
                <Card className="rounded-3xl border shadow-sm">
                  <CardContent className="p-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                      <div className="space-y-1">
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Full Name</p>
                        <p className="font-medium text-lg">{user.name}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Email Address</p>
                        <p className="font-medium text-lg">{user.email}</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Phone Number</p>
                        <p className="font-medium text-lg">+1 (555) 000-0000</p>
                      </div>
                      <div className="space-y-1">
                        <p className="text-[10px] text-muted-foreground uppercase font-bold">Member Since</p>
                        <p className="font-medium text-lg">January 2024</p>
                      </div>
                    </div>
                    <div className="mt-8 pt-6 border-t">
                      <Button variant="outline" className="rounded-full">Edit Profile Information</Button>
                    </div>
                  </CardContent>
                </Card>
              </section>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
