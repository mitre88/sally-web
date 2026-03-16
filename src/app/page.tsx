"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

function useInView(threshold = 0.15) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setInView(true);
      },
      { threshold }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

const features = [
  {
    icon: "⏱",
    title: "Progressive Fasting Challenges",
    description:
      "Start with beginner-friendly 12:12 and advance all the way to advanced 72-hour protocols at your own pace.",
  },
  {
    icon: "💧",
    title: "Sole Water Protocol",
    description:
      "Structured mineral replenishment program with himalayan sole water to support electrolyte balance during fasting.",
  },
  {
    icon: "🤖",
    title: "Sally AI Assistant",
    description:
      "Your personal on-device AI coach powered by Apple Foundation Models. Answers questions, tracks progress, and keeps you motivated.",
  },
  {
    icon: "📚",
    title: "Science-Backed",
    description:
      "Every notification and recommendation is grounded in peer-reviewed research with full journal citations.",
  },
  {
    icon: "🔔",
    title: "Smart Notifications",
    description:
      "Configurable reminders with embedded medical citations so you always know the 'why' behind each prompt.",
  },
  {
    icon: "🌍",
    title: "Multilingual Support",
    description:
      "Full support for English, Spanish, and French — the app speaks your language.",
  },
];

const scienceCards = [
  {
    title: "Autophagy Activation",
    journal: "Nature Cell Biology, 2016",
    author: "Yoshinori Ohsumi (Nobel Prize 2016)",
    quote:
      "Fasting triggers cellular autophagy, a self-cleaning process that removes damaged proteins and organelles.",
  },
  {
    title: "Metabolic Flexibility",
    journal: "Cell Metabolism, 2019",
    author: "Satchidananda Panda et al.",
    quote:
      "Time-restricted eating improves metabolic parameters independent of caloric intake, including blood glucose and lipid profiles.",
  },
  {
    title: "Cognitive Enhancement",
    journal: "Nature Reviews Neuroscience, 2018",
    author: "Mark Mattson et al.",
    quote:
      "Intermittent fasting increases BDNF production, supporting neuroplasticity and cognitive resilience.",
  },
  {
    title: "Inflammation Reduction",
    journal: "Cell, 2019",
    author: "Valter Longo et al.",
    quote:
      "Extended fasting cycles reduce pro-inflammatory markers and reset immune cell populations.",
  },
  {
    title: "Electrolyte Balance",
    journal: "Journal of Clinical Investigation, 2020",
    author: "Dieter Haussinger et al.",
    quote:
      "Structured mineral supplementation during fasting prevents electrolyte depletion and supports cellular hydration.",
  },
  {
    title: "Circadian Alignment",
    journal: "Science, 2017",
    author: "Jeffrey Hall, Michael Rosbash, Michael Young (Nobel Prize 2017)",
    quote:
      "Aligning eating windows with circadian rhythms amplifies the metabolic benefits of time-restricted feeding.",
  },
];

const challenges = [
  {
    level: "Beginner",
    color: "from-mint-200 to-mint-300",
    textColor: "text-sage-700",
    protocols: ["12:12 Daily Fast", "14:10 Extended", "Sole Water Intro"],
    duration: "Week 1–2",
  },
  {
    level: "Intermediate",
    color: "from-sage-200 to-sage-300",
    textColor: "text-sage-800",
    protocols: ["16:8 Classic", "18:6 Extended", "24h One Meal"],
    duration: "Week 3–6",
  },
  {
    level: "Advanced",
    color: "from-sage-400 to-sage-500",
    textColor: "text-white",
    protocols: ["36h Extended", "48h Cleanse", "72h Deep Fast"],
    duration: "Week 7+",
  },
];

