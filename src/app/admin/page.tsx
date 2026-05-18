
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { useApp } from '@/components/providers/AppProvider';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Plus, Edit, Trash2, Sparkles, Package, ShoppingBag, LayoutDashboard, Settings } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { MOCK_PRODUCTS, MOCK_ORDERS } from '@/app/lib/mock-data';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { generateProductDescription } from '@/ai/flows/ai-product-description-generation';
import { toast } from '@/hooks/use-toast';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

export default function AdminPage() {
  const { user } = useApp();
  const [products, setProducts] = useState(MOCK_PRODUCTS);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [newProduct, setNewProduct] = useState({
    name: '',
    category: 'Electronics',
    price: '',
    stock: '',
    description: '',
    features: ''
  });

  if (!user || user.role !== 'admin') {
    return (
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-2xl font-bold mb-4">Unauthorized Access</h1>
            <p className="text-muted-foreground mb-6">You need administrative privileges to view this page.</p>
            <Button asChild><Link href="/">Go Home</Link></Button>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  const handleAiGenerate = async () => {
    if (!newProduct.name || !newProduct.features) {
      toast({
        title: "Missing Information",
        description: "Please provide a product name and some features first.",
        variant: "destructive"
      });
      return;
    }

    setIsAiLoading(true);
    try {
      const result = await generateProductDescription({
        productName: newProduct.name,
        keyFeatures: newProduct.features.split(',').map(f => f.trim())
      });
      setNewProduct(prev => ({ ...prev, description: result.description }));
      toast({
        title: "AI Description Generated!",
        description: "Review and edit the compelling copy below.",
      });
    } catch (error) {
      console.error(error);
      toast({
        title: "AI Generation Failed",
        description: "We couldn't generate a description at this time.",
        variant: "destructive"
      });
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleAddProduct = () => {
    toast({
      title: "Product Added",
      description: `${newProduct.name} has been added to the catalog.`,
    });
    setNewProduct({ name: '', category: 'Electronics', price: '', stock: '', description: '', features: '' });
  };

  return (
    <div className="flex-1 flex flex-col">
      <Header />
      
      <main className="flex-1 py-12">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <div>
              <h1 className="text-3xl font-headline font-bold">Admin Console</h1>
              <p className="text-muted-foreground">Manage your store's inventory and orders.</p>
            </div>
            
            <Dialog>
              <DialogTrigger asChild>
                <Button className="bg-primary hover:bg-primary/90 rounded-full h-11">
                  <Plus className="mr-2 h-4 w-4" />
                  Add New Product
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-headline font-bold">Create Product</DialogTitle>
                </DialogHeader>
                <div className="space-y-6 py-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="prod-name">Product Name</Label>
                      <Input 
                        id="prod-name" 
                        placeholder="e.g. Ultra Smartwatch" 
                        value={newProduct.name}
                        onChange={(e) => setNewProduct(prev => ({ ...prev, name: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="prod-cat">Category</Label>
                      <Input 
                        id="prod-cat" 
                        placeholder="Electronics" 
                        value={newProduct.category}
                        onChange={(e) => setNewProduct(prev => ({ ...prev, category: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="prod-price">Price ($)</Label>
                      <Input 
                        id="prod-price" 
                        type="number" 
                        placeholder="199.99" 
                        value={newProduct.price}
                        onChange={(e) => setNewProduct(prev => ({ ...prev, price: e.target.value }))}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="prod-stock">Stock</Label>
                      <Input 
                        id="prod-stock" 
                        type="number" 
                        placeholder="50" 
                        value={newProduct.stock}
                        onChange={(e) => setNewProduct(prev => ({ ...prev, stock: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="prod-features">Key Features (comma separated)</Label>
                    <Input 
                      id="prod-features" 
                      placeholder="Noise cancellation, 40h battery, Bluetooth 5.2" 
                      value={newProduct.features}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, features: e.target.value }))}
                    />
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center mb-1">
                      <Label htmlFor="prod-desc">Product Description</Label>
                      <Button 
                        type="button" 
                        variant="ghost" 
                        size="sm" 
                        className="text-purple-600 h-8 flex items-center hover:bg-purple-50"
                        onClick={handleAiGenerate}
                        disabled={isAiLoading}
                      >
                        <Sparkles className="h-3.5 w-3.5 mr-1.5" />
                        {isAiLoading ? 'Writing...' : 'AI Generate'}
                      </Button>
                    </div>
                    <Textarea 
                      id="prod-desc" 
                      placeholder="Describe your product here..." 
                      className="min-h-[150px] leading-relaxed"
                      value={newProduct.description}
                      onChange={(e) => setNewProduct(prev => ({ ...prev, description: e.target.value }))}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => {}}>Cancel</Button>
                  <Button onClick={handleAddProduct} className="bg-primary">Save Product</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            <Card className="rounded-2xl border-none shadow-sm bg-primary text-primary-foreground">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm opacity-80 uppercase tracking-wider font-medium">Total Sales</p>
                  <ShoppingBag className="h-4 w-4 opacity-50" />
                </div>
                <h3 className="text-3xl font-headline font-bold">$12,482.00</h3>
                <p className="text-xs mt-2 opacity-80">+14% from last month</p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl border-none shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Total Orders</p>
                  <Package className="h-4 w-4 text-muted-foreground/50" />
                </div>
                <h3 className="text-3xl font-headline font-bold">156</h3>
                <p className="text-xs mt-2 text-green-500">24 pending shipment</p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl border-none shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Unique Visitors</p>
                  <LayoutDashboard className="h-4 w-4 text-muted-foreground/50" />
                </div>
                <h3 className="text-3xl font-headline font-bold">2.4k</h3>
                <p className="text-xs mt-2 text-muted-foreground">Last 30 days</p>
              </CardContent>
            </Card>
            <Card className="rounded-2xl border-none shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm text-muted-foreground uppercase tracking-wider font-medium">Return Rate</p>
                  <Settings className="h-4 w-4 text-muted-foreground/50" />
                </div>
                <h3 className="text-3xl font-headline font-bold">2.1%</h3>
                <p className="text-xs mt-2 text-muted-foreground">Well below average</p>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-8">
            <Card className="rounded-3xl border shadow-sm overflow-hidden">
              <CardHeader className="bg-muted/30 pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-headline font-bold text-xl">Product Inventory</CardTitle>
                  <Button variant="ghost" size="sm">View All</Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="pl-6 w-[300px]">Product</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Price</TableHead>
                      <TableHead>Stock</TableHead>
                      <TableHead className="text-right pr-6">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {products.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="pl-6">
                          <div className="flex items-center gap-3">
                            <div className="h-10 w-10 rounded bg-muted overflow-hidden flex-shrink-0">
                              <img src={p.imageUrl} alt={p.name} className="h-full w-full object-cover" />
                            </div>
                            <span className="font-medium">{p.name}</span>
                          </div>
                        </TableCell>
                        <TableCell>{p.category}</TableCell>
                        <TableCell className="font-medium">${p.price.toFixed(2)}</TableCell>
                        <TableCell>
                          <div className="flex items-center gap-2">
                            <span className={`h-2 w-2 rounded-full ${p.stock < 10 ? 'bg-amber-500' : 'bg-green-500'}`} />
                            {p.stock} units
                          </div>
                        </TableCell>
                        <TableCell className="text-right pr-6">
                          <div className="flex items-center justify-end gap-2">
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
                              <Edit className="h-4 w-4" />
                            </Button>
                            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive">
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>

            <Card className="rounded-3xl border shadow-sm overflow-hidden">
              <CardHeader className="bg-muted/30 pb-4">
                <div className="flex items-center justify-between">
                  <CardTitle className="font-headline font-bold text-xl">Recent Orders</CardTitle>
                  <Button variant="ghost" size="sm">Manage Orders</Button>
                </div>
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow className="hover:bg-transparent">
                      <TableHead className="pl-6">Order ID</TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="text-right pr-6">Action</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {MOCK_ORDERS.map((o) => (
                      <TableRow key={o.id}>
                        <TableCell className="pl-6 font-medium font-mono text-xs">{o.id}</TableCell>
                        <TableCell>
                          <div className="flex flex-col">
                            <span className="font-medium">{o.shippingAddress.name}</span>
                            <span className="text-xs text-muted-foreground">{o.shippingAddress.email}</span>
                          </div>
                        </TableCell>
                        <TableCell className="text-sm">{new Date(o.createdAt).toLocaleDateString()}</TableCell>
                        <TableCell className="font-medium">${o.total.toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-700 hover:bg-green-200 border-none capitalize">
                            {o.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="text-right pr-6">
                          <Button size="sm" variant="outline" className="h-8 rounded-full">View</Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
