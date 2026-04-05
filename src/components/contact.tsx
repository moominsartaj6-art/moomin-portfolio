
"use client";

import React, { useState } from "react";
import { MessageSquare, Mail, Phone, User, Loader2, CheckCircle2, Globe, MapPin, Send } from "lucide-react";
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
    
    // Construct WhatsApp message with the exact requested format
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
    }, 1200);
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden code-bg">
      <div className="absolute top-1/2 left-0 w-full h-full bg-primary/[0.01] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-start">
          <div className="space-y-12 animate-slide-up">
            <div className="space-y-8">
              <div className="h-1 w-24 bg-primary rounded-full shadow-[0_0_15px_rgba(0,242,255,0.5)]" />
              <h2 className="text-6xl md:text-8xl font-bold leading-tight tracking-tighter">
                Open <span className="tech-gradient">Channel</span>
              </h2>
              <p className="text-muted-foreground text-2xl leading-relaxed max-w-lg font-medium">
                Ready to deploy your next high-impact software solution? Let's establish a direct data link.
              </p>
            </div>

            <div className="grid gap-8">
              <div className="flex items-center gap-8 p-10 rounded-[2.5rem] glass-card group hover:border-primary/40 transition-all duration-500">
                <div className="w-20 h-20 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 group-hover:bg-primary/20 transition-all">
                  <MapPin size={40} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-2">Base Station</p>
                  <p className="text-3xl font-bold">Kulgam, Kashmir</p>
                </div>
              </div>

              <div className="flex items-center gap-8 p-10 rounded-[2.5rem] glass-card group hover:border-green-500/40 transition-all duration-500">
                <div className="w-20 h-20 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500 group-hover:scale-110 group-hover:bg-green-500/20 transition-all">
                  <Phone size={40} />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.3em] text-green-500 mb-2">Voice Protocol</p>
                  <p className="text-3xl font-bold">+91 8491010049</p>
                </div>
              </div>
            </div>
          </div>

          <Card className="glass-card border-none shadow-2xl rounded-[3.5rem] overflow-hidden animate-fade-in">
            <CardContent className="p-16">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-24 text-center space-y-10 animate-fade-in">
                  <div className="w-28 h-28 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center shadow-2xl shadow-green-500/30">
                    <CheckCircle2 size={64} />
                  </div>
                  <div className="space-y-4">
                    <h3 className="text-4xl font-bold">Protocol Initiated</h3>
                    <p className="text-muted-foreground text-xl max-w-sm">
                      Redirecting to WhatsApp for final encryption and delivery.
                    </p>
                  </div>
                  <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-full px-12 h-16 font-bold text-lg border-primary/20 hover:bg-primary/5">
                    New Transmission
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-10">
                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <Label htmlFor="name" className="text-xs font-bold uppercase tracking-[0.2em] text-primary ml-1">Client Identity</Label>
                      <div className="relative">
                        <Input id="name" name="name" placeholder="Full Name" required className="bg-white/[0.03] pl-14 h-16 rounded-2xl border-white/5 focus:border-primary/50 transition-all text-lg font-medium" />
                        <User className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={24} />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <Label htmlFor="phone" className="text-xs font-bold uppercase tracking-[0.2em] text-primary ml-1">Phone Protocol</Label>
                      <div className="relative">
                        <Input id="phone" name="phone" type="tel" placeholder="+91 84910..." required className="bg-white/[0.03] pl-14 h-16 rounded-2xl border-white/5 focus:border-primary/50 transition-all text-lg font-medium" />
                        <Phone className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={24} />
                      </div>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-10">
                    <div className="space-y-4">
                      <Label htmlFor="email" className="text-xs font-bold uppercase tracking-[0.2em] text-primary ml-1">Data Node (Email)</Label>
                      <div className="relative">
                        <Input id="email" name="email" type="email" placeholder="dev@example.com" required className="bg-white/[0.03] pl-14 h-16 rounded-2xl border-white/5 focus:border-primary/50 transition-all text-lg font-medium" />
                        <Mail className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={24} />
                      </div>
                    </div>

                    <div className="space-y-4">
                      <Label htmlFor="village" className="text-xs font-bold uppercase tracking-[0.2em] text-primary ml-1">Zone (Village)</Label>
                      <div className="relative">
                        <Input id="village" name="village" placeholder="Kulgam" required className="bg-white/[0.03] pl-14 h-16 rounded-2xl border-white/5 focus:border-primary/50 transition-all text-lg font-medium" />
                        <Globe className="absolute left-5 top-1/2 -translate-y-1/2 text-muted-foreground" size={24} />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4">
                    <Label htmlFor="message" className="text-xs font-bold uppercase tracking-[0.2em] text-primary ml-1">Project Payload</Label>
                    <Textarea id="message" name="message" placeholder="Describe your software goals..." required className="bg-white/[0.03] min-h-[180px] rounded-[2.5rem] border-white/5 focus:border-primary/50 transition-all p-8 text-lg leading-relaxed font-medium" />
                  </div>

                  <Button type="submit" className="w-full rounded-2xl h-24 text-2xl font-black gap-5 bg-primary hover:bg-primary/90 text-background transition-all shadow-2xl shadow-primary/30 group" disabled={loading}>
                    {loading ? (
                      <Loader2 className="animate-spin" size={40} />
                    ) : (
                      <>
                        <Send size={40} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                        EXECUTE LINK
                      </>
                    )}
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
