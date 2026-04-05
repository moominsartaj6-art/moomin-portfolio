
"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Terminal, Cpu, Bot, Binary, Database, Monitor } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-48 pb-24 overflow-hidden code-bg">
      <div className="scanline" />
      
      {/* Dynamic Background elements */}
      <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-primary/5 blur-[200px] rounded-full -z-10 animate-pulse" />
      <div className="absolute -bottom-40 -left-40 w-[800px] h-[800px] bg-secondary/5 blur-[180px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div className="space-y-10 animate-slide-up">
            <div className="inline-flex items-center gap-3 px-6 py-2 rounded-full bg-primary/10 border border-primary/30 text-primary text-sm font-bold uppercase tracking-[0.3em] glow-primary">
              <Cpu size={18} /> System Online: MOOMIN_SARTAJ
            </div>
            
            <h1 className="text-7xl lg:text-9xl font-black leading-[0.9] tracking-tighter">
              CODING <br /><span className="tech-gradient">THE FUTURE</span>
            </h1>
            
            <p className="text-2xl text-muted-foreground max-w-xl leading-relaxed font-medium">
              Android & Software Architect based in <span className="text-foreground">Kulgam</span>. Building resilient, high-performance digital ecosystems.
            </p>
            
            <div className="flex flex-wrap gap-6 pt-6">
              <Button asChild size="lg" className="rounded-2xl px-12 gap-3 h-20 text-xl font-black shadow-2xl shadow-primary/30 hover:scale-105 transition-all">
                <Link href="#portfolio">
                  VIEW PROJECTS <ArrowRight size={24} />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-2xl px-12 border-primary/20 hover:bg-primary/5 h-20 text-xl font-black transition-all">
                <Link href="#contact">GET IN TOUCH</Link>
              </Button>
            </div>

            <div className="flex items-center gap-16 pt-12 border-t border-white/5">
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-primary">
                  <SmartphoneIcon size={28} />
                  <span className="text-4xl font-black tracking-tighter">OS</span>
                </div>
                <p className="text-xs text-muted-foreground uppercase tracking-[0.3em] font-bold">Android Specialist</p>
              </div>
              <div className="space-y-2">
                <div className="flex items-center gap-3 text-secondary">
                  <Terminal size={28} />
                  <span className="text-4xl font-black tracking-tighter">SRC</span>
                </div>
                <p className="text-xs text-muted-foreground uppercase tracking-[0.3em] font-bold">Software Dev</p>
              </div>
            </div>
          </div>

          <div className="relative group animate-fade-in delay-500">
            <div className="absolute -inset-2 bg-gradient-to-r from-primary to-secondary rounded-[3rem] blur-2xl opacity-20 group-hover:opacity-40 transition duration-1000" />
            <div className="relative aspect-square rounded-[3rem] overflow-hidden border border-white/10 bg-black/40 flex items-center justify-center shadow-2xl backdrop-blur-3xl">
              
              {/* Abstract Tech Character Representation */}
              <div className="relative flex flex-col items-center">
                 <div className="absolute -top-16 animate-bounce duration-[3000ms]">
                    <Bot size={160} className="text-primary/40 filter drop-shadow-[0_0_20px_rgba(0,242,255,0.4)]" />
                 </div>
                 <div className="grid grid-cols-3 gap-10 opacity-10">
                    <Binary size={60} /> <Database size={60} /> <Code size={60} />
                    <Cpu size={60} /> <Monitor size={60} /> <Binary size={60} />
                    <Database size={60} /> <Code size={60} /> <Cpu size={60} />
                 </div>
                 <div className="mt-12 text-center z-10">
                    <div className="text-5xl font-mono text-primary font-black tracking-tighter glow-text animate-pulse">
                       &lt;M-SARTAJ /&gt;
                    </div>
                    <div className="text-xs font-mono text-muted-foreground mt-4 uppercase tracking-[0.5em] bg-white/5 px-4 py-1 rounded-full">
                       STABLE_RELEASE_V2.0
                    </div>
                 </div>
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80" />
              
              <div className="absolute bottom-10 left-10 right-10 p-8 glass-card rounded-[2rem] border-primary/20">
                <div className="flex items-center gap-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary/20 flex items-center justify-center text-primary shadow-[0_0_15px_rgba(0,242,255,0.3)]">
                    <Code size={32} />
                  </div>
                  <div>
                    <p className="text-lg font-black tracking-tight">STATUS: ONLINE</p>
                    <p className="text-sm text-muted-foreground font-mono">DEPLOYING_NEXT_GEN_SYSTEMS...</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SmartphoneIcon({ size }: { size: number }) {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round"
    >
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
      <line x1="12" y1="18" x2="12" y2="18" />
    </svg>
  );
}
