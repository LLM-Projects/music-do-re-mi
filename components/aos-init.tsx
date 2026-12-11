"use client";
// components/aos-init.tsx
// A tiny "animate on scroll" helper (renders nothing). It watches every element
// with a data-aos attribute and adds the class "aos-animate" once it scrolls
// into view. The matching CSS is at the bottom of app/globals.css.
// 
// FIX: the old version added the class, but no CSS existed for it, so the
// data-aos="fade-up" / "zoom-in" etc. attributes on the pages did nothing.

import { useEffect } from "react";

export default function AOSInit() {
  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-aos]");

    // Honour data-aos-delay="100" (milliseconds) used on the home page cards.
    elements.forEach((el) => {
      const delay = el.getAttribute("data-aos-delay");
      if (delay) el.style.transitionDelay = `${delay}ms`;
    });

    // IntersectionObserver calls us when elements enter/leave the screen.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("aos-animate");
            observer.unobserve(entry.target); // animate only once
          }
        });
      },
      { threshold: 0.1 } // fire when 10% of the element is visible
    );

    elements.forEach((el) => observer.observe(el));

    // Only now hide not-yet-revealed elements. Adding this class from JS means
    // visitors with JavaScript disabled still see all content.
    document.documentElement.classList.add("aos-ready");

    // Clean up when the component unmounts.
    return () => observer.disconnect();
  }, []);

  return null;
}
