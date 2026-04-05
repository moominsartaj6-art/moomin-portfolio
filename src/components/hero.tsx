
"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowRight, Code, Layout, Smartphone } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/20 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 text-xs font-semibold tracking-wider uppercase">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Available for New Projects
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
            Elevating Ideas with <span className="gradient-text">Futuristic</span> Software
          </h1>
          
          <p className="text-lg text-muted-foreground max-w-lg leading-relaxed">
            I'm Moomin Sartaj, a dedicated full-stack developer specializing in building high-performance 
            Android applications, responsive websites, and robust software solutions.
          </p>
          
          <div className="flex flex-wrap gap-4 pt-4">
            <Button asChild size="lg" className="rounded-full px-8 gap-2 bg-primary hover:bg-primary/90">
              <Link href="#portfolio">
                View Projects <ArrowRight size={18} />
              </Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="rounded-full px-8 border-primary/20 hover:bg-primary/5">
              <Link href="#contact">Contact Me</Link>
            </Button>
          </div>
          
          <div className="flex items-center gap-8 pt-8 border-t border-border w-fit">
            <div className="flex flex-col">
              <span className="text-2xl font-bold">50+</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Completed Projects</span>
            </div>
            <div className="flex flex-col">
              <span className="text-2xl font-bold">12+</span>
              <span className="text-xs text-muted-foreground uppercase tracking-wider">Clients Worldwide</span>
            </div>
          </div>
        </div>

        <div className="hidden md:block relative animate-fade-in delay-300">
          <div className="relative z-10 p-8 glass-card rounded-3xl overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <pre className="text-sm font-code text-secondary">
              <code>{`
class Developer {
  constructor() {
    this.name = "Moomin Sartaj";
    this.role = "Full Stack Engineer";
    this.tech = ["Next.js", "Firebase", "Android"];
  }

  createMasterpiece() {
    return this.tech.reduce((app, tool) => {
      return this.innovate(app, tool);
    }, new Vision());
  }
}

// Initializing the future...
const me = new Developer();
              `}</code>
            </pre>
          </div>
          
          {/* Floating Icon Cards */}
          <div className="absolute -top-6 -right-6 p-4 glass-card rounded-2xl shadow-xl animate-bounce duration-[3000ms]">
            <Smartphone className="text-primary" size={32} />
          </div>
          <div className="absolute -bottom-6 -left-6 p-4 glass-card rounded-2xl shadow-xl animate-bounce duration-[4000ms]">
            <Layout className="text-secondary" size={32} />
          </div>
          <div className="absolute top-1/2 -right-12 p-4 glass-card rounded-2xl shadow-xl animate-pulse">
            <Code className="text-primary" size={24} />
          </div>
        </div>
      </div>
    </section>
  );
}
