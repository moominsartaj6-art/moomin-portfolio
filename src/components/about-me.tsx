
"use client";

import React, { useState, useEffect } from "react";
import { generateAboutMeDescription } from "@/ai/flows/generate-about-me-description";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, Cpu, Smartphone, Terminal, User, ShieldCheck } from "lucide-react";

export function AboutMe() {
  const [description, setDescription] = useState<string>("");
  const [loading, setLoading] = useState(true);

  const fetchDescription = async () => {
    setLoading(true);
    try {
      const result = await generateAboutMeDescription({
        name: "Moomin Sartaj",
        role: "Android & Software Developer",
        specialties: ["Android OS Architecture", "Full-stack Software Systems", "Advanced UI Components"],
        technologies: ["NextJS", "Firebase", "Genkit", "Kotlin", "React Native"],
        yearsOfExperience: 5,
        goals: "To engineer resilient and high-performance software systems that solve complex real-world problems."
      });
      setDescription(result.aboutMeParagraph);
    } catch (error) {
      setDescription("I am Moomin Sartaj, a professional Android and Software Developer based in Kulgam. With over 5 years of dedicated experience in the tech industry, I specialize in building complex, high-performance mobile and desktop environments. My approach focuses on clean architecture, optimized performance, and futuristic design.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDescription();
  }, []);

  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary/30 to-secondary/30 rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 bg-card/60 flex flex-col items-center justify-center shadow-2xl backdrop-blur-xl p-12">
               {/* Stylized Avatar Character */}
               <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 blur-3xl rounded-full" />
                  <div className="w-48 h-48 rounded-full border-4 border-primary/30 flex items-center justify-center bg-background/50 relative">
                     <User size={80} className="text-primary" />
                  </div>
                  <div className="absolute -bottom-4 -right-4 bg-background border border-primary/20 p-4 rounded-2xl shadow-xl">
                     <ShieldCheck size={32} className="text-primary" />
                  </div>
               </div>
               <div className="mt-12 space-y-4 text-center">
                  <div className="text-2xl font-bold tracking-tighter tech-gradient uppercase">Identity Verified</div>
                  <div className="text-xs font-mono text-muted-foreground uppercase tracking-widest px-4 py-1 bg-white/5 rounded-full border border-white/5">
                     UID: MOOMIN_SARTAJ_8491010049
                  </div>
               </div>
            </div>
          </div>

          <div className="space-y-10">
            <div className="space-y-4">
              <h2 className="text-5xl md:text-7xl font-bold leading-tight">
                Software <span className="tech-gradient">Philosopher</span>
              </h2>
              <div className="h-1 w-32 bg-primary rounded-full" />
            </div>
            
            <div className="relative p-10 rounded-[2.5rem] bg-card/50 border border-white/5 shadow-2xl">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-20 gap-4">
                  <Loader2 className="animate-spin text-primary" size={40} />
                  <p className="text-primary font-mono text-sm tracking-widest uppercase">Initializing AI Module...</p>
                </div>
              ) : (
                <div className="animate-fade-in space-y-6">
                  <div className="flex items-center gap-3 text-xs font-bold text-primary uppercase tracking-widest bg-primary/10 w-fit px-4 py-1 rounded-full border border-primary/20">
                    <Sparkles size={14} /> AI Optimized Identity
                  </div>
                  <p className="text-2xl leading-relaxed text-muted-foreground font-medium italic">
                    "{description}"
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-8 pt-10">
              <div className="space-y-2">
                <Smartphone className="text-primary" size={24} />
                <p className="text-2xl font-bold">Android</p>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Core Mastery</p>
              </div>
              <div className="space-y-2">
                <Terminal className="text-secondary" size={24} />
                <p className="text-2xl font-bold">5+ Years</p>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Industry Exp</p>
              </div>
              <div className="space-y-2">
                <Cpu className="text-primary" size={24} />
                <p className="text-2xl font-bold">Kulgam</p>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-widest">Current HQ</p>
              </div>
            </div>

            <Button onClick={fetchDescription} variant="outline" className="rounded-full px-10 h-14 border-primary/20 hover:bg-primary/5 text-lg font-bold" disabled={loading}>
              <Sparkles size={20} className="mr-3" /> Regenerate Bio
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
