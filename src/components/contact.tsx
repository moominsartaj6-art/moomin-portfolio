
"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";

export function Contact() {
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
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
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Email me at</p>
                  <p className="font-semibold">moomin.sartaj@example.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-secondary-foreground transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Call/WhatsApp</p>
                  <p className="font-semibold">+1 (555) 000-0000</p>
                </div>
              </div>

              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Located in</p>
                  <p className="font-semibold">Silicon Valley, CA (Available Globally)</p>
                </div>
              </div>
            </div>
            
            <div className="p-6 glass-card rounded-2xl border-white/5 bg-primary/5">
              <p className="text-sm font-medium italic">
                "Technical challenges are just puzzles waiting to be solved. I'm ready for yours."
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
                  <h3 className="text-2xl font-bold">Message Sent!</h3>
                  <p className="text-muted-foreground max-w-xs">
                    Thank you for reaching out. I'll review your project details and get back to you within 24 hours.
                  </p>
                  <Button onClick={() => setSubmitted(false)} variant="outline" className="rounded-full mt-6">
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="name">Full Name</Label>
                      <Input id="name" placeholder="John Doe" required className="bg-background/50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="email">Email Address</Label>
                      <Input id="email" type="email" placeholder="john@example.com" required className="bg-background/50" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="phone">Phone Number</Label>
                      <Input id="phone" type="tel" placeholder="+1..." required className="bg-background/50" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="address">Address / Location</Label>
                      <Input id="address" placeholder="City, Country" required className="bg-background/50" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="service">Project Type</Label>
                    <select id="service" className="flex h-10 w-full rounded-md border border-input bg-background/50 px-3 py-2 text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring">
                      <option>Mobile App Development</option>
                      <option>Website Development</option>
                      <option>Software Solution</option>
                      <option>UI/UX Design Package</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message">Project Requirements</Label>
                    <Textarea 
                      id="message" 
                      placeholder="Tell me about your vision, timeline, and goals..." 
                      className="min-h-[120px] bg-background/50"
                      required
                    />
                  </div>

                  <div className="flex items-start space-x-3 pt-2">
                    <Checkbox id="permission" required className="mt-1" />
                    <Label htmlFor="permission" className="text-xs text-muted-foreground leading-tight">
                      I authorize Moomin Sartaj to process my data to proceed with this inquiry and contact me regarding my project requirements.
                    </Label>
                  </div>

                  <Button type="submit" className="w-full rounded-full h-12 text-lg font-semibold gap-2" disabled={loading}>
                    {loading ? <Loader2 className="animate-spin" size={20} /> : <Send size={20} />}
                    {loading ? "Transmitting..." : "Send Project Request"}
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
