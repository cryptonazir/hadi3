"use client";

import { useEffect, useRef, useState } from "react";
import ContactForm from "@/components/ContactForm";

/* ─────────────────────── Intersection Observer Hook ─────────────────────── */
function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, isVisible };
}

/* ─────────────────────────── Navbar ─────────────────────────── */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-xl border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#" className="text-xl font-bold tracking-tight">
          <span className="text-foreground">HADI</span>
          <span className="text-accent">.</span>
          <span className="text-muted">agency</span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-sm text-muted">
          <a href="#problem" className="hover:text-foreground transition-colors">
            Problem
          </a>
          <a href="#method" className="hover:text-foreground transition-colors">
            Method
          </a>
          <a href="#why" className="hover:text-foreground transition-colors">
            Why Us
          </a>
          <a href="#pricing" className="hover:text-foreground transition-colors">
            Pricing
          </a>
          <a href="#contact" className="hover:text-foreground transition-colors">
            Contact
          </a>
        </div>
        <a
          href="#contact"
          className="bg-accent hover:bg-accent-light text-background font-semibold px-5 py-2.5 rounded-lg text-sm transition-all hover:scale-105"
        >
          Book a Call
        </a>
      </div>
    </nav>
  );
}

/* ─────────────────────── Section 1: Hero ─────────────────────── */
function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-grid">
      {/* Radial gradient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-accent/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center pt-24 pb-20">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 bg-surface border border-border rounded-full px-4 py-1.5 mb-8 animate-fade-in">
          <span className="w-2 h-2 bg-accent rounded-full animate-pulse" />
          <span className="text-sm text-muted font-mono">
            Validate before you build
          </span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black leading-[1.05] tracking-tight mb-6 animate-fade-in-up">
          Don&apos;t build what
          <br />
          nobody{" "}
          <span className="gradient-text">wants.</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-4 animate-fade-in-up delay-200 opacity-0">
          Validate your IT idea in{" "}
          <span className="text-foreground font-semibold">14 days.</span>
        </p>
        <p className="text-base md:text-lg text-muted/80 max-w-xl mx-auto mb-10 animate-fade-in-up delay-300 opacity-0">
          We test your product-market fit using real ads and community feedback.
          Get your CAC and unit economics before you write a single line of code.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in-up delay-400 opacity-0">
          <a
            href="#contact"
            className="bg-accent hover:bg-accent-light text-background font-bold px-8 py-4 rounded-xl text-base transition-all hover:scale-105 animate-pulse-glow"
          >
            Book a Validation Call
          </a>
          <a
            href="#method"
            className="border border-border hover:border-accent/50 text-foreground font-semibold px-8 py-4 rounded-xl text-base transition-all hover:bg-surface"
          >
            Get My Idea Tested →
          </a>
        </div>

        {/* Social proof line */}
        <p className="mt-12 text-sm text-muted animate-fade-in delay-600 opacity-0 font-mono">
          <span className="text-accent font-semibold">50+</span> ideas validated
          &nbsp;·&nbsp;
          <span className="text-accent font-semibold">$2M+</span> saved from bad
          bets &nbsp;·&nbsp;
          <span className="text-accent font-semibold">14 days</span> avg.
          turnaround
        </p>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-5 h-8 border-2 border-muted/40 rounded-full flex justify-center pt-1.5">
          <div className="w-1 h-2 bg-muted/60 rounded-full" />
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Section 2: Problem ─────────────────────── */
function ProblemSection() {
  const { ref, isVisible } = useInView();

  return (
    <section id="problem" ref={ref} className="relative py-24 md:py-32 bg-noise">
      <div className="max-w-5xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          {/* Big stat */}
          <div className="text-center mb-16">
            <p className="text-8xl md:text-9xl font-black gradient-text mb-4">
              90%
            </p>
            <p className="text-xl md:text-2xl font-semibold text-foreground">
              of startups fail because of{" "}
              <span className="text-accent underline decoration-accent/40 underline-offset-4">
                zero market demand
              </span>
            </p>
          </div>

          {/* Problem copy */}
          <div className="max-w-3xl mx-auto bg-surface border border-border rounded-2xl p-8 md:p-12">
            <p className="text-lg md:text-xl text-muted leading-relaxed">
              You have a great idea. You&apos;re ready to spend{" "}
              <span className="text-foreground font-semibold">$30k+</span> on
              developers. But do you know if anyone will actually{" "}
              <span className="text-foreground font-semibold italic">
                pay for it?
              </span>
            </p>
            <div className="w-16 h-px bg-accent/40 my-6" />
            <p className="text-base md:text-lg text-muted/80">
              Don&apos;t gamble with your budget.{" "}
              <span className="text-accent font-semibold">
                Data beats opinions every time.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Section 3: HADI Method ─────────────────────── */
const methodSteps = [
  {
    letter: "H",
    title: "Hypothesis",
    description:
      "We define your core value proposition and target audience. Sharp positioning from day one.",
    icon: "🎯",
  },
  {
    letter: "A",
    title: "Action",
    description:
      "We build a high-converting landing page and launch live ad campaigns across Meta, Google, and Reddit.",
    icon: "🚀",
  },
  {
    letter: "D",
    title: "Data",
    description:
      "We collect real clicks, leads, and engagement metrics. Real people, real money, real signals.",
    icon: "📊",
  },
  {
    letter: "I",
    title: "Insights",
    description:
      'You get a comprehensive report with your real CAC and a clear "Go/No-Go" recommendation.',
    icon: "💡",
  },
];

function MethodSection() {
  const { ref, isVisible } = useInView();

  return (
    <section
      id="method"
      ref={ref}
      className="relative py-24 md:py-32 bg-surface-light"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm font-mono text-accent uppercase tracking-widest mb-3">
            Our Process
          </p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            The <span className="gradient-text">HADI</span> Method
          </h2>
          <p className="text-muted mt-4 max-w-lg mx-auto">
            A battle-tested framework. Four steps from concept to hard data.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {methodSteps.map((step, i) => (
            <div
              key={step.letter}
              className={`group relative bg-surface border border-border rounded-2xl p-6 hover:border-accent/40 transition-all duration-500 hover:-translate-y-1 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: isVisible ? `${i * 150}ms` : "0ms" }}
            >
              {/* Step number */}
              <div className="flex items-center gap-3 mb-4">
                <span className="text-4xl">{step.icon}</span>
                <div>
                  <span className="text-3xl font-black gradient-text">
                    {step.letter}
                  </span>
                  <span className="text-muted text-3xl font-light">.</span>
                </div>
              </div>
              <h3 className="text-lg font-bold mb-2">{step.title}</h3>
              <p className="text-sm text-muted leading-relaxed">
                {step.description}
              </p>
              {/* Connector line */}
              {i < methodSteps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-px bg-border" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Section 4: Why HADI ─────────────────────── */
const usps = [
  {
    title: "Real Data, Not Surveys",
    description:
      "People lie in interviews. They don't lie with their wallets and clicks. We measure what matters.",
    icon: "📈",
  },
  {
    title: "Speed",
    description:
      "From concept to hard data in just 2 weeks. No more months of guessing and hoping.",
    icon: "⚡",
  },
  {
    title: "LTV-Ready",
    description:
      "If the test succeeds, your marketing engine is already built to scale. Zero wasted effort.",
    icon: "🔄",
  },
  {
    title: "Community Deep-Dive",
    description:
      "We roast your idea on Reddit and niche communities to find hidden risks before they find you.",
    icon: "🔥",
  },
];

function WhySection() {
  const { ref, isVisible } = useInView();

  return (
    <section id="why" ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm font-mono text-accent uppercase tracking-widest mb-3">
            Why Choose Us
          </p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            Why <span className="gradient-text">HADI.agency</span>?
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {usps.map((usp, i) => (
            <div
              key={usp.title}
              className={`group bg-surface border border-border rounded-2xl p-8 hover:border-accent/30 transition-all duration-500 ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: isVisible ? `${i * 120}ms` : "0ms" }}
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl mt-1">{usp.icon}</span>
                <div>
                  <h3 className="text-xl font-bold mb-2 group-hover:text-accent transition-colors">
                    {usp.title}
                  </h3>
                  <p className="text-muted leading-relaxed">
                    {usp.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Section 5: Pricing ─────────────────────── */
const packages = [
  {
    name: "Standard Validation",
    price: "$1,900",
    description: "Prove demand before you build.",
    features: [
      "High-converting landing page",
      "Live ad campaigns (Meta & Google)",
      "Real click & lead data",
      "CAC calculation",
      "Go / No-Go recommendation",
    ],
    highlighted: false,
  },
  {
    name: "Deep-Dive",
    price: "$3,500",
    description: "Validate deeper. Uncover hidden risks.",
    features: [
      "Everything in Standard",
      "Reddit & community deep-dive",
      "5 customer discovery interviews",
      "Competitive positioning analysis",
      "Detailed unit economics report",
    ],
    highlighted: true,
  },
  {
    name: "Go-To-Market",
    price: "$5,000+",
    description: "From validation to growth. Full stack.",
    features: [
      "Everything in Deep-Dive",
      "1st month of growth management",
      "Marketing funnel optimization",
      "Scaling strategy & roadmap",
      "Ongoing performance dashboards",
    ],
    highlighted: false,
  },
];

function PricingSection() {
  const { ref, isVisible } = useInView();

  return (
    <section
      id="pricing"
      ref={ref}
      className="relative py-24 md:py-32 bg-surface-light"
    >
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`text-center mb-16 transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <p className="text-sm font-mono text-accent uppercase tracking-widest mb-3">
            Pricing
          </p>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight">
            Pick Your <span className="gradient-text">Certainty</span> Level
          </h2>
          <p className="text-muted mt-4 max-w-lg mx-auto">
            Every package pays for itself by saving you from a bad $30k+ bet.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {packages.map((pkg, i) => (
            <div
              key={pkg.name}
              className={`relative bg-surface border rounded-2xl p-8 transition-all duration-500 flex flex-col ${
                pkg.highlighted
                  ? "border-accent/60 scale-[1.02] shadow-lg shadow-accent/5"
                  : "border-border hover:border-accent/30"
              } ${
                isVisible
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-8"
              }`}
              style={{ transitionDelay: isVisible ? `${i * 150}ms` : "0ms" }}
            >
              {/* Popular badge */}
              {pkg.highlighted && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-accent text-background text-xs font-bold px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-1">{pkg.name}</h3>
                <p className="text-sm text-muted">{pkg.description}</p>
              </div>

              <p className="text-4xl font-black mb-6">
                {pkg.price}
                <span className="text-sm font-normal text-muted ml-1">
                  / project
                </span>
              </p>

              <ul className="space-y-3 mb-8 flex-1">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-muted"
                  >
                    <span className="text-accent mt-0.5 flex-shrink-0">✓</span>
                    {feature}
                  </li>
                ))}
              </ul>

              <a
                href="#contact"
                className={`block text-center font-semibold py-3 px-6 rounded-xl transition-all ${
                  pkg.highlighted
                    ? "bg-accent hover:bg-accent-light text-background hover:scale-105"
                    : "bg-surface-light border border-border hover:border-accent/40 text-foreground"
                }`}
              >
                Get Started
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Section 6: Contact ─────────────────────── */
function ContactSection() {
  const { ref, isVisible } = useInView();

  return (
    <section id="contact" ref={ref} className="relative py-24 md:py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div
          className={`transition-all duration-700 ${
            isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
          }`}
        >
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-start">
            {/* Left: copy */}
            <div>
              <p className="text-sm font-mono text-accent uppercase tracking-widest mb-3">
                Get Started
              </p>
              <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-6">
                Let&apos;s validate your{" "}
                <span className="gradient-text">idea.</span>
              </h2>
              <p className="text-muted text-lg leading-relaxed mb-8">
                Leave your name and number — we&apos;ll call you within 24 hours
                to discuss your product, pick the right package, and get your
                validation sprint started.
              </p>

              {/* Trust signals */}
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-accent/10 rounded-lg text-accent text-sm">
                    ✓
                  </span>
                  <span className="text-muted">
                    Free 15-min consultation call
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-accent/10 rounded-lg text-accent text-sm">
                    ✓
                  </span>
                  <span className="text-muted">
                    No commitment required
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-8 h-8 bg-accent/10 rounded-lg text-accent text-sm">
                    ✓
                  </span>
                  <span className="text-muted">
                    Results in 14 days or less
                  </span>
                </div>
              </div>
            </div>

            {/* Right: form */}
            <div>
              <ContactForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ─────────────────────── Section 7: Footer ─────────────────────── */
function Footer() {
  return (
    <footer className="relative border-t border-border">
      {/* Final CTA */}
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl md:text-5xl font-black tracking-tight mb-4">
          Stop guessing.
          <br />
          <span className="gradient-text">Start validating.</span>
        </h2>
        <p className="text-muted mb-8 max-w-md mx-auto">
          14 days. Real data. A clear answer. That&apos;s the HADI way.
        </p>
        <a
          href="#contact"
          className="inline-block bg-accent hover:bg-accent-light text-background font-bold px-10 py-4 rounded-xl text-lg transition-all hover:scale-105 animate-pulse-glow"
        >
          Book Your Validation Call
        </a>
      </div>

      {/* Footer bottom */}
      <div className="border-t border-border">
        <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-lg font-bold">
              <span className="text-foreground">HADI</span>
              <span className="text-accent">.</span>
              <span className="text-muted">agency</span>
            </p>
            <p className="text-sm text-muted mt-1">
              We sell certainty, not code.
            </p>
          </div>

          <div className="flex items-center gap-6 text-sm text-muted">
            <a href="#" className="hover:text-foreground transition-colors">
              Contact
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              LinkedIn
            </a>
            <a href="#" className="hover:text-foreground transition-colors">
              Privacy Policy
            </a>
          </div>

          <p className="text-xs text-muted/60">
            &copy; {new Date().getFullYear()} HADI.agency. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ─────────────────────────── Main Page ─────────────────────────── */
export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <ProblemSection />
        <MethodSection />
        <WhySection />
        <PricingSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
