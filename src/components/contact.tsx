
"use client";

import React, { useState } from "react";
import { MessageSquare, Mail, Phone, User, Loader2, CheckCircle2, Globe, MapPin } from "lucide-react";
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
    const clientVillage = formData.get("village") as string;
    const clientMessage = formData.get("message") as string;

    const newRequest = {
      id: crypto.randomUUID(),
      clientName,
      clientEmail,
      clientPhoneNumber: clientPhone,
      clientAddress: clientVillage,
      clientMessage,
      requestDate: new Date().toISOString(),
    };

    // Save to Firestore backup
    addDocumentNonBlocking(requestsRef, newRequest);
    
    // Construct WhatsApp message
    const whatsappMessage = `Hello Moomin Sartaj,
I have a project inquiry.

Name: ${clientName}
Email: ${clientEmail}
Phone: ${clientPhone}
Village: ${clientVillage}
Message: ${clientMessage}`;

    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappUrl = `https://wa.me/918491010049?text=${encodedMessage}`;

    // Redirect after a short delay
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden code-bg">
      <div className="absolute top-1/2 left-0 w-full h-full bg-primary/[0.02] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div className="space-y-12">
            <div className="space-y-6">
              <div className="h-1 w-20 bg-primary rounded-full" />
              <h2 className="text-5xl md:text-8xl font-bold leading-tight">
                Initiate <span className="tech-gradient">Connection</span>
              </h2>
              <p className="text-muted-foreground text-xl leading-relaxed max-w-lg">
                Ready to deploy your next high-impact software solution? Let's discuss your technical requirements.
              </p>
            </div>

            <div className="grid gap-8">
              <div className="flex items-center gap-6 p-8 rounded-[2rem] glass-card group hover:border-primary/30 transition-all">
                <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <MapPin size={32} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-1">Headquarters</p>
                  <p className="text-2xl font-bold">Kulgam</p>
                </div>
              </div>

              <div className="flex items-center gap-6 p-8 rounded-[2rem] glass-card group hover:border-green-500/30 transition-all">
                <div className="w-16 h-16 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500 group-hover:scale-110 transition-transform">
                  <Phone size={32} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-green-500 mb-1">Direct Line</p>
                  <p className="text-2xl font-bold">+91 8491010049</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="glass-card border-none shadow-2xl rounded-[3rem] overflow-hidden">
            <CardContent className="p-12">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-20 text-center space-y-8 animate-fade-in">
                  <div className="w-24 h-24 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center shadow-lg shadow-green-500/20">
                    <CheckCircle2 size={56} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-3xl font-bold">Redirecting to WhatsApp</h3>
                    <p className="text-muted-foreground text-lg">
                      Your inquiry has been compiled. Please click send in the WhatsApp window.
                    </p>
                  </div>
                  <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-full px-10 h-14 font-bold">
                    New Inquiry
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label htmlFor="name" className="text-xs font-bold uppercase tracking-widest text-primary ml-1">Identity</Label>
                      <div className="relative">
                        <Input id="name" name="name" placeholder="Full Name" required className="bg-white/[0.03] pl-12 h-16 rounded-2xl border-white/10 focus:border-primary/50 transition-all text-lg" />
                        <User className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-widest text-primary ml-1">Protocol (Phone)</Label>
                      <div className="relative">
                        <Input id="phone" name="phone" type="tel" placeholder="+91 8491010049" required className="bg-white/[0.03] pl-12 h-16 rounded-2xl border-white/10 focus:border-primary/50 transition-all text-lg" />
                        <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <Label htmlFor="email" className="text-xs font-bold uppercase tracking-widest text-primary ml-1">Data Channel (Email)</Label>
                      <div className="relative">
                        <Input id="email" name="email" type="email" placeholder="dev@example.com" required className="bg-white/[0.03] pl-12 h-16 rounded-2xl border-white/10 focus:border-primary/50 transition-all text-lg" />
                        <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                      </div>
                    </div>

                    <div className="space-y-3">
                      <Label htmlFor="village" className="text-xs font-bold uppercase tracking-widest text-primary ml-1">Zone (Village/Address)</Label>
                      <div className="relative">
                        <Input id="village" name="village" placeholder="Kulgam" required className="bg-white/[0.03] pl-12 h-16 rounded-2xl border-white/10 focus:border-primary/50 transition-all text-lg" />
                        <Globe className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" size={20} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label htmlFor="message" className="text-xs font-bold uppercase tracking-widest text-primary ml-1">Encryption (Message)</Label>
                    <Textarea id="message" name="message" placeholder="Describe your software project goals..." required className="bg-white/[0.03] min-h-[160px] rounded-3xl border-white/10 focus:border-primary/50 transition-all p-6 text-lg leading-relaxed" />
                  </div>

                  <Button type="submit" className="w-full rounded-2xl h-20 text-2xl font-bold gap-4 bg-primary hover:bg-primary/90 text-background transition-all shadow-2xl shadow-primary/20" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" size={32} /> : <MessageSquare size={32} />}
                    {loading ? "INITIALIZING..." : "EXECUTE REQUEST"}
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
