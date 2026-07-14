"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLanguage } from "@/lib/i18n/LanguageContext";
import { QUESTIONS } from "@/lib/data/questions";
import { Answers } from "@/lib/scoring";
import { saveAnswers } from "@/lib/store";

const SCALE = [1, 2, 3, 4, 5];

export default function TestPage() {
  const { t, tx, dir } = useLanguage();
  const router = useRouter();
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [error, setError] = useState(false);

  const total = QUESTIONS.length;
  const question = QUESTIONS[index];
  const current = answers[question.id];
  const progress = Math.round(((index + (current ? 1 : 0)) / total) * 100);

  function choose(value: number) {
    setAnswers((prev) => ({ ...prev, [question.id]: value }));
    setError(false);
  }

  function next() {
    if (!current) {
      setError(true);
      return;
    }
    if (index === total - 1) {
      saveAnswers(answers);
      router.push("/results");
      return;
    }
    setIndex((i) => i + 1);
  }

  function prev() {
    setError(false);
    setIndex((i) => Math.max(0, i - 1));
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12">
      <h1 className="text-center text-2xl font-extrabold text-triqi-navy">{t("test.title")}</h1>
      <p className="mx-auto mt-2 max-w-lg text-center text-sm text-triqi-navy/70">{t("test.intro")}</p>

      {/* Progress */}
      <div className="mt-8">
        <div className="mb-2 flex items-center justify-between text-xs font-semibold text-triqi-navy/60">
          <span>{t("test.progress", { current: index + 1, total })}</span>
          <span>{progress}%</span>
        </div>
        <div className="h-2.5 w-full overflow-hidden rounded-full bg-triqi-cream-200">
          <div
            className="h-full rounded-full bg-gold-flow transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Question */}
      <div className="card mt-6 p-6 sm:p-8">
        <p className="min-h-[3.5rem] text-center text-xl font-bold leading-relaxed text-triqi-navy">
          {tx(question.text)}
        </p>

        <div className="mt-6 space-y-2.5">
          {SCALE.map((value) => {
            const selected = current === value;
            return (
              <button
                key={value}
                onClick={() => choose(value)}
                className={`flex w-full items-center gap-3 rounded-2xl border px-4 py-3 text-start transition-all ${
                  selected
                    ? "border-triqi-gold bg-triqi-navy text-white shadow-soft"
                    : "border-triqi-cream-200 bg-white text-triqi-navy hover:border-triqi-navy/40 hover:bg-triqi-cream/50"
                }`}
              >
                <span
                  className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${
                    selected ? "border-white" : "border-triqi-navy/40"
                  }`}
                >
                  {value}
                </span>
                <span className="font-semibold">{t(`scale.${value}`)}</span>
              </button>
            );
          })}
        </div>

        {error && <p className="mt-4 text-center text-sm font-semibold text-triqi-gold-dark">{t("test.answerRequired")}</p>}
      </div>

      {/* Navigation */}
      <div className="mt-6 flex items-center justify-between gap-3">
        <button
          onClick={prev}
          disabled={index === 0}
          className="btn-ghost disabled:cursor-not-allowed disabled:opacity-40"
        >
          {dir === "rtl" ? "→" : "←"} {t("test.prev")}
        </button>
        <button onClick={next} className="btn-primary">
          {index === total - 1 ? t("test.finish") : t("test.next")} {dir === "rtl" ? "←" : "→"}
        </button>
      </div>
    </div>
  );
}
