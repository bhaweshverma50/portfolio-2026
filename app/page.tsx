"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { LucideArrowRight, LucideBox, LucideCpu, LucideDatabase, LucideGlobe, LucideLayers, LucideLayout, LucideMessageSquare, LucidePlay, LucideTerminal, LucideZap } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  {
    id: "vldtr-2026",
    title: "VALIDATYR",
    category: "AI / RESEARCH",
    description: "AI-powered application idea validator using Gemini 3 Flash. Analyzes market viability, technical feasibility, and competitor landscapes.",
    tags: ["Next.js", "Gemini 3 Flash", "Python", "GCP"],
    status: "STABLE",
    icon: <LucideCpu className="w-4 h-4" />
  },
  {
    id: "crcht-shivani",
    title: "CROCHET BY SHIVANI",
    category: "E-COMMERCE",
    description: "Bespoke e-commerce platform for handcrafted crochet products. High-performance storefront with Supabase integration.",
    tags: ["React", "Supabase", "Tailwind", "Vercel"],
    status: "PRODUCTION",
    icon: <LucideLayers className="w-4 h-4" />
  },
  {
    id: "auth-r",
    title: "AUTHR",
    category: "INFRASTRUCTURE",
    description: "Distributed authentication service with multi-tenant support and RBAC. Built for scale and security.",
    tags: ["Go", "Redis", "PostgreSQL", "Docker"],
    status: "BETA",
    icon: <LucideDatabase className="w-4 h-4" />
  },
  {
    id: "crux-it",
    title: "CRUXIT",
    category: "DEVELOPER TOOLS",
    description: "A lightweight code analysis and documentation generator for large-scale codebases.",
    tags: ["Rust", "WASM", "Next.js"],
    status: "EXPERIMENTAL",
    icon: <LucideTerminal className="w-4 h-4" />
  }
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    // Hero animation
    const heroTl = gsap.timeline();
    heroTl.from(".hero-text", {
      y: 100,
      opacity: 0,
      duration: 1,
      stagger: 0.1,
      ease: "power4.out"
    });

    heroTl.from(".hero-line", {
      scaleX: 0,
      duration: 1.5,
      ease: "power4.inOut"
    }, "-=0.5");

    // Project cards animation on scroll
    gsap.utils.toArray(".project-card").forEach((card: any) => {
      gsap.from(card, {
        scrollTrigger: {
          trigger: card,
          start: "top 80%",
          toggleActions: "play none none reverse"
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      });
    });

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, []);

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen flex flex-col items-center justify-center px-8 border-b border-white/10">
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-20 blueprint-grid" />
        
        <div className="max-w-4xl w-full">
          <div className="flex items-center gap-2 mb-8 hero-text">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-xs text-white/40 uppercase tracking-widest font-mono">Archive System Online</span>
          </div>

          <h1 className="text-6xl md:text-8xl font-black tracking-tighter leading-none mb-4 hero-text">
            TECHNICAL<br />ARCHIVE
          </h1>

          <div className="h-px w-full bg-white/20 mb-8 hero-line origin-left" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 hero-text">
            <div className="space-y-4">
              <span className="text-[10px] text-white/40 uppercase font-mono tracking-widest">Core Directive</span>
              <p className="text-sm text-white/60 leading-relaxed">
                A repository of high-performance applications, experiments, and technical documentation. 
                Focusing on distributed systems, AI integration, and brutalist design.
              </p>
            </div>
            <div className="space-y-4">
              <span className="text-[10px] text-white/40 uppercase font-mono tracking-widest">Location</span>
              <p className="text-sm text-white/60 leading-relaxed uppercase">
                Remote / Mumbai / Cloud<br />
                PicoClaw Node: Pi Zero 2 W<br />
                Uptime: 99.9%
              </p>
            </div>
            <div className="flex flex-col justify-end">
              <button className="group flex items-center gap-2 text-xs text-white uppercase tracking-widest border border-white/20 px-4 py-2 hover:bg-white hover:text-black transition-all">
                Access Archive <LucideArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/20 animate-bounce">
          <span className="text-[10px] uppercase font-mono tracking-widest">Scroll to scan</span>
          <div className="w-px h-8 bg-white/20" />
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-8 max-w-7xl mx-auto">
        <div className="flex items-center justify-between mb-24 border-b border-white/10 pb-8">
          <div>
            <span className="text-xs text-white/40 uppercase tracking-widest font-mono mb-2 block">Directory: /projects</span>
            <h2 className="text-4xl font-bold tracking-tighter">PROJECT ARCHIVE</h2>
          </div>
          <div className="hidden md:flex items-center gap-4 text-[10px] text-white/40 uppercase font-mono">
            <span>Total: {PROJECTS.length}</span>
            <span>Filter: ALL_SYSTEMS</span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-white/10 border border-white/10">
          {PROJECTS.map((project, idx) => (
            <div 
              key={project.id} 
              className="project-card group bg-black p-8 relative overflow-hidden transition-all hover:bg-white/5"
            >
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                <span className="text-[60px] font-black leading-none text-white/5">{idx + 1}</span>
              </div>
              
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-6">
                  <span className="p-2 border border-white/10 text-white/60 group-hover:text-white transition-colors">
                    {project.icon}
                  </span>
                  <span className="text-[10px] text-white/40 uppercase tracking-widest font-mono">{project.category}</span>
                </div>

                <h3 className="text-2xl font-bold tracking-tighter mb-4 group-hover:translate-x-2 transition-transform">{project.title}</h3>
                
                <p className="text-sm text-white/40 mb-8 leading-relaxed max-w-md group-hover:text-white/60 transition-colors">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map(tag => (
                    <span key={tag} className="text-[10px] border border-white/10 px-2 py-0.5 text-white/40 uppercase font-mono">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between pt-6 border-t border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full" />
                    <span className="text-[10px] text-white/40 uppercase font-mono">{project.status}</span>
                  </div>
                  <button className="flex items-center gap-2 text-[10px] text-white uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                    View Details <LucideArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>

              {/* Blueprint Hover Effect */}
              <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-10 transition-opacity">
                <div className="absolute top-0 left-0 w-full h-full blueprint-grid" />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats / Tech Stack Section */}
      <section className="relative py-32 px-8 border-t border-white/10 bg-white/[0.02]">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="space-y-4">
            <LucideCpu className="w-8 h-8 text-white/20" />
            <h4 className="text-sm font-bold uppercase tracking-widest">BACKEND</h4>
            <p className="text-xs text-white/40 leading-relaxed">
              Distributed systems with Go, Rust, and Node.js. Optimized for high throughput and low latency.
            </p>
          </div>
          <div className="space-y-4">
            <LucideLayout className="w-8 h-8 text-white/20" />
            <h4 className="text-sm font-bold uppercase tracking-widest">FRONTEND</h4>
            <p className="text-xs text-white/40 leading-relaxed">
              Immersive UIs with Next.js, Three.js, and GSAP. Focusing on performance and accessibility.
            </p>
          </div>
          <div className="space-y-4">
            <LucideDatabase className="w-8 h-8 text-white/20" />
            <h4 className="text-sm font-bold uppercase tracking-widest">INFRASTRUCTURE</h4>
            <p className="text-xs text-white/40 leading-relaxed">
              Cloud-native deployments on GCP and AWS. Managed with Terraform and Docker.
            </p>
          </div>
          <div className="space-y-4">
            <LucideZap className="w-8 h-8 text-white/20" />
            <h4 className="text-sm font-bold uppercase tracking-widest">AI & AUTOMATION</h4>
            <p className="text-xs text-white/40 leading-relaxed">
              LLM integration and agentic systems. Building autonomous tools for the future.
            </p>
          </div>
        </div>
      </section>

      {/* Contact / Terminal Section */}
      <section id="contact" className="relative py-32 px-8 max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 text-xs text-white/40 uppercase tracking-widest font-mono mb-8 p-2 border border-white/10">
          <LucideTerminal className="w-3 h-3" />
          <span>Establish Connection</span>
        </div>
        <h2 className="text-5xl md:text-7xl font-black tracking-tighter mb-12">READY TO<br />COLLABORATE?</h2>
        <div className="flex flex-col md:flex-row items-center justify-center gap-6">
          <a href="mailto:bhaweshverma50@gmail.com" className="w-full md:w-auto px-12 py-4 bg-white text-black font-bold uppercase tracking-widest hover:bg-white/90 transition-all">
            Send Message
          </a>
          <a href="https://github.com/bhaweshverma50" className="w-full md:w-auto px-12 py-4 border border-white/20 font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all">
            View GitHub
          </a>
        </div>
      </section>
    </div>
  );
}
