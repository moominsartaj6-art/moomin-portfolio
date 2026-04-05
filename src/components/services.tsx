
"use client";

import React from "react";
import { Smartphone, Globe, Layers, Palette, Terminal, Zap } from "lucide-react";

export function Services() {
  const services = [
    {
      title: "Android Development",
      description: "Custom, high-performance Android applications built with modern frameworks and intuitive UX.",
      icon: Smartphone,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      title: "Website Development",
      description: "Full-stack web solutions including e-commerce, portfolios, and enterprise dashboards.",
      icon: Globe,
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
    {
      title: "Software Solutions",
      description: "Tailored desktop and cross-platform software designed to optimize complex business workflows.",
      icon: Terminal,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      title: "UI/UX Design",
      description: "Visual identity and user experience architecture focused on modern aesthetics and accessibility.",
      icon: Palette,
      color: "text-secondary",
      bg: "bg-secondary/10"
    },
    {
      title: "Scalable Architecture",
      description: "Cloud-first system design ensuring your application can grow without performance bottlenecks.",
      icon: Layers,
      color: "text-primary",
      bg: "bg-primary/10"
    },
    {
      title: "Speed Optimization",
      description: "Critical performance tuning and SEO strategies to ensure lightning-fast user interactions.",
      icon: Zap,
      color: "text-secondary",
      bg: "bg-secondary/10"
    }
  ];

  return (
    <section id="services" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center space-y-4 mb-16">
          <h2 className="text-3xl md:text-5xl font-bold">Solutions I <span className="text-primary">Provide</span></h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Leveraging the latest technologies to deliver robust and scalable digital experiences.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <div 
              key={idx}
              className="group p-8 glass-card rounded-3xl transition-all duration-300 hover:translate-y-[-8px] hover:shadow-2xl hover:shadow-primary/10 border-white/5"
            >
              <div className={`w-14 h-14 rounded-2xl ${service.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500`}>
                <service.icon className={service.color} size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 group-hover:text-primary transition-colors">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
              
              <div className="mt-6 pt-6 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="text-xs font-bold uppercase tracking-widest text-primary flex items-center gap-2">
                  Learn More <span className="h-[1px] w-8 bg-primary"></span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
