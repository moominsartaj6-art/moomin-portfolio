
"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { Github, Linkedin, Twitter, Instagram, Cpu, Heart, Phone, MapPin } from "lucide-react";

export function Footer() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="py-16 border-t border-white/5 bg-black/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-16 mb-16">
          <div className="col-span-1 md:col-span-2 space-y-8">
            <Link href="/" className="flex items-center gap-3 group w-fit">
              <div className="w-12 h-12 rounded-2xl bg-primary flex items-center justify-center text-primary-foreground transform group-hover:rotate-12 transition-all glow-primary">
                <Cpu size={28} />
              </div>
              <span className="text-2xl font-bold tracking-tighter uppercase tech-gradient">Moomin Sartaj</span>
            </Link>
            <p className="text-muted-foreground max-w-md text-lg leading-relaxed">
              Engineering high-performance software systems and Android architectures from the heart of Kulgam. 
              Dedicated to clean code, scalable solutions, and futuristic UI.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors cursor-default">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                   <Phone size={16} className="text-primary" />
                </div>
                <span className="font-mono">+91 8491010049</span>
              </div>
              <div className="flex items-center gap-4 text-muted-foreground hover:text-primary transition-colors cursor-default">
                <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
                   <MapPin size={16} className="text-primary" />
                </div>
                <span className="font-mono">Kulgam, Kashmir</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase text-xs tracking-[0.3em] text-primary">Navigation</h4>
            <ul className="space-y-4">
              <li><Link href="#about" className="text-muted-foreground hover:text-primary transition-colors">Core identity</Link></li>
              <li><Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">Tech stack</Link></li>
              <li><Link href="#portfolio" className="text-muted-foreground hover:text-primary transition-colors">Deployments</Link></li>
              <li><Link href="#contact" className="text-muted-foreground hover:text-primary transition-colors">Communications</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-8 uppercase text-xs tracking-[0.3em] text-primary">Internal System</h4>
            <ul className="space-y-4">
              <li><Link href="/admin" className="text-muted-foreground hover:text-primary transition-colors font-mono">/admin_portal</Link></li>
              <li className="text-muted-foreground/40 text-xs font-mono">Build v2.5.0-stable</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-sm text-muted-foreground font-mono">
            &copy; {year || "..."} MOOMIN SARTAJ. SYSTEMS_INITIATED.
          </p>
          <div className="flex items-center gap-3 text-sm text-muted-foreground">
            Built with <Heart size={16} className="text-primary animate-pulse" /> for high-impact innovation.
          </div>
        </div>
      </div>
    </footer>
  );
}
