import { SITE_CONFIG } from '@/constants/site';
import Link from 'next/link';
import Image from 'next/image';
import RegistrationModal from '@/components/ui/RegistrationModal';

export default function Hero() {
  return (
    <section className="relative min-h-[100dvh] pt-28 pb-8 flex flex-col items-center justify-between overflow-hidden bg-background font-body text-center px-4 w-full">

      {/* Premium Gradient Background System */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden bg-background bg-gradient-to-r from-primary/10 via-secondary/5 to-accent/10">

        {/* Soft immersive glow nodes (Animated) */}
        <div className="absolute inset-0 opacity-[0.15]">
          <div className="absolute -top-[20%] -left-[10%] w-[70%] h-[70%] rounded-full bg-primary blur-[140px] animate-[pulse_8s_ease-in-out_infinite]"></div>
          <div className="absolute top-[20%] -right-[10%] w-[60%] h-[60%] rounded-full bg-accent blur-[160px] animate-[pulse_12s_ease-in-out_infinite_reverse]"></div>
        </div>

        {/* Top cinematic wash bridging from the navbar */}
        <div className="absolute top-0 inset-x-0 h-[60vh] bg-gradient-to-b from-primary/10 via-primary/5 to-transparent opacity-80"></div>

        {/* Precision architectural grid */}
        <div
          className="absolute inset-0 opacity-[0.15] mix-blend-screen"
          style={{
            backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            backgroundPosition: 'center top'
          }}
        ></div>

        {/* Intense central typographic spotlight */}
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gradient-to-tr from-primary/20 to-accent/10 rounded-full blur-[100px] animate-pulse mix-blend-screen"></div>

        {/* Dark vignette to ground the footer constraints */}
        <div className="absolute bottom-0 inset-x-0 h-[30vh] bg-gradient-to-t from-background via-background/90 to-transparent"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_40%,theme(colors.background)_100%)] opacity-80"></div>
      </div>

      {/* Main Content Layout: Balanced Two-Column Structure */}
      <div className="relative z-10 flex flex-col items-center justify-between gap-12 lg:gap-20 w-full max-w-7xl mx-auto my-auto px-4 lg:px-12">

        {/* Left Column: Primary Hero Content */}
        <div className="flex flex-col items-center text-center gap-6 md:gap-10 flex-1 w-full">

          {/* Live status & Dates */}
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-full border border-emerald-500/20 bg-emerald-950/20 backdrop-blur-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400"></span>
            </span>
            <p className="mono text-emerald-400 font-bold tracking-[3px] text-[9px] md:text-[10px] uppercase">
              February 26-27, 2027
            </p>
          </div>

          {/* Typography Stack */}
          <div className="flex flex-col gap-4 w-full">
            <p className=" font-bold text-primary tracking-[6px] text-[15px] md:text-[15px] uppercase opacity-90">
              International Conference on
            </p>

            <h1 className="text-3xl text-white tracking-tight drop-shadow-2xl">
              2027 AI-Driven Smart <br className="hidden lg:block" />
              Healthcare
              <span className="text-gradient-primary"> for Society 6.0 (AI-Driven)</span>
            </h1>
          </div>

          {/* Action Buttons: Anchored to the primary content */}
          <div className="flex flex-col sm:flex-row justify-center items-center gap-5 w-full mt-2">
            <Link
              href={SITE_CONFIG.googleFormLink}
              target="_blank"
              className="group relative overflow-hidden flex justify-center items-center gap-3 px-8 py-4.5 bg-primary text-white font-bold rounded-xl shadow-2xl hover:scale-[1.02] transition-all duration-300 mono text-[11px] tracking-[3px]"
            >
              Submit Paper
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 transition-transform">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>

            <RegistrationModal />
          </div>
        </div>

        {/* Right Column: Refined Sponsor Recognition Block */}
        <div className="flex flex-col items-center text-center gap-8 md:gap-9 w-full px-6 py-6">
          <div className="flex flex-col items-center gap-4">
            <p className="mono text-[9px] md:text-[10px] font-bold tracking-[4px] uppercase text-primary/80">
              Recognition
            </p>

            {/* SCOPUS INDEXED Highlight Lockup */}
            <div
              className="relative inline-flex items-center gap-3 px-6 py-3 rounded-2xl border border-primary/30 glass-dark shadow-[0_0_35px_rgba(54,130,142,0.18)] overflow-hidden"
              style={{
                background:
                  'linear-gradient(135deg, rgba(54,130,142,0.16) 0%, rgba(15,17,23,0.85) 55%, rgba(227,30,36,0.12) 100%)',
              }}
            >
              <span
                className="pointer-events-none absolute top-0 inset-x-0 h-[1px]"
                style={{
                  background:
                    'linear-gradient(90deg, transparent, rgba(54,130,142,0.85), rgba(227,30,36,0.7), transparent)',
                }}
              />
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-primary shrink-0"
                aria-hidden="true"
              >
                <path d="M12 2l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 16.8l-5.8 3.1 1.1-6.5L2.6 8.8l6.5-.9L12 2z" />
              </svg>
              <span className="font-heading font-black text-xl sm:text-2xl md:text-[1.75rem] tracking-[0.14em] uppercase leading-none text-white">
                SCOPUS <span className="text-gradient-primary">INDEXED</span>
              </span>
            </div>

            <div className="flex items-center gap-3 w-full max-w-xs mt-1">
              <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/15" />
              <span className="text-white font-heading text-base sm:text-lg md:text-xl font-bold tracking-[0.06em] uppercase leading-none">
                Technically Co-Sponsored By
              </span>
              <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/15" />
            </div>
          </div>

          <div className="relative w-full h-[60px] md:h-[80px] flex items-center justify-center">
            <div className="absolute inset-0 bg-primary/5 blur-[50px] rounded-full"></div>
            <Image
              src="/ieeelogoedit.png"
              alt="IEEE Kolkata Section Logo"
              width={280}
              height={80}
              className="w-[200px] md:w-[280px] h-auto object-contain object-center drop-shadow-2xl relative z-10"
            />
          </div>

          <div className="flex flex-col gap-4 mt-2">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-lg bg-white/5 border border-white/5 self-center">
              <span className="text-slate-400 mono text-[10px] uppercase tracking-widest font-bold">Conference ID:</span>
              <span className="text-primary font-bold tracking-wider text-sm md:text-base">#72298</span>
            </div>

            <p className="text-slate-400 text-xs md:text-sm max-w-2xl font-medium leading-relaxed">
              Accepted papers will be submitted for inclusion into <span className="text-slate-200">IEEE Xplore</span> subject to meeting scope and quality requirements.
            </p>
          </div>
        </div>

      </div>

      {/* Footer Details: Premium Minimal Pill */}
      <div className="relative z-10 w-full max-w-4xl px-8 md:px-12 py-5 flex flex-col md:flex-row justify-between items-center gap-6 mx-auto mt-12 md:mt-16 rounded-2xl glass-dark border border-white/5 shadow-2xl">

        <div className="flex flex-col items-center md:items-start gap-1">
          <p className="mono text-[8px] text-primary/70 font-bold tracking-[4px] uppercase">Organiser</p>
          <p className="text-white font-heading text-xs tracking-widest uppercase">Dept. of CSE — GNIT</p>
        </div>

        <div className="hidden md:block w-px h-8 bg-white/5"></div>

        <div className="flex flex-col items-center gap-1">
          <p className="mono text-[8px] text-slate-500 font-bold tracking-[4px] uppercase">Accreditation</p>
          <p className="text-slate-300 font-body text-[10px] tracking-wide">NAAC &apos;A+&apos; • NBA Accredited • Kolkata</p>
        </div>
      </div>
    </section>
  );
}
