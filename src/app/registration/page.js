import Nav from "@/components/layout/Nav";
import Footer from "@/components/layout/Footer";
import Section from "@/components/ui/Section";
import InteractiveDotGrid from "@/components/ui/InteractiveDotGrid";
import UniversalCTA from "@/components/sections/UniversalCTA";
import { ArrowUpRight, CalendarCheck2, FileText, ShieldCheck } from "lucide-react";

export const metadata = {
  title: "Registration | ADSoC 6.0",
  description:
    "Registration guidelines, fee structure, and official registration form for the International Conference on AI-Driven Smart Healthcare for Society 6.0 (ADSoC 6.0).",
};

const REGISTRATION_FORM_URL = "https://forms.gle/PambG7kcWVyztohv5";

const GUIDELINES = [
  {
    number: "01",
    label: "Registration Deadline",
    text: "At least one author of each accepted paper must complete the registration process by 13th December 2026.",
    icon: CalendarCheck2,
    highlight: true,
  },
  {
    number: "02",
    label: "Regular Page Limit",
    text: "Page limit: 5–6 regular pages.",
    icon: FileText,
  },
  {
    number: "03",
    label: "Extra Page Policy",
    text: "Maximum page limit: 8 pages (for more than 6 pages, an additional Rs. 500/- per page applies to the registration fee).",
    icon: FileText,
  },
  {
    number: "04",
    label: "Camera-Ready Compliance",
    text: "During camera-ready submission, all authors must ensure that AI content is 0% and plagiarism is below 20%.",
    icon: ShieldCheck,
    highlight: true,
  },
];

const FEE_ROWS = [
  {
    category: "National Participants (Non-IEEE Member)",
    academic: "₹ 7,000",
    industry: "₹ 7,500",
  },
  {
    category: "National Participants (IEEE Member)",
    academic: "₹ 6,500",
    industry: "₹ 7,000",
  },
  {
    category: "International Participants",
    academic: "$125",
    industry: "$150",
  },
  {
    category: "Attendee",
    academic: "₹ 2,000",
    industry: "₹ 2,000",
  },
  {
    category: "Attendee (International only)",
    academic: "$22",
    industry: "$22",
  },
];

