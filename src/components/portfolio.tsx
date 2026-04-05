"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Github, Monitor, Phone, Code2 } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";

export function Portfolio() {
  const projects = [
    {
      id: "project-1",
      title: "ShopFlow Mobile",
      category: "Android App",
      tech: ["Kotlin", "Firebase", "Stripe"],
      icon: Phone
    },
    {
      id: "project-2",
      title: "DataViz Dashboard",
      category: "Web Application",
      tech: ["Next.js", "D3.js", "Supabase"],
      icon: Monitor
    },
    {
      id: "project-3",
      title: "Workforce Manager",
      category: "Enterprise Software",
      tech: ["Electron", "PostgreSQL", "Node.js"],
      icon: Code2
    },
    {
      id: "project-4",
      title: "Luxe UI Kit",
      category: "Design System",
      tech: ["Figma", "Tailwind", "React"],
      icon: Monitor
    }
  ];

  return (
    <section id="portfolio" className="py-24 bg-muted/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16">
          <div className="space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold">Featured <span className="text-secondary">Work</span></h2>
            <p className="text-muted-foreground max-w-xl">
              A selection of projects where creativity meets technical excellence.
            </p>
          </div>
          <Link href="#" className="text-primary font-semibold hover:underline flex items-center gap-2 mb-2">
            View All Projects <ExternalLink size={16} />
          </Link>
        </div>

        <div className="grid md:grid-cols-2 gap-10">
          {projects.map((project) => {
            const img = PlaceHolderImages.find(p => p.id === project.id);
            return (
              <div key={project.id} className="group relative rounded-3xl overflow-hidden border border-border/50 bg-background">
                <div className="aspect-video relative overflow-hidden bg-muted">
                  {img?.imageUrl ? (
                    <Image
                      src={img.imageUrl}
                      alt={img.description || project.title}
                      fill
                      className="object-cover transform group-hover:scale-110 transition-transform duration-700"
                      data-ai-hint={img.imageHint}
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
                      <project.icon size={48} className="opacity-20" />
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
                  
                  <div className="absolute top-4 left-4">
                    <div className="bg-background/80 backdrop-blur-md p-2 rounded-xl border border-white/10">
                      <project.icon className="text-primary" size={20} />
                    </div>
                  </div>
                </div>

                <div className="p-8 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-xs font-bold text-secondary uppercase tracking-widest mb-1">{project.category}</p>
                      <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">{project.title}</h3>
                    </div>
                    <div className="flex gap-2">
                      <Link href="#" className="p-2 hover:text-primary transition-colors"><Github size={20} /></Link>
                      <Link href="#" className="p-2 hover:text-primary transition-colors"><ExternalLink size={20} /></Link>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((t) => (
                      <Badge key={t} variant="secondary" className="bg-muted text-[10px] rounded-md px-2 py-0">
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
