
"use client";

import React, { useState, useEffect } from "react";
import { generateAboutMeDescription } from "@/ai/flows/generate-about-me-description";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, Cpu, Smartphone, Terminal, User, ShieldCheck, Zap } from "lucide-react";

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
      setDescription("I am Moomin Sartaj, a professional Android and Software Developer based in Kulgam. With over 5 years of experience, I specialize in building complex, high-performance mobile and desktop systems. My approach focuses on clean architecture, optimized performance, and futuristic design.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDescription();
  }, []);

  return (
    <section id="about" className="py-40 relative">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-32 items-center">
          <div className="relative group">
            <div className="absolute -inset-6 bg-gradient-to-r from-primary/20 to-secondary/20 rounded-[4rem] blur-3xl opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="relative aspect-square rounded-[4rem] overflow-hidden border border-white/10 bg-black/60 flex flex-col items-center justify-center shadow-2xl backdrop-blur-2xl p-16">
               <div className="relative">
                  <div className="absolute inset-0 bg-primary/20 blur-[80px] rounded-full" />
                  <div className="w-56 h-56 rounded-full border-4 border-primary/30 flex items-center justify-center bg-black/40 relative glow-primary">
                     <User size={100} className="text-primary" />
                  </div>
                  <div className="absolute -bottom-6 -right-6 bg-black border border-primary/40 p-6 rounded-[2rem] shadow-2xl">
                     <ShieldCheck size={48} className="text-primary" />
                  </div>
               </div>
               <div className="mt-16 space-y-6 text-center">
                  <div className="text-3xl font-black tracking-tighter tech-gradient uppercase">Identity Verified</div>
                  <div className="text-sm font-mono text-muted-foreground uppercase tracking-[0.3em] px-6 py-2 bg-white/5 rounded-full border border-white/5">
                     UID: MOOMIN_SARTAJ_HQ
                  </div>
               </div>
            </div>
          </div>

          <div className="space-y-12">
            <div className="space-y-6">
              <h2 className="text-6xl md:text-8xl font-black leading-tight tracking-tighter">
                Software <span className="tech-gradient">Philosopher</span>
              </h2>
              <div className="h-2 w-40 bg-primary rounded-full shadow-[0_0_15px_rgba(0,242,255,0.4)]" />
            </div>
            
            <div className="relative p-12 rounded-[3rem] bg-black/40 border border-white/5 shadow-2xl">
              {loading ? (
                <div className="flex flex-col items-center justify-center py-24 gap-6">
                  <Loader2 className="animate-spin text-primary" size={56} />
                  <p className="text-primary font-mono text-lg tracking-[0.3em] uppercase animate-pulse">Synchronizing Bio...</p>
                </div>
              ) : (
                <div className="animate-fade-in space-y-8">
                  <div className="flex items-center gap-3 text-sm font-black text-primary uppercase tracking-[0.3em] bg-primary/10 w-fit px-6 py-2 rounded-full border border-primary/30 glow-primary">
                    <Zap size={18} /> Neural Profile
                  </div>
                  <p className="text-3xl leading-relaxed text-muted-foreground font-medium italic">
                    "{description}"
                  </p>
                </div>
              )}
            </div>

            <div className="grid grid-cols-3 gap-10 pt-10">
              <div className="space-y-3">
                <Smartphone className="text-primary" size={32} />
                <p className="text-3xl font-black">Android</p>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-[0.2em]">Core Mastery</p>
              </div>
              <div className="space-y-3">
                <Terminal className="text-secondary" size={32} />
                <p className="text-3xl font-black">5+ Years</p>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-[0.2em]">Industry Exp</p>
              </div>
              <div className="space-y-3">
                <Cpu className="text-primary" size={32} />
                <p className="text-3xl font-black">Kulgam</p>
                <p className="text-xs text-muted-foreground uppercase font-bold tracking-[0.2em]">Central HQ</p>
              </div>
            </div>

            <Button onClick={fetchDescription} variant="outline" className="rounded-full px-12 h-16 border-primary/30 hover:bg-primary/5 text-xl font-black transition-all" disabled={loading}>
              <Sparkles size={24} className="mr-4" /> RE-GENERATE PROFILE
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
