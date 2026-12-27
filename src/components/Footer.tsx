import Link from "next/link";
import { APP_STORE_URL } from "@/lib/appStore";

export default function Footer() {
  return (
    <footer className="bg-cream-100 dark:bg-gray-950 border-t border-sage-200/40 dark:border-sage-900/40">
      <div className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-sage-400 to-mint-300 flex items-center justify-center shadow-sm">
                <span aria-hidden="true" className="text-gray-900 text-sm font-bold">S</span>
              </div>
              <span className="font-semibold text-gray-900 dark:text-gray-100 tracking-tight">
                Sally
              </span>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed max-w-xs">
              Your science-backed fasting companion. Private, personal, and
              powered by Apple Intelligence.
            </p>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4 uppercase tracking-wider">
              App
            </h2>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <a href="/#features" className="hover:text-sage-700 dark:hover:text-sage-300 transition-colors">
                  Features
                </a>
              </li>
              <li>
                <a href="/#science" className="hover:text-sage-700 dark:hover:text-sage-300 transition-colors">
                  Science
                </a>
              </li>
              <li>
                <a href="/#meet-sally" className="hover:text-sage-700 dark:hover:text-sage-300 transition-colors">
                  Meet Sally AI
                </a>
              </li>
              <li>
                <a
                  href={APP_STORE_URL}
                  target="_blank"
                  rel="noopener"
                  className="hover:text-sage-700 dark:hover:text-sage-300 transition-colors"
                >
                  Download on App Store
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-4 uppercase tracking-wider">
              Legal & Support
            </h2>
            <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-400">
              <li>
                <Link href="/privacy" className="hover:text-sage-700 dark:hover:text-sage-300 transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-sage-700 dark:hover:text-sage-300 transition-colors">
                  Terms of Use
                </Link>
              </li>
              <li>
                <Link href="/support" className="hover:text-sage-700 dark:hover:text-sage-300 transition-colors">
                  Support
                </Link>
              </li>
              <li>
                <a
                  href="mailto:bedr10_capacitacion@hotmail.com"
                  className="hover:text-sage-700 dark:hover:text-sage-300 transition-colors"
                >
                  Contact Us
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-sage-200/40 dark:border-sage-900/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600 dark:text-gray-400">
            &copy; 2026 Sally App. All rights reserved.
          </p>
          <p className="text-xs text-gray-600 dark:text-gray-400">
            Not a substitute for professional medical advice.
          </p>
        </div>
      </div>
    </footer>
  );
}
