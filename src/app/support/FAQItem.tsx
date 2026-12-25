"use client";

import { useState } from "react";

export default function FAQItem({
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
        aria-expanded={open}
        aria-controls={`answer-${index}`}
        onClick={() => setOpen(!open)}
        className="w-full text-left py-5 flex items-center justify-between gap-4 group"
      >
        <span className="font-medium text-gray-900 dark:text-gray-100 group-hover:text-sage-600 dark:group-hover:text-sage-400 transition-colors text-sm md:text-base">
          {question}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 rounded-full border border-sage-300 dark:border-sage-700 flex items-center justify-center text-sage-700 dark:text-sage-300 transition-transform duration-200 ${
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
      <div
        id={`answer-${index}`}
        hidden={!open}
        className="pb-5 text-sm text-gray-600 dark:text-gray-400 leading-relaxed whitespace-pre-line"
      >
        {answer}
      </div>
    </div>
  );
}
