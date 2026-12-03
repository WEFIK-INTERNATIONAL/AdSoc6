"use client";

import { useRef } from 'react';
import Image from 'next/image';
import { Briefcase, Building2, Mail, MapPin } from 'lucide-react';
import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Section from "@/components/ui/Section";
import InteractiveDotGrid from "@/components/ui/InteractiveDotGrid";
import UniversalCTA from "@/components/sections/UniversalCTA";

const G = { teal: '#36828E', red: '#E31E24' };

const keynoteSpeakers = [
  {
    name: "Seyed-Sajad Ahmadpour",
    role: "Senior Member IEEE",
    title: "International Keynote Speaker",
    org: "Istanbul Atlas University, Istanbul, Türkiye",
    affiliation: "Department of Computer Engineering, Istanbul Atlas University, 34403 Istanbul, Turkey.",
    email: "seyed.ahmadpour@atlas.edu.tr",
    img: "/speakers/Seyed-Sajad.jpg",
    bio: "Seyed-Sajad Ahmadpour, Senior Member IEEE, is with the Department of Computer Engineering, Istanbul Atlas University, Istanbul, Türkiye. His research interests include quantum-dot cellular automata, silicon dangling-bond logic, reversible and quantum-inspired computing, beyond-CMOS circuit design, nanoscale digital architectures, and AI-assisted hardware optimization. His work focuses on developing energy-efficient, robust, and scalable computational circuits for future nanoelectronic and quantum-compatible systems.",
    researchInterests: [
      "Quantum-dot cellular automata",
      "Silicon dangling-bond logic",
      "Reversible & quantum-inspired computing",
      "Beyond-CMOS circuit design",
      "Nanoscale digital architectures",
      "AI-assisted hardware optimization"
    ]
  },
  {
    name: "Prof. (Dr.) Amlan Chakrabarti",
    role: "Director",
    title: "Keynote Speaker",
    org: "University of Calcutta, India",
    department: "A.K. Choudhury School of Information Technology",
    affiliation: "A.K. Choudhury School of Information Technology, University of Calcutta, India",
    img: "/speakers/amlan-chakraborty.jpeg",
  }
];

