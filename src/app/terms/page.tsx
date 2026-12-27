import { pageMetadata } from "../metadata";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = pageMetadata(
  "/terms",
  "Terms of Use",
  "Sally App Terms of Use. Please read these terms carefully before using the Sally fasting app."
);

export default function TermsOfUse() {
  return (
    <div className="min-h-screen bg-cream-50 dark:bg-gray-950">
      <Navbar />

      <main className="pt-28 pb-24 px-6">
        <div className="max-w-3xl mx-auto">
          <div className="mb-12">
            <Link
              href="/"
              className="text-sm text-sage-700 dark:text-sage-300 hover:underline flex items-center gap-1 mb-6 transition-colors"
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
            <div className="inline-block text-xs font-semibold text-sage-700 dark:text-sage-300 uppercase tracking-widest mb-4 bg-sage-50 dark:bg-sage-900/30 px-4 py-2 rounded-full">
              Legal
            </div>
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-gray-50 tracking-tight mb-4">
              Terms of Use
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-base">
              Effective Date: March 1, 2026 &middot; Last Updated: March 1, 2026
            </p>
          </div>

          {/* Medical Disclaimer - Prominent */}
          <div className="p-6 rounded-2xl bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-800/30 mb-10">
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">⚠️</span>
              <div>
                <h2 className="font-bold text-amber-800 dark:text-amber-400 mb-2">
                  Important Medical Disclaimer
                </h2>
                <p className="text-sm text-amber-700 dark:text-amber-500 leading-relaxed">
                  <strong>Sally is not a medical device and is not a substitute
                  for professional medical advice, diagnosis, or treatment.</strong>{" "}
                  The information provided by Sally, including content from the
                  Sally AI assistant, is for general informational and wellness
                  purposes only. Always seek the advice of your physician or
                  other qualified health provider with any questions you may have
                  regarding a medical condition or before undertaking any diet,
                  fasting, or wellness program. Never disregard professional
                  medical advice or delay in seeking it because of something you
                  read in or through this app.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-10 text-sm">
            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                1. Acceptance of Terms
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                By downloading, installing, or using Sally: Your Fasting
                Companion (&ldquo;the App&rdquo;), you agree to be bound by
                these Terms of Use. If you do not agree to these terms, please
                do not use the App. These Terms constitute a legally binding
                agreement between you and Sally App.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                2. Age Requirements
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                You must be at least 17 years of age to use Sally. If you are
                between 17 and 18 years of age, you should use the App only
                with the knowledge and consent of a parent or guardian. Fasting
                is not recommended for children or adolescents without explicit
                medical supervision and guidance.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                By using the App, you represent and warrant that you meet the
                minimum age requirement.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                3. Description of Service
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Sally is an iOS application that provides:
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 leading-relaxed space-y-1">
                <li>Intermittent fasting tracking and protocol guidance</li>
                <li>Sole water intake tracking and scheduling</li>
                <li>
                  An on-device AI wellness assistant (Sally AI) powered by
                  Apple Foundation Models
                </li>
                <li>Science-backed educational content about fasting</li>
                <li>Configurable reminders and notifications</li>
              </ul>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-4">
                All App functionality operates locally on your device. Sally App
                does not operate cloud servers for storing user health data.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                4. Health and Safety
              </h2>
              <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mb-2">
                4.1 Contraindications
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Fasting may be dangerous or contraindicated for individuals who:
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 leading-relaxed space-y-1 mb-4">
                <li>Are pregnant or breastfeeding</li>
                <li>Have or have had an eating disorder</li>
                <li>Have type 1 or type 2 diabetes</li>
                <li>Have cardiovascular disease or a history of heart problems</li>
                <li>Are underweight or have nutritional deficiencies</li>
                <li>Are taking medications that require food intake</li>
                <li>Have a history of hypoglycemia</li>
                <li>
                  Are under 18 years of age (without medical supervision)
                </li>
              </ul>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                This list is not exhaustive. Consult your healthcare provider
                before beginning any fasting program.
              </p>

              <h3 className="text-base font-semibold text-gray-900 dark:text-gray-100 mt-6 mb-2">
                4.2 User Responsibility
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                You assume full responsibility for your use of the App and any
                fasting activities you undertake. Sally App is not responsible
                for any health outcomes resulting from your use of the App. If
                you experience adverse symptoms during fasting — including severe
                dizziness, chest pain, difficulty breathing, confusion, or
                fainting — stop your fast immediately and seek medical attention.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                5. Sally AI Disclaimer
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                The Sally AI assistant is a general-purpose wellness companion
                powered by Apple Foundation Models. Responses from Sally AI:
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 leading-relaxed space-y-1">
                <li>Are not medical advice</li>
                <li>
                  May not be accurate, complete, or applicable to your
                  individual situation
                </li>
                <li>Should not replace consultation with healthcare professionals</li>
                <li>
                  Are generated by an AI model and may occasionally contain
                  errors
                </li>
              </ul>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mt-4">
                You should independently verify any health information before
                acting on it. Sally App is not liable for decisions made based
                on Sally AI responses.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                6. Intellectual Property
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                The App, including its interface, design, code, content,
                branding, scientific content, and Sally AI system prompt and
                behavior, is the intellectual property of Sally App and is
                protected by copyright, trademark, and other intellectual
                property laws.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                You are granted a limited, non-exclusive, non-transferable,
                revocable license to use the App for your personal,
                non-commercial purposes. You may not: copy, modify, distribute,
                sell, or reverse engineer any part of the App; remove any
                proprietary notices; or use the App for any commercial purpose
                without our express written consent.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                7. Limitation of Liability
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                To the maximum extent permitted by applicable law, Sally App
                and its developers shall not be liable for any indirect,
                incidental, special, consequential, or punitive damages,
                including but not limited to loss of profits, data, use, or
                goodwill, or other intangible losses, resulting from your use
                of or inability to use the App. Sally App&apos;s total liability
                to you for all claims shall not exceed the amount you paid for
                the App (if any) in the twelve months prior to the claim.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                8. Governing Law
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                These Terms shall be governed by and construed in accordance
                with the laws of the United States and the State of California,
                without regard to its conflict of law provisions.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                9. Changes to Terms
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                We reserve the right to update these Terms at any time. We will
                notify you of material changes by updating the &ldquo;Last
                Updated&rdquo; date and, where appropriate, through an in-app
                notice. Continued use of the App after such changes constitutes
                your acceptance of the new Terms.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                10. Contact
              </h2>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-4">
                Questions about these Terms? Contact us at:
              </p>
              <div className="p-5 rounded-2xl bg-white dark:bg-gray-900 border border-sage-200/40 dark:border-sage-800/30">
                <p className="text-sm text-gray-600 dark:text-gray-400 m-0">
                  <strong className="text-gray-900 dark:text-gray-100">Sally App</strong>
                  <br />
                  Email:{" "}
                  <a
                    href="mailto:bedr10_capacitacion@hotmail.com"
                    className="text-sage-700 dark:text-sage-300 underline underline-offset-2"
                  >
                    bedr10_capacitacion@hotmail.com
                  </a>
                  <br />
                  <Link
                    href="/support"
                    className="text-sage-700 dark:text-sage-300 underline underline-offset-2"
                  >
                    Support Center
                  </Link>
                </p>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
