"use client";

import type { Metadata } from "next";
import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const faqs = [
  {
    question: "Is my data private?",
    answer:
      "Yes, absolutely. Sally stores all of your data — fasting logs, sole water intake, and AI conversations — exclusively on your device using SwiftData. No data is ever sent to our servers or any third-party service. The Sally AI assistant runs entirely on-device using Apple Foundation Models, so even your conversations with Sally never leave your iPhone.",
  },
  {
    question: "What fasting protocols are available?",
    answer:
      "Sally includes 9 structured fasting protocols across three levels:\n\nBeginner: 12:12 Daily Fast, 14:10 Extended Fast, Sole Water Introduction\nIntermediate: 16:8 Classic (most popular), 18:6 Extended, 24-Hour One Meal A Day (OMAD)\nAdvanced: 36-Hour Extended Fast, 48-Hour Cleanse, 72-Hour Deep Fast\n\nEach protocol includes science-backed guidance and customizable notification schedules.",
  },
  {
    question: "How does Sally AI work?",
    answer:
      "Sally uses Apple's Foundation Models framework — the same on-device AI technology that powers Apple Intelligence features like Writing Tools and Siri improvements. The model runs directly on your iPhone's Neural Engine, which means all processing is local. There are no cloud API calls, no external AI servers, and no data transmission. Sally can answer questions about fasting, explain the science behind recommendations, and provide personalized encouragement based on your current progress.",
  },
  {
    question: "What is sole water and why is it important?",
    answer:
      "Sole water (pronounced 'so-lay') is a saturated solution of himalayan pink salt in water. Research by Haussinger et al. (Journal of Clinical Investigation, 2020) demonstrates that structured mineral supplementation during fasting helps prevent electrolyte depletion, supports cellular hydration, and reduces common fasting symptoms like fatigue, headaches, and dizziness.\n\nSally's Sole Water Protocol provides a structured daily intake schedule with timing recommendations based on your active fasting protocol.",
  },
  {
    question: "How do notifications work?",
    answer:
      "All notifications are scheduled locally on your device — no server is involved. You can configure:\n\n• Fasting start and end reminders\n• Hourly progress check-ins\n• Sole water intake reminders\n• Motivational messages with embedded scientific citations\n• Morning and evening ritual prompts\n\nEvery notification includes a brief, accessible explanation of the relevant science. You can customize or disable any notification type in Settings within the app, or through iOS Settings > Notifications > Sally.",
  },
  {
    question: "What languages are supported?",
    answer:
      "Sally is fully localized in English, Spanish (Español), and French (Français). This includes all app interface text, notifications, and Sally AI responses. Language selection follows your iOS system language preference automatically, and can be overridden in app settings.",
  },
  {
    question: "Is Sally a substitute for medical advice?",
    answer:
      "No. Sally is an educational and tracking tool, not a medical application. The information provided by Sally and its AI assistant is for general wellness purposes only and is not a substitute for professional medical advice, diagnosis, or treatment.\n\nAlways consult your physician before starting any fasting program, especially if you have diabetes, cardiovascular conditions, eating disorder history, are pregnant or breastfeeding, take medications, or have any other medical conditions. Extended fasting protocols should only be undertaken under medical supervision.",
  },
  {
    question: "What iOS version is required?",
    answer:
      "Sally requires iOS 18.0 or later. The Sally AI assistant (Foundation Models feature) requires a device that supports Apple Intelligence — currently iPhone 15 Pro, iPhone 15 Pro Max, and iPhone 16 series or later. Core fasting tracking and sole water features are available on all supported iOS 18 devices.",
  },
  {
    question: "How do I delete my data?",
    answer:
      "Since all data is stored locally on your device, you have full control:\n\n• Delete specific fasting sessions from within the app\n• Go to Settings > Clear All Data to wipe the entire app database\n• Uninstall Sally from your iPhone to remove all local data\n\nSince we don't store any data on servers, there is no account to delete or server-side data to request removal of.",
  },
  {
    question: "Can I sync data between my iPhone and iPad?",
    answer:
      "If you have iCloud enabled and are signed into the same Apple ID on both devices, SwiftData will automatically sync your fasting data through Apple's CloudKit infrastructure using end-to-end encryption. This is governed by your iCloud settings and Apple's privacy practices. You can disable iCloud sync through iOS Settings.",
  },
];

