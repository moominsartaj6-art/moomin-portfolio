
"use client";

import React, { useState } from "react";
import { MessageSquare, Mail, Phone, User, Loader2, CheckCircle2, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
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
    const clientEmail = formData.get("email") as string;
    const clientPhone = formData.get("phone") as string;
    const clientMessage = formData.get("message") as string;

    const newRequest = {
      id: crypto.randomUUID(),
      clientName,
      clientEmail,
      clientPhoneNumber: clientPhone,
      clientMessage,
      requestDate: new Date().toISOString(),
    };

    // Save to Firestore
    addDocumentNonBlocking(requestsRef, newRequest);
    
    // Construct WhatsApp message
    const whatsappMessage = `Hello Moomin Sartaj,
I have a project inquiry.

Name: ${clientName}
Email: ${clientEmail}
Phone: ${clientPhone}
Message: ${clientMessage}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/918491010049?text=${encodedMessage}`;

    // Redirect
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-primary/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-10">
            <div className="space-y-6">
              <h2 className="text-5xl md:text-7xl font-bold leading-tight">
                Let's Build <span className="tech-gradient">Together</span>
              </h2>
              <p className="text-muted-foreground text-xl leading-relaxed">
                Whether it's an Android app, a web platform, or custom software, I'm here to bring your vision to life.
              </p>
            </div>

            <div className="grid gap-6">
              <div className="flex items-center gap-6 p-6 rounded-3xl bg-muted/20 border border-white/5 group hover:border-primary/30 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <Globe size={28} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-primary mb-1">Base of Operations</p>
                  <p className="text-xl font-bold">Kulgam</p>
                </div>
              </div>

              <div className="flex items-center gap-6 p-6 rounded-3xl bg-green-500/5 border border-white/5 group hover:border-green-500/30 transition-all">
                <div className="w-14 h-14 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                  <Phone size={28} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-widest text-green-500 mb-1">WhatsApp Direct</p>
                  <p className="text-xl font-bold">+91 8491010049</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="glass-card border-none shadow-2xl rounded-[2.5rem] overflow-hidden">
            <CardContent className="p-10">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center space-y-6 animate-fade-in">
                  <div className="w-24 h-24 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mb-4">
                    <CheckCircle2 size={56} />
                  </div>
                  <h3 className="text-3xl font-bold">Redirecting...</h3>
                  <p className="text-muted-foreground text-lg">
                    Check your WhatsApp window to send the pre-filled inquiry.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-full px-8 h-12">
                    Send Another Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest ml-1">Full Name</Label>
                      <div className="relative">
                        <Input id="name" name="name" placeholder="John Doe" required className="bg-background/40 pl-10 h-14 rounded-2xl border-white/10 focus:border-primary/50 transition-all" />
                        <User className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest ml-1">Phone Number</Label>
                      <div className="relative">
                        <Input id="phone" name="phone" type="tel" placeholder="+91 8491010049" required className="bg-background/40 pl-10 h-14 rounded-2xl border-white/10 focus:border-primary/50 transition-all" />
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest ml-1">Email Address</Label>
                    <div className="relative">
                      <Input id="email" name="email" type="email" placeholder="john@example.com" required className="bg-background/40 pl-10 h-14 rounded-2xl border-white/10 focus:border-primary/50 transition-all" />
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={18} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-xs font-bold uppercase tracking-widest ml-1">Project Details</Label>
                    <Textarea id="message" name="message" placeholder="Describe your project idea..." required className="bg-background/40 min-h-[150px] rounded-2xl border-white/10 focus:border-primary/50 transition-all p-4" />
                  </div>

                  <Button type="submit" className="w-full rounded-2xl h-16 text-xl font-bold gap-3 bg-primary hover:bg-primary/90 text-background transition-all shadow-xl shadow-primary/20" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" size={24} /> : <MessageSquare size={24} />}
                    {loading ? "Initializing WhatsApp..." : "Initiate Conversation"}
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