export default function RegistrationPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground overflow-x-clip">
      <Nav />

      <main className="flex-1">
        {/* ── Hero ──────────────────────────────────────────────────────────── */}
        <div className="relative h-[380px] md:h-[460px] w-full flex items-center justify-center overflow-hidden border-b border-white/5 bg-[#030508]">
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "radial-gradient(ellipse 80% 60% at 50% 100%, rgba(54,130,142,0.24) 0%, transparent 70%)",
            }}
          />
          <InteractiveDotGrid />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/35 to-background pointer-events-none" />

          <div className="container mx-auto px-6 relative z-20 text-center flex flex-col justify-center items-center h-full pointer-events-none">
            <div
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-6"
              style={{
                border: "1px solid rgba(54,130,142,0.3)",
                background: "rgba(54,130,142,0.08)",
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              <span className="font-accent text-[0.62rem] uppercase tracking-[0.22em] font-semibold text-primary">
                ADSoC 6.0 · Participation &amp; Fees
              </span>
            </div>

            <h1
              className="font-heading font-black uppercase text-white leading-none tracking-tighter drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)]"
              style={{ fontSize: "clamp(3rem, 9vw, 6.75rem)" }}
            >
              Registration
            </h1>

            <div className="flex items-center justify-center gap-6 mt-10">
              <div className="h-[2px] w-20 bg-gradient-to-r from-transparent via-primary to-transparent opacity-60" />
              <div className="relative">
                <div className="w-3 h-3 rounded-full bg-primary animate-ping opacity-75" />
                <div className="absolute inset-0 w-3 h-3 rounded-full bg-primary shadow-[0_0_16px_rgba(54,130,142,0.8)]" />
              </div>
              <div className="h-[2px] w-20 bg-gradient-to-l from-transparent via-primary to-transparent opacity-60" />
            </div>
          </div>
        </div>

        {/* ── Main Content ─────────────────────────────────────────────────── */}
        <div className="container mx-auto px-4 sm:px-6 max-w-6xl py-16 md:py-24 space-y-20 md:space-y-24">
          {/* 1. Registration Guidelines */}
          <Section>
            <div className="mb-10 md:mb-12">
              <span className="mono text-xs font-bold tracking-[0.25em] text-primary block mb-3">
                Author &amp; Submission Rules
              </span>
              <h2
                className="font-heading font-black text-white uppercase"
                style={{
                  fontSize: "clamp(2rem, 1.25rem + 3vw, 3.75rem)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.02em",
                }}
              >
                Registration{" "}
                <span className="text-gradient-primary">Guidelines</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              {GUIDELINES.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.number}
                    className={`relative rounded-2xl p-6 sm:p-7 border transition-all duration-300 overflow-clip group ${
                      item.highlight
                        ? "border-primary/25 bg-primary/[0.04] hover:border-primary/45"
                        : "border-white/[0.08] bg-[#0F1117]/70 hover:border-white/20"
                    }`}
                  >
                    <div
                      className="pointer-events-none absolute top-0 inset-x-0 h-[1px]"
                      style={{
                        background: item.highlight
                          ? "linear-gradient(90deg, transparent, rgba(54,130,142,0.65), transparent)"
                          : "linear-gradient(90deg, transparent, rgba(255,255,255,0.14), transparent)",
                      }}
                    />

                    <div className="flex items-start gap-4">
                      <div className="flex flex-col items-center gap-2 shrink-0">
                        <span className="w-10 h-10 rounded-xl border border-primary/30 bg-primary/10 text-primary flex items-center justify-center font-mono text-xs font-bold tracking-wider">
                          {item.number}
                        </span>
                      </div>

                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon className="w-4 h-4 text-primary shrink-0" aria-hidden="true" />
                          <span className="mono text-[10px] font-bold tracking-[2px] text-primary">
                            {item.label}
                          </span>
                        </div>
                        <div className="font-body text-sm sm:text-base text-slate-200 leading-relaxed">
                          {item.text}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </Section>

          {/* 2. Registration Fees Structure */}
          <Section>
            <div className="mb-10 md:mb-12">
              <span className="mono text-xs font-bold tracking-[0.25em] text-primary block mb-3">
                Fee Schedule · INR &amp; USD
              </span>
              <h2
                id="registration-fees-heading"
                className="font-heading font-black text-white uppercase"
                style={{
                  fontSize: "clamp(2rem, 1.25rem + 3vw, 3.75rem)",
                  lineHeight: 1.02,
                  letterSpacing: "-0.02em",
                }}
              >
                Registration Fees{" "}
                <span className="text-gradient-primary">Structure</span>
              </h2>
            </div>

            <div className="relative rounded-3xl p-4 sm:p-6 md:p-8 border border-white/[0.08] bg-[#0A0E14]/90 shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-clip">
              <div
                className="pointer-events-none absolute top-0 inset-x-0 h-[1px]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(54,130,142,0.7), rgba(227,30,36,0.55), transparent)",
                }}
              />

              <div
                tabIndex={0}
                role="region"
                aria-labelledby="registration-fees-heading"
                className="registration-table-wrapper rounded-2xl border border-white/10"
              >
                <table className="registration-table text-sm">
                  <caption className="sr-only">
                    ADSoC 6.0 Registration Fees Structure for Academic and Industry participants
                  </caption>
                  <thead>
                    <tr>
                      <th
                        scope="col"
                        className="px-6 py-4 text-left font-big font-black uppercase tracking-wider text-base md:text-lg text-white border-b border-white/10"
                      >
                        Participants
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-4 text-center font-big font-black uppercase tracking-wider text-base md:text-lg text-primary border-b border-white/10"
                      >
                        Academic
                      </th>
                      <th
                        scope="col"
                        className="px-6 py-4 text-center font-big font-black uppercase tracking-wider text-base md:text-lg text-accent border-b border-white/10"
                      >
                        Industry
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {FEE_ROWS.map((row) => (
                      <tr
                        key={row.category}
                        className="transition-colors"
                      >
                        <th
                          scope="row"
                          className="px-6 py-5 font-body font-semibold text-sm sm:text-base text-slate-100 border-b border-white/[0.06]"
                        >
                          {row.category}
                        </th>
                        <td className="px-6 py-5 text-center border-b border-white/[0.06]">
                          <span className="font-mono text-base sm:text-lg font-bold tracking-wider text-white tabular-nums">
                            {row.academic}
                          </span>
                        </td>
                        <td className="px-6 py-5 text-center border-b border-white/[0.06]">
                          <span className="font-mono text-base sm:text-lg font-bold tracking-wider text-white tabular-nums">
                            {row.industry}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </Section>

          {/* 3. Registration Form CTA */}
          <Section>
            <div
              className="relative rounded-3xl p-8 sm:p-10 md:p-12 border border-white/10 overflow-clip text-center flex flex-col items-center gap-6"
              style={{
                background:
                  "linear-gradient(145deg, rgba(15, 23, 34, 0.85) 0%, rgba(5, 7, 10, 0.95) 100%)",
                boxShadow: "0 24px 70px rgba(0, 0, 0, 0.5)",
              }}
            >
              <div
                className="pointer-events-none absolute top-0 inset-x-0 h-[1px]"
                style={{
                  background:
                    "linear-gradient(90deg, transparent, rgba(54,130,142,0.8), rgba(227,30,36,0.7), transparent)",
                }}
              />
              <div
                className="pointer-events-none absolute -top-24 -left-24 w-64 h-64 rounded-full blur-[90px]"
                style={{ background: "rgba(54, 130, 142, 0.14)" }}
              />
              <div
                className="pointer-events-none absolute -bottom-24 -right-24 w-64 h-64 rounded-full blur-[90px]"
                style={{ background: "rgba(227, 30, 36, 0.1)" }}
              />

              <div className="relative z-10 flex flex-col items-center gap-3 max-w-2xl">
                <span className="mono text-[10px] sm:text-xs font-bold tracking-[3px] text-primary">
                  Official Portal · Google Form
                </span>
                <h2
                  className="font-heading font-black text-white uppercase"
                  style={{
                    fontSize: "clamp(1.85rem, 1.25rem + 2.5vw, 3.25rem)",
                    lineHeight: 1.05,
                    letterSpacing: "-0.02em",
                  }}
                >
                  Complete Your{" "}
                  <span className="text-gradient-primary">Registration</span>
                </h2>
                <span className="font-body text-sm sm:text-base text-slate-400 leading-relaxed">
                  Proceed to the official ADSoC 6.0 Registration Form to submit your author, paper, and payment details.
                </span>
              </div>

              <a
                href={REGISTRATION_FORM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 group inline-flex items-center justify-center gap-3 px-9 py-4.5 rounded-xl font-bold text-xs sm:text-sm tracking-[2.5px] uppercase text-white transition-all duration-300 hover:scale-[1.03]"
                style={{
                  background: "linear-gradient(135deg, #36828E 0%, #245b64 100%)",
                  boxShadow:
                    "0 0 0 1px rgba(54,130,142,0.5), 0 14px 40px rgba(54,130,142,0.28)",
                }}
              >
                <span className="mono text-xs sm:text-[13px] tracking-[2.5px] font-bold">
                  Registration Form
                </span>
                <ArrowUpRight
                  className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </Section>
        </div>

        <UniversalCTA />
      </main>

      <Footer />
    </div>
  );
}
