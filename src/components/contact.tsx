
"use client";

import React, { useState } from "react";
import { MapPin, Phone, Send, CheckCircle2, Loader2, MessageSquare } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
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
      clientAddress: "Not specified",
      serviceRequested: "WhatsApp Inquiry",
      projectRequirements: clientMessage,
      permissionToProceed: true,
      requestDate: new Date().toISOString(),
    };

    // Save to Firestore as a backup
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

    // Show redirection status
    setTimeout(() => {
      window.open(whatsappUrl, '_blank');
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section id="contact" className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16">
          <div className="space-y-8">
            <div className="space-y-4">
              <h2 className="text-4xl font-bold leading-tight">Let's Build Something <span className="gradient-text">Exceptional</span> Together</h2>
              <p className="text-muted-foreground text-lg">
                Have a project in mind or just want to say hi? I'm always open to discussing 
                new opportunities and visionary ideas.
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Located in</p>
                  <p className="font-semibold">Kulgam</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-green-500/10 flex items-center justify-center text-green-500 group-hover:bg-green-500 group-hover:text-white transition-all">
                  <MessageSquare size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">WhatsApp Me</p>
                  <p className="font-semibold">+91 8491010049</p>
                </div>
              </div>
            </div>
            
            <div className="p-6 glass-card rounded-2xl border-white/5 bg-primary/5">
              <p className="text-sm font-medium italic">
                "Technical challenges are just puzzles waiting to be solved. I'm ready for yours." — Moomin Sartaj
              </p>
            </div>
          </div>

          <Card className="glass-card border-none shadow-2xl rounded-3xl overflow-hidden">
            <CardContent className="p-8">
              {submitted ? (
                <div className="flex flex-col items-center justify-center py-16 text-center space-y-4 animate-fade-in">
                  <div className="w-20 h-20 rounded-full bg-green-500/20 text-green-500 flex items-center justify-center mb-4">
                    <CheckCircle2 size={48} />
                  </div>
                  <h3 className="text-2xl font-bold">Redirecting to WhatsApp...</h3>
                  <p className="text-muted-foreground max-w-xs">
                    Please send the pre-filled message in the new tab that just opened.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-full mt-6">
                    Back to Form
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input id="name" name="name" placeholder="Enter your name" required className="bg-background/50" />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" name="email" type="email" placeholder="email@example.com" required className="bg-background/50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" name="phone" type="tel" placeholder="+91..." required className="bg-background/50" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Message</Label>
                    <Textarea 
                      id="message" 
                      name="message"
                      placeholder="Tell me about your project, vision, and goals..." 
                      className="min-h-[120px] bg-background/50"
                      required
                    />
                  </div>

                  <Button type="submit" className="w-full rounded-full h-12 text-lg font-semibold gap-2 bg-green-600 hover:bg-green-700 text-white" disabled={loading}>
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
