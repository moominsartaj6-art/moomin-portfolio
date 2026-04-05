
"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Terminal, Cpu, Bot, Binary, Database } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-40 pb-20 overflow-hidden">
      <div className="scanline" />
      {/* Dynamic Background elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full -z-10 animate-pulse" />
      <div className="absolute -bottom-20 -left-20 w-[600px] h-[600px] bg-secondary/5 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 animate-slide-up">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest">
              <Cpu size={14} /> System Online: Moomin Sartaj
            </div>
            
            <h1 className="text-6xl lg:text-8xl font-bold leading-[1.1]">
              Architecting <span className="tech-gradient">Digital</span> Excellence
            </h1>
            
            <p className="text-xl text-muted-foreground max-w-xl leading-relaxed">
              I'm <span className="text-foreground font-semibold">Moomin Sartaj</span>, an Android & Software Developer dedicated to building high-performance, scalable solutions for the modern era.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-4">
              <Button asChild size="lg" className="rounded-full px-10 gap-2 h-16 text-lg font-bold shadow-xl shadow-primary/20">
                <Link href="#portfolio">
                  Launch Projects <ArrowRight size={20} />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-10 border-primary/20 hover:bg-primary/5 h-16 text-lg font-bold">
                <Link href="#contact">Get in Touch</Link>
              </Button>
            </div>

            <div className="flex items-center gap-12 pt-10 border-t border-border/50">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-primary">
                  <Code size={20} />
                  <span className="text-3xl font-bold">Android</span>
                </div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Specialization</p>
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-secondary">
                  <Terminal size={20} />
                  <span className="text-3xl font-bold">Software</span>
                </div>
                <p className="text-xs text-muted-foreground uppercase tracking-widest font-bold">Development</p>
              </div>
            </div>
          </div>

          <div className="relative group animate-fade-in delay-500">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-[2rem] blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200" />
            <div className="relative aspect-square rounded-[2rem] overflow-hidden border border-white/10 bg-card/40 flex items-center justify-center shadow-2xl backdrop-blur-3xl">
              {/* Abstract Tech Character Representation */}
              <div className="relative flex flex-col items-center">
                 <div className="absolute -top-10 animate-bounce">
                    <Bot size={120} className="text-primary/40" />
                 </div>
                 <div className="grid grid-cols-3 gap-6 opacity-20">
                    <Binary size={40} /> <Database size={40} /> <Code size={40} />
                    <Cpu size={40} /> <Terminal size={40} /> <Binary size={40} />
                    <Database size={40} /> <Code size={40} /> <Cpu size={40} />
                 </div>
                 <div className="mt-8 text-center">
                    <div className="text-4xl font-mono text-primary font-bold tracking-tighter animate-pulse">
                       &lt;M-SARTAJ /&gt;
                    </div>
                    <div className="text-xs font-mono text-muted-foreground mt-2">
                       INITIALIZING CORE_SYSTEM...
                    </div>
                 </div>
              </div>
              
              <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-60" />
              
              <div className="absolute bottom-8 left-8 right-8 p-6 glass-card rounded-2xl">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-primary/20 flex items-center justify-center text-primary">
                    <Code size={24} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Status: Active</p>
                    <p className="text-xs text-muted-foreground">Building Next-Gen Systems</p>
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