export default function SpeakersPage() {
  const heroRef = useRef(null);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-hidden">
      <Nav />
      
      <main className="flex-1">
        {/* ── Hero ─────────────────────────────────────────── */}
        <div 
          ref={heroRef}
          className="relative h-[350px] md:h-[400px] w-full flex items-center justify-center overflow-hidden border-b border-white/5 bg-[#030508]"
        >
          <div 
            className="absolute inset-0 pointer-events-none"
            style={{ background: 'radial-gradient(circle at 50% 100%, rgba(54,130,142,0.22) 0%, transparent 70%)' }}
          />
          <InteractiveDotGrid />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background pointer-events-none"></div>

          <div className="container mx-auto px-6 relative z-20 text-center flex flex-col justify-center items-center h-full pointer-events-none">
            <p className="mono text-primary text-sm md:text-base mb-6 tracking-[8px] uppercase font-bold opacity-90">
              Intellectual Leaders
            </p>
            <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading text-white leading-none tracking-tighter uppercase font-black drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]">
              Speakers
            </h1>
            
            {/* Visual Connector */}
            <div className="relative flex items-center justify-center gap-6 mt-12">
                <div className="h-[2px] w-24 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60"></div>
                <div className="relative">
                  <div className="w-4 h-4 rounded-full bg-primary animate-ping opacity-75"></div>
                  <div className="absolute inset-0 w-4 h-4 rounded-full bg-primary shadow-[0_0_20px_rgba(54,130,142,0.8)]"></div>
                </div>
                <div className="h-[2px] w-24 bg-gradient-to-l from-transparent via-primary to-transparent opacity-60"></div>
            </div>
          </div>
        </div>

        {/* ── Content (Wider wrapper max-w-5xl, centered card style) ───────── */}
        <div className="mx-auto px-6 max-w-5xl py-20 md:py-28 w-full">
          
          {/* Speakers List */}
          <div className="space-y-10 md:space-y-14">
            {keynoteSpeakers.map((speaker, idx) => (
              <Section key={speaker.name}>
                <div 
                  className="group relative flex flex-col md:flex-row gap-7 sm:gap-8 md:gap-10 lg:gap-12 items-center md:items-stretch rounded-3xl p-6 sm:p-8 md:p-10 lg:p-12 backdrop-blur-md border border-white/[0.08] hover:border-primary/30 transition-colors duration-300 overflow-hidden"
                  style={{
                    background: 'rgba(15, 17, 23, 0.5)',
                    boxShadow: '0 20px 50px rgba(0, 0, 0, 0.4)',
                  }}
                >
                  {/* Top subtle accent line */}
                  <div
                    className="pointer-events-none absolute top-0 inset-x-0 h-[1px]"
                    style={{
                      background:
                        'linear-gradient(90deg, transparent, rgba(54,130,142,0.55), rgba(227,30,36,0.35), transparent)',
                    }}
                  />

                  {/* Speaker Image Column */}
                  <div className="w-full max-w-[220px] sm:max-w-[240px] md:w-[230px] lg:w-[250px] shrink-0 mx-auto md:mx-0">
                    <div className="relative aspect-[3/4] w-full rounded-2xl overflow-clip border border-white/10 bg-slate-950 shadow-xl">
                      <Image
                        src={speaker.img}
                        alt={speaker.name}
                        fill
                        sizes="(max-width: 768px) 240px, 250px"
                        className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
                        priority={idx === 0}
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070A]/55 via-transparent to-transparent" />
                    </div>
                  </div>

                  {/* Speaker Info Column */}
                  <div className="flex-1 min-w-0 flex flex-col justify-between w-full text-center md:text-left">
                    <div>
                      {/* Badge / Category */}
                      <span className="inline-flex items-center px-3 py-1 rounded-full bg-primary/10 border border-primary/25 font-accent text-[0.65rem] font-bold tracking-[0.2em] uppercase text-primary mb-3.5">
                        {speaker.title}
                      </span>

                      {/* Speaker Name */}
                      <h2
                        className="font-heading text-white uppercase mb-2.5"
                        style={{
                          fontSize: 'clamp(1.75rem, 1.2rem + 2vw, 3rem)',
                          lineHeight: 1.05,
                          letterSpacing: '-0.02em',
                        }}
                      >
                        {speaker.name}
                      </h2>

                      {/* Role & Org */}
                      <div className="mono text-[10px] sm:text-[11px] text-slate-400 font-medium tracking-wider mb-6 flex flex-wrap items-center justify-center md:justify-start gap-x-2.5 gap-y-1">
                        <span>{speaker.role}</span>
                        <span aria-hidden="true" className="text-white/25">·</span>
                        <span className="text-primary">{speaker.org}</span>
                      </div>

                      {/* Bio */}
                      {speaker.bio && (
                        <p className="text-slate-300 font-body leading-relaxed text-sm md:text-base mb-7 text-left">
                          {speaker.bio}
                        </p>
                      )}
                    </div>

                    {/* Details Section */}
                    <div className="border-t border-white/[0.08] pt-5 mt-2 grid grid-cols-1 sm:grid-cols-2 gap-5 text-left">
                      {!speaker.bio && (
                        <div className="flex items-start gap-2.5">
                          <Briefcase className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                          <div className="min-w-0">
                            <span className="mono text-[9px] text-slate-500 font-bold tracking-wider block mb-1">
                              Designation
                            </span>
                            <span className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed block">
                              {speaker.role}
                            </span>
                          </div>
                        </div>
                      )}

                      {speaker.department && (
                        <div className="flex items-start gap-2.5">
                          <Building2 className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                          <div className="min-w-0">
                            <span className="mono text-[9px] text-slate-500 font-bold tracking-wider block mb-1">
                              School / Department
                            </span>
                            <span className="text-xs sm:text-sm text-slate-200 font-medium leading-relaxed block">
                              {speaker.department}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Affiliation info */}
                      <div className={`flex items-start gap-2.5 ${!speaker.bio && speaker.department ? 'sm:col-span-2' : ''}`}>
                        <MapPin className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                        <div className="min-w-0">
                          <span className="mono text-[9px] text-slate-500 font-bold tracking-wider block mb-1">
                            Affiliation
                          </span>
                          <span className="text-xs sm:text-sm text-slate-300 font-medium leading-relaxed block">
                            {speaker.affiliation}
                          </span>
                        </div>
                      </div>

                      {/* Direct Contact info */}
                      {speaker.email && (
                        <div className="flex items-start gap-2.5">
                          <Mail className="w-4 h-4 text-primary shrink-0 mt-0.5" aria-hidden="true" />
                          <div className="min-w-0">
                            <span className="mono text-[9px] text-slate-500 font-bold tracking-wider block mb-1">
                              Direct Contact
                            </span>
                            <a 
                              href={`mailto:${speaker.email}`}
                              className="text-xs sm:text-sm text-primary hover:text-white transition-colors font-mono tracking-wide hover:underline block break-all"
                            >
                              {speaker.email}
                            </a>
                          </div>
                        </div>
                      )}
                    </div>

                  </div>

                </div>
              </Section>
            ))}
          </div>

          {/* Coming Soon Notice */}
          <Section>
            <div className="mt-20 flex justify-center">
              <div 
                className="w-full max-w-2xl rounded-3xl p-8 text-center"
                style={{
                  background: 'rgba(15,17,23,0.4)',
                  border: '1px solid rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(16px)',
                }}
              >
                <p 
                  className="mono text-[0.65rem] font-bold tracking-[0.25em] uppercase mb-2.5"
                  style={{ color: G.teal }}
                >
                  Global Visionaries
                </p>
                <p className="text-slate-400 text-xs md:text-sm font-body leading-relaxed max-w-md mx-auto">
                  We are finalizing a lineup of world-class experts, researchers, and pioneers in AI-Driven Smart Healthcare. Additional keynote and invited speakers will be announced soon.
                </p>
              </div>
            </div>
          </Section>

        </div>

        <UniversalCTA />
      </main>

      <Footer />
    </div>
  );
}
