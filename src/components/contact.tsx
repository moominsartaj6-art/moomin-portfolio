
"use client";

import React, { useState } from "react";
import { MessageSquare, Home, Phone, User, Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { useFirestore, useMemoFirebase, addDocumentNonBlocking } from "@/firebase";
import { collection } from "firebase/firestore";

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const { firestore } = useFirestore();

  const requestsRef = useMemoFirebase(() => {
    if (!firestore) return null;
    return collection(firestore, "project_requests");
  }, [firestore]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!requestsRef) return;

    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    const clientName = formData.get("name") as string;
    const clientPhone = formData.get("phone") as string;
    const village = formData.get("village") as string;

    const newRequest = {
      id: crypto.randomUUID(),
      clientName,
      clientPhoneNumber: clientPhone,
      clientAddress: village,
      requestDate: new Date().toISOString(),
    };

    // Save to Firestore as a backup
    addDocumentNonBlocking(requestsRef, newRequest);
    
    // Construct WhatsApp message exactly as requested
    const whatsappMessage = `Hello Moomin Sartaj,
I have a project inquiry.

Name: ${clientName}
Phone: ${clientPhone}
Village: ${village}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/918491010049?text=${encodedMessage}`;

    // Redirect after a short delay to show status
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">
                Let's Build Something <span className="gradient-text">Exceptional</span>
              </h2>
              <p className="text-muted-foreground text-lg">
                I'm ready to bring your ideas to life. Fill out this quick form and let's chat on WhatsApp.
              </p>
            </div>

            <div className="grid gap-6">
              <div className="flex items-center gap-4 p-4 rounded-2xl bg-muted/30 border border-border/50">
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
                  <Home size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Location</p>
                  <p className="font-semibold">Kulgam</p>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-2xl bg-green-500/10 border border-green-500/20">
                <div className="w-12 h-12 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">WhatsApp</p>
                  <p className="font-semibold">+91 8491010049</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="glass-card border-none shadow-2xl rounded-3xl overflow-hidden">
            <CardContent className="p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-12 text-center space-y-4 animate-fade-in">
                  <div className="w-20 h-20 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mb-4">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-2xl font-bold">Redirecting...</h3>
                  <p className="text-muted-foreground">
                    Please click "Send" on the WhatsApp window that just opened.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-full">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <div className="relative">
                      <Input id="name" name="name" placeholder="John Doe" required className="bg-background/50 pl-10 h-12 rounded-xl" />
                      <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <div className="relative">
                      <Input id="phone" name="phone" type="tel" placeholder="+91 8491010049" required className="bg-background/50 pl-10 h-12 rounded-xl" />
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="village">Village / Address</Label>
                    <div className="relative">
                      <Input id="village" name="village" placeholder="Kulgam" required className="bg-background/50 pl-10 h-12 rounded-xl" />
                      <Home className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    </div>
                  </div>

                  <Button type="submit" className="w-full rounded-xl h-14 text-lg font-bold gap-2 bg-green-600 hover:bg-green-700 text-white transition-all shadow-lg shadow-green-600/20" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" size={20} /> : <MessageSquare size={20} />}
                    {loading ? "Preparing WhatsApp..." : "Send via WhatsApp"}
                  </Button>
                </form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
