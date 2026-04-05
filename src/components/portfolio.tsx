
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github, Smartphone, Monitor, Database, ShieldCheck } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

export function Portfolio() {
  const projects = [
    {
      id: "project-android",
      title: "Zenith Android Suite",
      category: "Mobile OS Development",
      tech: ["Kotlin", "C++", "Jetpack Compose"],
      icon: Smartphone,
      accent: "text-primary"
    },
    {
      id: "project-web",
      title: "CyberFlow Dashboard",
      category: "Enterprise Web App",
      tech: ["Next.js", "Genkit", "PostgreSQL"],
      icon: Monitor,
      accent: "text-secondary"
    },
    {
      id: "project-software",
      title: "CoreShield Backend",
      category: "Security Infrastructure",
      tech: ["Go", "Docker", "Kubernetes"],
      icon: Database,
      accent: "text-primary"
    },
    {
      id: "project-ui",
      title: "Nexus UI Engine",
      category: "Design System Utility",
      tech: ["TypeScript", "Tailwind", "Canvas"],
      icon: ShieldCheck,
      accent: "text-secondary"
    }
  ];

  return (
    <section id="portfolio" className="py-32 relative">
      <div className="absolute top-0 left-0 w-full h-full bg-grid-white/[0.02] -z-10" />
      
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
          <div className="space-y-6">
            <div className="h-1 w-20 bg-primary rounded-full" />
            <h2 className="text-5xl md:text-7xl font-bold leading-tight">Expertise in <span className="tech-gradient">Action</span></h2>
            <p className="text-muted-foreground text-xl max-w-2xl leading-relaxed">
              Exploring the boundaries of software engineering through high-impact technical deployments.
            </p>
          </div>
          <Link href="#" className="group text-primary font-bold text-lg flex items-center gap-3 hover:translate-x-2 transition-transform">
            Repository Archives <ExternalLink size={24} className="group-hover:rotate-45 transition-transform" />
          </Link>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {projects.map((project) => {
            const img = PlaceHolderImages.find(p => p.id === project.id);
            return (
              <div key={project.id} className="group relative rounded-[2.5rem] overflow-hidden border border-white/5 bg-card hover:border-primary/30 transition-all duration-500">
                <div className="aspect-[16/10] relative overflow-hidden bg-muted">
                  {img?.imageUrl ? (
                    <Image
                      src={img.imageUrl}
                      alt={img.description || project.title}
                      fill
                      className="object-cover transform group-hover:scale-110 transition-transform duration-1000 grayscale-[0.5] group-hover:grayscale-0"
                      data-ai-hint={img.imageHint}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <project.icon size={64} className="opacity-10 text-primary" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/10 to-transparent opacity-80" />
                  
                  <div className="absolute top-6 left-6">
                    <div className="bg-background/80 backdrop-blur-xl p-4 rounded-2xl border border-white/10 shadow-lg">
                      <project.icon className={project.accent} size={28} />
                    </div>
                  </div>
                </div>

                <div className="p-10 space-y-6">
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <p className="text-xs font-bold text-primary uppercase tracking-widest">{project.category}</p>
                      <h3 className="text-3xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                    </div>
                    <div className="flex gap-3">
                      <Link href="#" className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-primary hover:text-background transition-all"><Github size={22} /></Link>
                      <Link href="#" className="w-12 h-12 rounded-full glass-card flex items-center justify-center hover:bg-primary hover:text-background transition-all"><ExternalLink size={22} /></Link>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="bg-white/5 text-primary-foreground border-white/10 px-4 py-1 text-xs font-medium rounded-lg">
                        {t}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
