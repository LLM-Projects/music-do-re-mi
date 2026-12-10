"use client";
// components/special-offer-popup.tsx
// A centered announcement pop-up (used on the News page for events).
// It opens after `delay` ms and can be closed with the X button.

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export interface SpecialOfferPopupProps {
  title: string; // coloured header text
  details: string; // big line, e.g. the event date
  description: string; // paragraph under the date
  buttonText: string;
  buttonLink: string; // where the button goes ("#events" scrolls on the same page)
  footnote?: string; // small grey text at the bottom
  delay?: number; // ms before the pop-up appears
  defaultOpen?: boolean; // true = show immediately, no delay
  // NEW: ISO date/time after which the pop-up never shows again, e.g.
  // "2026-11-23T00:00:00-05:00". Stops an expired event from staying up forever.
  expiresAt?: string;
}

export default function SpecialOfferPopup({
  title,
  details,
  description,
  buttonText,
  buttonLink,
  footnote,
  delay = 2500,
  defaultOpen = false,
  expiresAt,
}: SpecialOfferPopupProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  // Open the pop-up after the delay (unless it has expired).
  useEffect(() => {
    // Checked in the browser so it uses the visitor's real "now"
    // (a static site is built once, so build-time checks would go stale).
    if (expiresAt && Date.now() >= new Date(expiresAt).getTime()) {
      setIsOpen(false);
      return;
    }
    if (defaultOpen) return;

    const timer = setTimeout(() => {
      setIsOpen(true);
    }, delay);

    return () => clearTimeout(timer); // cancel if the page is left early
  }, [delay, defaultOpen, expiresAt]);

  if (!isOpen) return null;

  return (
    // Dark full-screen overlay
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 animate-fade-in">
      <Card className="relative w-full max-w-md overflow-hidden">
        {/* Close button. FIX: added aria-label so screen readers announce it */}
        <Button
          variant="ghost"
          size="icon"
          aria-label="Close announcement"
          onClick={() => setIsOpen(false)}
          className="absolute right-2 top-2 z-10 h-8 w-8 rounded-full bg-background/80 backdrop-blur"
        >
          <X className="h-4 w-4" />
        </Button>

        <CardHeader className="bg-gradient-to-r from-rose-500 to-rose-400 text-white">
          <CardTitle className="text-center">{title}</CardTitle>
        </CardHeader>

        <CardContent className="space-y-4 p-6 pt-8">
          <div className="text-center text-2xl font-bold">{details}</div>

          <p className="text-center">{description}</p>

          <div className="flex justify-center">
            <div className="relative">
              {/* Glowing, pulsing halo behind the button */}
              <div className="absolute -inset-1 rounded-lg bg-gradient-to-r from-rose-400 via-fuchsia-500 to-indigo-500 opacity-75 blur-sm animate-pulse" />

              {/* FIX: on the News page the old button linked to /news (the page
                  you're already on) so clicking did nothing visible. Now it also
                  closes the pop-up so the "#events" anchor is actually revealed. */}
              <Button asChild className="relative">
                <Link href={buttonLink} onClick={() => setIsOpen(false)}>
                  {buttonText}
                </Link>
              </Button>
            </div>
          </div>
        </CardContent>

        {footnote && (
          <CardFooter className="bg-muted/50 px-6 py-3">
            <p className="w-full text-center text-xs text-muted-foreground">
              {footnote}
            </p>
          </CardFooter>
        )}
      </Card>
    </div>
  );
}
