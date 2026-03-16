"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 dark:bg-gray-950/80 backdrop-blur-xl border-b border-sage-200/30 dark:border-sage-800/30 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sage-400 to-mint-300 flex items-center justify-center shadow-sm group-hover:shadow-md transition-shadow">
            <span className="text-white text-sm font-bold">S</span>
          </div>
          <span className="font-semibold text-gray-900 dark:text-gray-100 tracking-tight">
            Sally
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8 text-sm text-gray-600 dark:text-gray-400">
          <Link
            href="#features"
            className="hover:text-sage-500 transition-colors"
          >
            Features
          </Link>
          <Link
            href="#science"
            className="hover:text-sage-500 transition-colors"
          >
            Science
          </Link>
          <Link
            href="#meet-sally"
            className="hover:text-sage-500 transition-colors"
          >
            Meet Sally
          </Link>
          <Link
            href="/support"
            className="hover:text-sage-500 transition-colors"
          >
            Support
          </Link>
        </div>

        <a
          href="#"
          className="bg-sage-400 hover:bg-sage-500 text-white text-sm font-medium px-5 py-2.5 rounded-full transition-all duration-200 hover:shadow-md hover:-translate-y-px active:translate-y-0"
        >
          Download
        </a>
      </div>
    </nav>
  );
}
