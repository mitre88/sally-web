import { pageMetadata } from "../metadata";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = pageMetadata(
  "/privacy",
  "Privacy Policy",
  "Sally App Privacy Policy. We are committed to protecting your privacy. Your health data stays on your device — always."
);

export default function PrivacyPolicy() {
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
              Privacy Policy
            </h1>
            <p className="text-gray-600 dark:text-gray-400 text-base">
              Effective Date: March 1, 2026 &middot; Last Updated: March 1, 2026
            </p>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none space-y-10">
            <div className="p-6 rounded-2xl bg-sage-50 dark:bg-sage-900/20 border border-sage-200/50 dark:border-sage-800/30">
              <h2 className="text-xl font-bold text-gray-900 dark:text-gray-100 mb-3 mt-0">
                Our Commitment to Your Privacy
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed m-0">
                Sally is built with privacy as a core design principle, not an
                afterthought. <strong>All of your health data, fasting logs,
                and AI conversations are stored exclusively on your device.</strong>{" "}
                We do not operate servers that receive your personal health
                information. We do not sell your data. We do not track you.
              </p>
            </div>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                1. Information We Collect
              </h2>

              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                1.1 Data Stored Locally on Your Device
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                The following data is stored exclusively on your device using
                Apple&apos;s SwiftData framework and is never transmitted to any
                server:
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 text-sm leading-relaxed space-y-1 mb-6">
                <li>Fasting session start and end times</li>
                <li>Fasting protocol selection and progress</li>
                <li>Sole water intake logs</li>
                <li>Conversation history with Sally AI</li>
                <li>Notification preferences and schedule settings</li>
                <li>App preferences and language settings</li>
              </ul>

              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3">
                1.2 Data We Do NOT Collect
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                Sally does not collect, store, or transmit:
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 text-sm leading-relaxed space-y-1">
                <li>Your name, email address, or contact information</li>
                <li>Device identifiers or advertising IDs</li>
                <li>Location data</li>
                <li>Usage analytics or behavioral tracking data</li>
                <li>Health data to Apple Health (unless you explicitly enable sync)</li>
                <li>Crash reports or diagnostic data to third parties</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                2. Sally AI (Foundation Models)
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                Sally&apos;s AI assistant is powered exclusively by{" "}
                <strong>Apple Foundation Models</strong>, which runs entirely
                on-device. This means:
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 text-sm leading-relaxed space-y-1 mb-4">
                <li>
                  All AI processing happens locally on your iPhone using the
                  Neural Engine
                </li>
                <li>
                  Your questions and Sally&apos;s responses are never sent to
                  external AI servers
                </li>
                <li>No API calls are made to OpenAI, Anthropic, Google, or any other AI provider</li>
                <li>
                  Conversation history is stored in your device&apos;s local
                  database
                </li>
              </ul>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Apple&apos;s on-device Foundation Models framework is governed
                by Apple&apos;s own privacy practices. For more information, see{" "}
                <a
                  href="https://www.apple.com/legal/privacy/"
                  className="text-sage-700 dark:text-sage-300 underline underline-offset-2"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Apple&apos;s Privacy Policy
                </a>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                3. No Third-Party Analytics
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Sally does not integrate any third-party analytics SDKs. We do
                not use Google Analytics, Firebase Analytics, Mixpanel, Amplitude,
                or any similar services. The only analytics available to us are
                the aggregate, anonymized metrics provided by Apple through App
                Store Connect, which are governed by Apple&apos;s privacy practices.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                4. No User Accounts
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Sally does not require you to create an account. There is no
                registration process, no email verification, and no server-side
                user profile. Because there is no account system, there is no
                password to forget and no account to delete — your data simply
                lives on your device.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                5. iCloud Sync (Optional)
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                If you have iCloud enabled on your device, SwiftData may sync
                your fasting data across your own Apple devices through
                CloudKit. This sync is encrypted end-to-end by Apple and is
                controlled by your iCloud settings. Sally does not have access
                to your iCloud data beyond what is necessary to provide sync
                functionality. You can disable iCloud sync at any time through
                your device settings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                6. Notifications
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Fasting reminders and motivational notifications are scheduled
                and delivered entirely on-device using iOS local notifications.
                No notification content is sent through our servers. You can
                disable notifications at any time through iOS Settings.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                7. Data Deletion
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                Because all data is stored locally on your device, you have
                complete control over your data:
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 text-sm leading-relaxed space-y-1">
                <li>Delete specific fasting logs within the app</li>
                <li>Clear all app data by deleting Sally from your device</li>
                <li>Disable iCloud sync to prevent cross-device data sharing</li>
              </ul>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mt-4">
                Since we do not store any data on our servers, there is no
                server-side data to request deletion of.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                8. Children&apos;s Privacy
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Sally is not directed to children under 13 years of age. We do
                not knowingly collect personal information from children. If you
                are a parent or guardian and believe your child has provided us
                with personal information, please contact us and we will address
                the situation promptly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                9. GDPR Compliance (European Users)
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                For users in the European Economic Area, because Sally does not
                collect personal data on our servers, most GDPR obligations do
                not apply to Sally App as a data controller. However, we are
                committed to GDPR principles:
              </p>
              <ul className="list-disc list-inside text-gray-600 dark:text-gray-400 text-sm leading-relaxed space-y-1">
                <li>
                  <strong>Data Minimization:</strong> We collect the minimum
                  data necessary for the app to function
                </li>
                <li>
                  <strong>Purpose Limitation:</strong> Data is used only to
                  provide the fasting tracking service
                </li>
                <li>
                  <strong>Storage Limitation:</strong> Data is stored locally
                  under your control
                </li>
                <li>
                  <strong>Integrity and Confidentiality:</strong> Apple&apos;s
                  security frameworks protect your data at rest
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                10. CCPA Compliance (California Users)
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                Sally does not sell personal information, as defined under the
                California Consumer Privacy Act. Since we do not collect
                personal information through our app beyond local device storage,
                the CCPA rights of access, deletion, and opt-out of sale are
                inherently satisfied by the nature of our privacy-first
                architecture.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                11. Changes to This Policy
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                We may update this Privacy Policy from time to time to reflect
                changes in the app&apos;s functionality or legal requirements.
                We will notify you of any material changes by updating the
                &ldquo;Last Updated&rdquo; date at the top of this page and, where
                appropriate, through an in-app notice.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-4">
                12. Contact Us
              </h2>
              <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-4">
                If you have questions or concerns about this Privacy Policy or
                our data practices, please contact us:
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
                  Support:{" "}
                  <Link
                    href="/support"
                    className="text-sage-700 dark:text-sage-300 underline underline-offset-2"
                  >
                    sallyapp.io/support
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
