
"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { generateAboutMeDescription } from "@/ai/flows/generate-about-me-description";
import { Button } from "@/components/ui/button";
import { Sparkles, Loader2, Layout } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function AboutMe() {
  const [description, setDescription] = useState<string>("");
  const [loading, setLoading] = useState(true);

  const profileImg = PlaceHolderImages.find(img => img.id === 'profile');

  const fetchDescription = async () => {
    setLoading(true);
    try {
      const result = await generateAboutMeDescription({
        name: "Moomin Sartaj",
        role: "Full-stack Software Developer",
        specialties: ["App Development", "Web Development", "UI/UX Design", "Software Architecture"],
        technologies: ["NextJS", "Firebase", "Genkit", "Tailwind CSS", "React Native"],
        yearsOfExperience: 5,
        goals: "To build intuitive and impactful digital products that define the next generation of technology."
      });
      setDescription(result.aboutMeParagraph);
    } catch (error) {
      setDescription("I am Moomin Sartaj, a passionate Full-stack Software Developer with over 5 years of experience in creating cutting-edge digital experiences. Specializing in high-performance apps and responsive web platforms, I combine technical mastery with creative UI/UX design to deliver results that exceed expectations.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDescription();
  }, []);

  return (
    <section id="about" className="py-24 bg-muted/20">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative group">
            <div className="absolute -inset-4 bg-gradient-to-r from-primary to-secondary rounded-2xl blur-xl opacity-20 group-hover:opacity-40 transition-opacity" />
            <div className="relative aspect-square rounded-2xl overflow-hidden border border-border bg-muted shadow-2xl">
              {profileImg?.imageUrl ? (
                <Image
                  src={profileImg.imageUrl}
                  alt={profileImg.description || "Moomin Sartaj Portrait"}
                  fill
                  className="object-cover transform group-hover:scale-105 transition-transform duration-700"
                  data-ai-hint={profileImg.imageHint}
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center text-muted-foreground bg-muted">
                  <Layout size={64} className="opacity-20" />
                </div>
              )}
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold">
              Behind the <span className="text-primary">Design</span>
            </h2>
            
            <div className="relative min-h-[150px] p-8 rounded-3xl bg-background border border-border/50 shadow-inner">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 text-muted-foreground py-12">
                  <Loader2 className="animate-spin text-primary" size={32} />
                  <p className="animate-pulse font-medium">Crafting AI-powered bio...</p>
                </div>
              ) : (
                <div className="animate-fade-in space-y-4">
                  <div className="flex items-center gap-2 text-xs font-bold text-primary uppercase tracking-widest">
                    <Sparkles size={14} /> AI Optimized Professional Bio
                  </div>
                  <p className="text-xl leading-relaxed text-muted-foreground italic font-medium">
                    "{description}"
                  </p>
                </div>
              )}
            </div>

            <div className="flex gap-4">
              <Button onClick={fetchDescription} variant="outline" size="sm" className="rounded-full px-6 border-primary/20 hover:bg-primary/5" disabled={loading}>
                <Sparkles size={14} className="mr-2" /> Regenerate Bio
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-border/50">
              {[
                { label: "Location", value: "Kulgam" },
                { label: "Experience", value: "5+ Years" },
                { label: "Focus", value: "Software Solutions" },
                { label: "Freelance", value: "Available" }
              ].map((item) => (
                <div key={item.label} className="space-y-1">
                  <p className="text-xs uppercase tracking-widest text-muted-foreground font-bold">{item.label}</p>
                  <p className="text-lg font-bold">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
