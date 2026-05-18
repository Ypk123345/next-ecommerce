
"use client";

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useApp } from '@/components/providers/AppProvider';
import { toast } from '@/hooks/use-toast';

export default function LoginPage() {
  const [email, setEmail] = useState('john@example.com');
  const { login } = useApp();
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(email);
    toast({
      title: "Welcome back!",
      description: "You have successfully signed in.",
    });
    router.push('/');
  };

  return (
    <div className="flex-1 flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-20 bg-muted/30">
        <div className="w-full max-w-md p-8 bg-card border rounded-3xl shadow-sm">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-headline font-bold mb-2">Sign In</h1>
            <p className="text-muted-foreground">Access your account and order history.</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="email">Email Address</Label>
              <Input 
                id="email" 
                type="email" 
                placeholder="john@example.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required 
              />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between items-center">
                <Label htmlFor="password">Password</Label>
                <a href="#" className="text-xs text-primary hover:underline">Forgot?</a>
              </div>
              <Input id="password" type="password" placeholder="••••••••" required />
            </div>
            <Button type="submit" className="w-full h-12 bg-primary text-lg font-bold rounded-xl">
              Log In
            </Button>
          </form>
          <div className="mt-8 pt-6 border-t text-center">
            <p className="text-sm text-muted-foreground">
              Don't have an account? <Link href="#" className="text-primary font-bold hover:underline">Sign up for free</Link>
            </p>
          </div>
          <div className="mt-4 p-4 bg-muted/50 rounded-xl text-xs space-y-1">
            <p className="font-bold text-muted-foreground uppercase tracking-wider">Demo Access:</p>
            <p>Customer: <code className="bg-background px-1 rounded">john@example.com</code></p>
            <p>Admin: <code className="bg-background px-1 rounded">admin@shopease.com</code></p>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
