
"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Image as ImageIcon } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImg = PlaceHolderImages.find(img => img.id === 'hero-landscape');

  return (
    <section className="relative pt-32 pb-16 overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/10 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/10 blur-[120px] rounded-full -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col gap-10 animate-slide-up">
          <div className="space-y-6 max-w-4xl">
            <h1 className="text-5xl lg:text-7xl font-bold leading-tight">
              Creating Excellence with <span className="gradient-text">Futuristic</span> Software
            </h1>
            
            <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
              I'm Moomin Sartaj, a dedicated full-stack developer specializing in building high-performance 
              Android applications, responsive websites, and robust software solutions.
            </p>
            
            <div className="flex flex-wrap gap-4 pt-2">
              <Button asChild size="lg" className="rounded-full px-8 gap-2 bg-primary hover:bg-primary/90">
                <Link href="#portfolio">
                  View Projects <ArrowRight size={18} />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="rounded-full px-8 border-primary/20 hover:bg-primary/5">
                <Link href="#contact">Contact Me</Link>
              </Button>
            </div>
            
            <div className="flex items-center gap-12 pt-8">
              <div className="flex flex-col">
                <span className="text-3xl font-bold">50+</span>
                <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Completed Projects</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold">12+</span>
                <span className="text-xs text-muted-foreground uppercase tracking-widest font-semibold">Clients Worldwide</span>
              </div>
            </div>
          </div>

          <div className="relative w-full aspect-[21/9] rounded-3xl overflow-hidden border border-white/10 shadow-2xl animate-fade-in delay-300 bg-muted">
            {heroImg?.imageUrl ? (
              <Image
                src={heroImg.imageUrl}
                alt={heroImg.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={heroImg.imageHint}
              />
            ) : (
              <div className="absolute inset-0 bg-muted flex items-center justify-center">
                <ImageIcon size={48} className="text-muted-foreground opacity-20" />
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}