function FAQItem({
  question,
  answer,
  index,
}: {
  question: string;
  answer: string;
  index: number;
}) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div className="border-b border-sage-100 dark:border-sage-900/50 last:border-0">
      <button
        onClick={() => setOpen(!open)}
        className="w-full text-left py-5 flex items-center justify-between gap-4 group"
      >
        <span className="font-medium text-gray-900 dark:text-gray-100 group-hover:text-sage-600 dark:group-hover:text-sage-400 transition-colors text-sm md:text-base">
          {question}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 rounded-full border border-sage-300 dark:border-sage-700 flex items-center justify-center text-sage-500 transition-transform duration-200 ${
            open ? "rotate-45" : ""
          }`}
        >
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2.5}
              d="M12 5v14M5 12h14"
            />
          </svg>
        </span>
      </button>
      {open && (
        <div className="pb-5 text-sm text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line">
          {answer}
        </div>
      )}
    </div>
  );
}

export default function SupportPage() {
  return (
    <div className="min-h-screen bg-cream-50 dark:bg-gray-950">
      <Navbar />

      <main className="pt-28 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <Link
              href="/"
              className="text-sm text-sage-500 hover:text-sage-600 flex items-center gap-1 mb-6 transition-colors"
            >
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
                  d="M15 19l-7-7 7-7"
                />
              </svg>
              Back to Home
            </Link>
            <div className="inline-block text-xs font-semibold text-sage-500 uppercase tracking-widest mb-4 bg-sage-50 dark:bg-sage-900/30 px-4 py-2 rounded-full">
              Help Center
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-50 tracking-tight mb-4">
              Support
            </h1>
            <p className="text-gray-500 dark:text-gray-400 text-lg">
              Find answers to common questions or get in touch with us.
            </p>
          </div>

          {/* Quick Contact Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-16">
            <a
              href="mailto:support@sallyapp.io"
              className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-sage-200/40 dark:border-sage-800/30 hover:border-sage-300 dark:hover:border-sage-700 hover:shadow-lg transition-all duration-300 group"
            >
              <div className="text-2xl mb-3">✉️</div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1 group-hover:text-sage-600 dark:group-hover:text-sage-400 transition-colors">
                Email Support
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                support@sallyapp.io
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                We typically respond within 24 hours
              </p>
            </a>

            <div className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-sage-200/40 dark:border-sage-800/30">
              <div className="text-2xl mb-3">📱</div>
              <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                App Version
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Sally 1.0
              </p>
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">
                Requires iOS 18.0+ &middot; Apple Intelligence for Sally AI
              </p>
            </div>
          </div>

          {/* FAQ Section */}
          <div className="mb-16">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-50 mb-8">
              Frequently Asked Questions
            </h2>
            <div className="rounded-2xl bg-white dark:bg-gray-900 border border-sage-200/40 dark:border-sage-800/30 px-6 divide-y-0">
              {faqs.map((faq, i) => (
                <FAQItem
                  key={i}
                  question={faq.question}
                  answer={faq.answer}
                  index={i}
                />
              ))}
            </div>
          </div>

          {/* Bug Report Section */}
          <div className="p-8 rounded-2xl bg-white dark:bg-gray-900 border border-sage-200/40 dark:border-sage-800/30 mb-8">
            <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              Report a Bug
            </h2>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
              Found something that isn&apos;t working as expected? Please help
              us improve Sally by sending a bug report.
            </p>
            <div className="space-y-3 text-sm text-gray-600 dark:text-gray-400">
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-sage-100 dark:bg-sage-900/50 flex items-center justify-center text-xs font-bold text-sage-600 dark:text-sage-400">
                  1
                </span>
                <span>
                  Take a screenshot of the issue if possible (iOS: side button + volume up)
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-sage-100 dark:bg-sage-900/50 flex items-center justify-center text-xs font-bold text-sage-600 dark:text-sage-400">
                  2
                </span>
                <span>
                  Note your iOS version (Settings → General → About) and Sally version
                </span>
              </div>
              <div className="flex items-start gap-3">
                <span className="flex-shrink-0 w-5 h-5 rounded-full bg-sage-100 dark:bg-sage-900/50 flex items-center justify-center text-xs font-bold text-sage-600 dark:text-sage-400">
                  3
                </span>
                <span>
                  Email us at{" "}
                  <a
                    href="mailto:bugs@sallyapp.io"
                    className="text-sage-500 hover:text-sage-600 transition-colors"
                  >
                    bugs@sallyapp.io
                  </a>{" "}
                  with the subject &ldquo;Bug Report&rdquo; and a description of
                  what happened
                </span>
              </div>
            </div>
          </div>

          {/* Medical Disclaimer */}
          <div className="p-6 rounded-2xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200/50 dark:border-amber-800/30">
            <div className="flex items-start gap-3">
              <span className="text-xl flex-shrink-0 mt-0.5">⚠️</span>
              <div>
                <h3 className="font-semibold text-amber-800 dark:text-amber-400 mb-2 text-sm">
                  Medical Disclaimer
                </h3>
                <p className="text-xs text-amber-700 dark:text-amber-500 leading-relaxed">
                  Sally is not a medical device and is not intended to diagnose,
                  treat, cure, or prevent any disease or health condition.
                  Content provided by the app and Sally AI is for informational
                  purposes only. Always consult a qualified healthcare provider
                  before beginning any fasting program, particularly if you have
                  existing health conditions.
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
