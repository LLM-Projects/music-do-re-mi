"use client";
// components/lesson-popup.tsx
// HOMEPAGE POP-UP that invites families to request a trial lesson.
// - Appears a few seconds after the page loads.
// - Can be closed with the X, the "Maybe later" link, the Escape key, or by
//   clicking outside the box. Once closed it stays closed for the rest of that 
//   browser visit (it can show again on a later visit).
// - The main button goes to the same place as the "Learn about Lessons" buttons:
//   facultyData.lessons.requestLink in data/faculty.ts (the Contact page now;
//   paste your Google Form link there later and this button follows automatically).
// All wording lives in data/home.ts (homeData.lessonPopup). Set `enabled: false`
// there to switch the pop-up off.

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { homeData } from "@/data/home";
import { facultyData } from "@/data/faculty";

const STORAGE_KEY = "lesson-popup-dismissed";

export default function LessonPopup() {
  const config = homeData.lessonPopup;
  const [isOpen, setIsOpen] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);

  // Open after the delay, unless it is switched off or was already closed this visit.
  useEffect(() => {
    if (!config.enabled) return;
    try {
      if (sessionStorage.getItem(STORAGE_KEY)) return;
    } catch {
      // Storage can be blocked (private mode); the pop-up then simply shows once per page load.
    }
    const timer = setTimeout(() => setIsOpen(true), config.delay);
    return () => clearTimeout(timer);
  }, [config.enabled, config.delay]);

  const close = () => {
    setIsOpen(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* ignore */
    }
  };

  // Escape closes; focus moves into the pop-up for keyboard and screen-reader users.
  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isOpen]);

  if (!config.enabled || !isOpen) return null;

  // Reuse the facts from the Lessons section so the numbers are only written once.
  const lessonFacts = facultyData.lessons.details.filter((d) =>
    config.showDetails.includes(d.label)
  );

  // Where "request" goes: Contact page for now, Google Form later (data/faculty.ts).
  const requestLink = facultyData.lessons.requestLink;
  const isExternal = requestLink.startsWith("http");

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 animate-fade-in"
      onClick={close}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="lesson-popup-title"
        className="relative w-full max-w-md overflow-hidden rounded-lg bg-background shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          ref={closeRef}
          type="button"
          aria-label="Close"
          onClick={close}
          className="absolute right-2 top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-background/80 backdrop-blur hover:bg-background"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="bg-gradient-to-r from-rose-500 to-rose-400 px-6 py-5 text-white">
          <h2
            id="lesson-popup-title"
            className="pr-8 text-center text-xl font-bold"
          >
            {config.title}
          </h2>
        </div>

        <div className="space-y-4 p-6">
          <p className="text-center text-muted-foreground">
            {config.description}
          </p>

          {lessonFacts.length > 0 && (
            <ul className="space-y-1 rounded-md bg-rose-50 p-4 text-sm dark:bg-rose-950/20">
              {lessonFacts.map((fact) => (
                <li key={fact.label}>
                  <span className="font-semibold">{fact.label}:</span>{" "}
                  {fact.text}
                </li>
              ))}
            </ul>
          )}

          <div className="flex flex-col gap-3">
            <Button asChild size="lg" className="w-full">
              {isExternal ? (
                <a
                  href={requestLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={close}
                >
                  {config.buttonText}
                </a>
              ) : (
                <Link href={requestLink} onClick={close}>
                  {config.buttonText}
                </Link>
              )}
            </Button>
            <div className="flex items-center justify-between text-sm">
              <Link
                href="/faculty#lessons"
                onClick={close}
                className="text-primary underline-offset-4 hover:underline"
              >
                {config.detailsLinkText}
              </Link>
              <button
                type="button"
                onClick={close}
                className="text-muted-foreground underline-offset-4 hover:underline"
              >
                Maybe later
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