function FeatureCard({
  icon,
  title,
  description,
  delay,
}: {
  icon: string;
  title: string;
  description: string;
  delay: number;
}) {
  const { ref, inView } = useInView();
  return (
    <div
      ref={ref}
      className="group p-6 rounded-2xl bg-white/60 dark:bg-gray-900/60 border border-sage-200/40 dark:border-sage-800/30 hover:border-sage-300 dark:hover:border-sage-700 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.5s ease ${delay}ms, transform 0.5s ease ${delay}ms`,
      }}
    >
      <div className="text-3xl mb-4">{icon}</div>
      <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-2 text-lg">
        {title}
      </h3>
      <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
        {description}
      </p>
    </div>
  );
}

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const [heroOpacity, setHeroOpacity] = useState(1);
  const { ref: featuresRef, inView: featuresInView } = useInView();
  const { ref: scienceRef, inView: scienceInView } = useInView();
  const { ref: sallySectionRef, inView: sallySectionInView } = useInView();
  const { ref: challengesRef, inView: challengesInView } = useInView();
  const { ref: ctaRef, inView: ctaInView } = useInView();

  useEffect(() => {
    const handleScroll = () => {
      if (heroRef.current) {
        const scrollY = window.scrollY;
        const heroHeight = heroRef.current.offsetHeight;
        const opacity = Math.max(0, 1 - scrollY / (heroHeight * 0.5));
        setHeroOpacity(opacity);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-cream-50 dark:bg-gray-950">
      <Navbar />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 overflow-hidden"
        style={{ opacity: heroOpacity }}
      >
        {/* Background gradients */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-sage-200/30 dark:bg-sage-900/20 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-mint-200/30 dark:bg-mint-900/20 rounded-full blur-3xl" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/70 dark:bg-gray-900/70 backdrop-blur-sm border border-sage-200/50 dark:border-sage-800/50 rounded-full px-4 py-2 text-xs font-medium text-sage-600 dark:text-sage-400 mb-8 shadow-sm">
            <span className="w-1.5 h-1.5 bg-sage-400 rounded-full animate-pulse" />
            Powered by Apple Intelligence
          </div>

          {/* Headline */}
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-gray-50 leading-tight tracking-tight mb-6 text-balance">
            Sally:{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-sage-500 to-mint-400">
              Your Fasting
            </span>{" "}
            Companion
          </h1>

          <p className="text-xl md:text-2xl text-gray-500 dark:text-gray-400 max-w-2xl mx-auto leading-relaxed mb-10 text-balance">
            Science-backed intermittent fasting and sole water challenges with
            an AI companion that lives entirely on your device.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a
              href="#"
              className="flex items-center gap-3 bg-gray-900 dark:bg-gray-100 text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-white rounded-2xl px-7 py-4 font-medium transition-all duration-200 hover:shadow-xl hover:-translate-y-1 active:translate-y-0"
            >
              <svg
                className="w-6 h-6"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
              </svg>
              <div className="text-left">
                <div className="text-xs opacity-70">Download on the</div>
                <div className="text-sm font-semibold">App Store</div>
              </div>
            </a>

            <a
              href="#features"
              className="flex items-center gap-2 text-sage-600 dark:text-sage-400 hover:text-sage-700 dark:hover:text-sage-300 font-medium text-sm transition-colors"
            >
              Learn more
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </a>
          </div>

          {/* iPhone Mockup */}
          <div className="relative mx-auto w-64 md:w-72">
            <div className="relative w-full aspect-[9/19.5] bg-gray-900 dark:bg-gray-800 rounded-[3rem] shadow-2xl overflow-hidden border-4 border-gray-800 dark:border-gray-700">
              {/* Screen content */}
              <div className="absolute inset-0 bg-gradient-to-b from-sage-50 to-cream-50 dark:from-gray-900 dark:to-gray-950 flex flex-col p-4">
                {/* Status bar */}
                <div className="flex justify-between items-center text-xs text-gray-400 mb-4">
                  <span>9:41</span>
                  <div className="flex items-center gap-1">
                    <div className="w-3 h-1.5 bg-gray-400 rounded-sm" />
                    <div className="w-1 h-2 bg-gray-400 rounded-sm" />
                  </div>
                </div>

                {/* App content mockup */}
                <div className="flex-1 flex flex-col items-center justify-center gap-3">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-sage-300 to-mint-300 flex items-center justify-center shadow-lg">
                    <span className="text-white text-2xl font-bold">S</span>
                  </div>
                  <div className="text-center">
                    <div className="text-base font-bold text-gray-800 dark:text-gray-100">
                      16:8 Fast
                    </div>
                    <div className="text-xs text-sage-500 mt-0.5">
                      14h 23m remaining
                    </div>
                  </div>

                  {/* Progress ring placeholder */}
                  <div className="w-28 h-28 rounded-full border-8 border-sage-200 dark:border-sage-900 flex items-center justify-center relative">
                    <div
                      className="absolute inset-0 rounded-full"
                      style={{
                        background:
                          "conic-gradient(#8FAE8B 65%, transparent 65%)",
                        borderRadius: "50%",
                        padding: "8px",
                      }}
                    />
                    <div className="relative z-10 text-center">
                      <div className="text-lg font-bold text-gray-800 dark:text-gray-100">
                        65%
                      </div>
                      <div className="text-xs text-gray-400">progress</div>
                    </div>
                  </div>

                  <div className="w-full mt-2 space-y-1.5">
                    <div className="h-7 rounded-xl bg-sage-100 dark:bg-sage-900/40 flex items-center px-3">
                      <div className="text-xs text-sage-600 dark:text-sage-400 font-medium">
                        Ask Sally...
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Notch */}
              <div className="absolute top-2 left-1/2 -translate-x-1/2 w-24 h-5 bg-gray-900 dark:bg-gray-800 rounded-full" />
            </div>

            {/* Glow effect */}
            <div className="absolute -inset-4 bg-gradient-to-b from-sage-300/20 to-mint-300/20 rounded-[4rem] blur-2xl -z-10" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div
            ref={featuresRef}
            style={{
              opacity: featuresInView ? 1 : 0,
              transform: featuresInView ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
            className="text-center mb-16"
          >
            <div className="inline-block text-xs font-semibold text-sage-500 dark:text-sage-400 uppercase tracking-widest mb-4 bg-sage-50 dark:bg-sage-900/30 px-4 py-2 rounded-full">
              Everything you need
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-50 tracking-tight mb-4">
              Fasting, reimagined.
            </h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Sally combines proven science with intelligent technology to make
              fasting safe, effective, and sustainable.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {features.map((feature, i) => (
              <FeatureCard key={i} {...feature} delay={i * 80} />
            ))}
          </div>
        </div>
      </section>

      {/* Science Section */}
      <section
        id="science"
        className="py-24 px-6 bg-gradient-to-b from-cream-100/50 to-cream-50 dark:from-gray-900/50 dark:to-gray-950"
      >
        <div className="max-w-6xl mx-auto">
          <div
            ref={scienceRef}
            style={{
              opacity: scienceInView ? 1 : 0,
              transform: scienceInView ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
            className="text-center mb-16"
          >
            <div className="inline-block text-xs font-semibold text-sage-500 dark:text-sage-400 uppercase tracking-widest mb-4 bg-sage-50 dark:bg-sage-900/30 px-4 py-2 rounded-full">
              Backed by research
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-50 tracking-tight mb-4">
              Not wellness trends. Science.
            </h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Every feature in Sally is grounded in peer-reviewed research from
              leading journals and Nobel Prize-winning work.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {scienceCards.map((card, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-white/70 dark:bg-gray-900/70 border border-sage-200/40 dark:border-sage-800/30 hover:shadow-lg transition-all duration-300 group"
                style={{
                  opacity: scienceInView ? 1 : 0,
                  transform: scienceInView
                    ? "translateY(0)"
                    : "translateY(24px)",
                  transition: `opacity 0.5s ease ${i * 80}ms, transform 0.5s ease ${i * 80}ms`,
                }}
              >
                <div className="flex items-start gap-3 mb-4">
                  <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sage-100 to-mint-200 dark:from-sage-900/50 dark:to-mint-900/50 flex items-center justify-center flex-shrink-0 mt-0.5">
                    <svg
                      className="w-4 h-4 text-sage-600 dark:text-sage-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900 dark:text-gray-100 text-sm">
                      {card.title}
                    </h3>
                    <p className="text-xs text-sage-500 dark:text-sage-400 mt-0.5">
                      {card.journal}
                    </p>
                  </div>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed italic mb-3">
                  &ldquo;{card.quote}&rdquo;
                </p>
                <p className="text-xs text-gray-400 dark:text-gray-500 font-medium">
                  — {card.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Meet Sally Section */}
      <section id="meet-sally" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div
              ref={sallySectionRef}
              style={{
                opacity: sallySectionInView ? 1 : 0,
                transform: sallySectionInView
                  ? "translateX(0)"
                  : "translateX(-32px)",
                transition: "opacity 0.7s ease, transform 0.7s ease",
              }}
            >
              <div className="inline-block text-xs font-semibold text-sage-500 dark:text-sage-400 uppercase tracking-widest mb-4 bg-sage-50 dark:bg-sage-900/30 px-4 py-2 rounded-full">
                Your AI companion
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-50 tracking-tight mb-6 leading-tight">
                Meet{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-sage-500 to-mint-400">
                  Sally
                </span>
              </h2>
              <p className="text-lg text-gray-500 dark:text-gray-400 leading-relaxed mb-6">
                Sally is your personal AI fasting coach, built on Apple&apos;s
                on-device Foundation Models framework. She understands your
                goals, answers your questions, and keeps you on track — all
                without ever sending your data to the cloud.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  {
                    icon: "🔒",
                    title: "100% Private",
                    text: "Your conversations and health data never leave your device.",
                  },
                  {
                    icon: "🧠",
                    title: "Genuinely Intelligent",
                    text: "Powered by Apple Foundation Models for natural, contextual responses.",
                  },
                  {
                    icon: "⚡",
                    title: "Always Available",
                    text: "No internet required. Sally works offline, anytime.",
                  },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-sage-50 dark:bg-sage-900/30 flex items-center justify-center flex-shrink-0 text-lg">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-gray-100 text-sm mb-0.5">
                        {item.title}
                      </h4>
                      <p className="text-sm text-gray-500 dark:text-gray-400">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Chat mockup */}
            <div
              style={{
                opacity: sallySectionInView ? 1 : 0,
                transform: sallySectionInView
                  ? "translateX(0)"
                  : "translateX(32px)",
                transition:
                  "opacity 0.7s ease 0.15s, transform 0.7s ease 0.15s",
              }}
              className="relative"
            >
              <div className="rounded-3xl bg-white/80 dark:bg-gray-900/80 border border-sage-200/40 dark:border-sage-800/30 shadow-2xl p-6 space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b border-sage-100 dark:border-sage-900/50">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-sage-300 to-mint-300 flex items-center justify-center shadow-md">
                    <span className="text-white font-bold text-sm">S</span>
                  </div>
                  <div>
                    <div className="font-semibold text-gray-900 dark:text-gray-100 text-sm">
                      Sally
                    </div>
                    <div className="text-xs text-sage-500 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 bg-sage-400 rounded-full" />
                      On-device AI
                    </div>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex justify-end">
                    <div className="bg-sage-400 text-white text-sm px-4 py-3 rounded-2xl rounded-tr-sm max-w-xs leading-relaxed">
                      I feel dizzy during my 16:8 fast. Is that normal?
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-sage-300 to-mint-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white font-bold text-xs">S</span>
                    </div>
                    <div className="bg-sage-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm px-4 py-3 rounded-2xl rounded-tl-sm max-w-xs leading-relaxed">
                      Dizziness in early fasting is common and usually related
                      to electrolyte shifts. Research by Haussinger (2020)
                      recommends increasing sodium intake. Have you had your
                      sole water today?
                    </div>
                  </div>

                  <div className="flex justify-end">
                    <div className="bg-sage-400 text-white text-sm px-4 py-3 rounded-2xl rounded-tr-sm max-w-xs leading-relaxed">
                      Not yet! Reminding me is helpful.
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <div className="w-7 h-7 rounded-xl bg-gradient-to-br from-sage-300 to-mint-300 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <span className="text-white font-bold text-xs">S</span>
                    </div>
                    <div className="bg-sage-50 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm px-4 py-3 rounded-2xl rounded-tl-sm max-w-xs leading-relaxed">
                      I&apos;ll send you a reminder in 10 minutes. You&apos;re
                      doing great — 65% through your fast.{" "}
                      <span className="text-sage-500">Keep going!</span>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3 pt-2">
                  <input
                    readOnly
                    value="Ask Sally anything..."
                    className="flex-1 bg-cream-100 dark:bg-gray-800 rounded-2xl px-4 py-3 text-sm text-gray-400 outline-none cursor-default"
                  />
                  <button className="w-10 h-10 rounded-xl bg-sage-400 flex items-center justify-center text-white shadow-sm">
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
                      />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Challenges Section */}
      <section
        id="challenges"
        className="py-24 px-6 bg-gradient-to-b from-cream-50 to-sage-50/30 dark:from-gray-950 dark:to-gray-900/50"
      >
        <div className="max-w-6xl mx-auto">
          <div
            ref={challengesRef}
            style={{
              opacity: challengesInView ? 1 : 0,
              transform: challengesInView ? "translateY(0)" : "translateY(32px)",
              transition: "opacity 0.6s ease, transform 0.6s ease",
            }}
            className="text-center mb-16"
          >
            <div className="inline-block text-xs font-semibold text-sage-500 dark:text-sage-400 uppercase tracking-widest mb-4 bg-sage-50 dark:bg-sage-900/30 px-4 py-2 rounded-full">
              Progressive protocols
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-50 tracking-tight mb-4">
              Your fasting journey.
            </h2>
            <p className="text-lg text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Nine structured protocols take you from your first 12-hour fast to
              an advanced 72-hour cleanse, safely and progressively.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {challenges.map((challenge, i) => (
              <div
                key={i}
                className="rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:-translate-y-1"
                style={{
                  opacity: challengesInView ? 1 : 0,
                  transform: challengesInView
                    ? "translateY(0)"
                    : "translateY(24px)",
                  transition: `opacity 0.5s ease ${i * 100}ms, transform 0.5s ease ${i * 100}ms`,
                }}
              >
                <div
                  className={`p-8 bg-gradient-to-br ${challenge.color} ${challenge.textColor}`}
                >
                  <div className="text-xs font-semibold uppercase tracking-widest opacity-70 mb-2">
                    {challenge.duration}
                  </div>
                  <div className="text-3xl font-bold mb-6">
                    {challenge.level}
                  </div>
                  <div className="space-y-2">
                    {challenge.protocols.map((protocol, j) => (
                      <div key={j} className="flex items-center gap-2">
                        <div className="w-1.5 h-1.5 rounded-full bg-current opacity-60" />
                        <span className="text-sm font-medium">{protocol}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Download CTA Section */}
      <section className="py-24 px-6">
        <div
          ref={ctaRef}
          style={{
            opacity: ctaInView ? 1 : 0,
            transform: ctaInView ? "translateY(0)" : "translateY(32px)",
            transition: "opacity 0.6s ease, transform 0.6s ease",
          }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="rounded-3xl bg-gradient-to-br from-sage-400 to-mint-400 p-12 shadow-2xl text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
            <div className="relative z-10">
              <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center mx-auto mb-6 shadow-inner">
                <span className="text-3xl font-bold">S</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 tracking-tight">
                Start your fasting journey today.
              </h2>
              <p className="text-lg opacity-80 mb-8 max-w-md mx-auto leading-relaxed">
                Free to download. Science-backed protocols. Your data, your
                device, always private.
              </p>
              <a
                href="#"
                className="inline-flex items-center gap-3 bg-white text-gray-900 hover:bg-cream-50 rounded-2xl px-8 py-4 font-semibold transition-all duration-200 hover:shadow-2xl hover:-translate-y-1 active:translate-y-0"
              >
                <svg
                  className="w-6 h-6"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                </svg>
                <div className="text-left">
                  <div className="text-xs opacity-60">Download on the</div>
                  <div className="text-sm font-bold">App Store</div>
                </div>
              </a>
              <div className="mt-6 flex items-center justify-center gap-2 text-sm opacity-60">
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
                iOS 18+ required. Requires device with Apple Intelligence support.
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
