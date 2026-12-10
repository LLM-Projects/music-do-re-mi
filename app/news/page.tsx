// app/news/page.tsx  ("/news")  -  the "News & Events" page.
//
// Sections, top to bottom:
//   1. Announcement pop-up   - centered box that opens a few seconds after arrival
//   2. Hero                  - page title and subtitle
//   3. Events                - one card per event (poster image, place, date, time, text)
//   4. Feed                  - auto-advancing image/Instagram carousel
//   5. Latest News           - headline + photo, then award cards grouped by
//                              category -> teacher -> student
//
// WHERE TO EDIT: almost all text, images and links come from data/news.ts
// (newsData). Add an event, feed post or award there; this file only decides
// how they are laid out. The only wording kept in THIS file is the pop-up (step 1).
//
// This is a "client" page ("use client" below) because the carousel and the
// pop-ups need to run in the browser.

"use client";

import Image from "next/image";
import {
  CalendarDays,
  Clock,
  MapPin,
  Award,
  Users,
  Music,
  ArrowUpRight,
  ZoomIn,
} from "lucide-react";
// All page content (events, feed posts, awards) - edit data/news.ts to change it.
import { newsData } from "@/data/news";
import SpecialOfferPopup from "@/components/special-offer-popup";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
// Autoplay plugin: makes the Feed carousel slide on its own.
import Autoplay from "embla-carousel-autoplay";
import { useRef } from "react";

export default function NewsPage() {
  // FIX: Autoplay({...}) used to be created inline, i.e. a brand-new plugin
  // object on every render. Creating it once with useRef avoids resetting the
  // carousel's timer every time the page re-renders.
  // delay: 3000 = the Feed carousel moves to the next slide every 3 seconds.
  const autoplay = useRef(Autoplay({ delay: 3000 }));

  return (
    <div className="flex flex-col">
      {/* Announcement pop-up. UPDATE this (or delete it) for each new event.
          FIX 1: buttonLink was "/news", the page you are already on, so the
                 button did nothing. "#events" now scrolls to the events list.
          FIX 2: expiresAt stops the pop-up appearing after the concert is over
                 (the concert starts 3 PM on Nov 22, 2026; Eastern time). */}
      <SpecialOfferPopup
        title="Music Do-Re-Mi's Appreciation Concert"
        details="November 22, 2026"
        description="This performance is a concert organized to showcase the dedication, creativity, and progress of our students while also celebrating the spirit of Thanksgiving."
        buttonText="View Our Events"
        buttonLink="#events"
        footnote="Spend an afternoon of gratitude, joy, and artistic expression with us!"
        expiresAt="2026-11-23T00:00:00-05:00"
      />
      
      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-100 to-rose-50 opacity-70 dark:from-rose-950 dark:to-slate-900 dark:opacity-90" />
        <div className="container relative py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl text-foreground">
              {newsData.hero.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              {newsData.hero.description}
            </p>
          </div>
        </div>
      </section>

      {/* ========== EVENTS ==========
          Events Section. id="events" is the target of the pop-up button above.
          Each event image either opens a link (if the event has `link`) or opens
          a full-size picture viewer (Dialog). */}
      <section id="events" className="bg-slate-50 dark:bg-slate-900 py-12 md:py-16 scroll-mt-16">
        <h2 className="text-3xl font-bold tracking-tighter text-center mb-8 text-foreground">
          {newsData.events.title}
        </h2>
        <div className="w-full px-4 sm:px-6 lg:px-8">
          {/* Layout: two columns on large screens when there is more than one event,
              otherwise a single full-width card. */}
          <div
            className={`grid gap-8 ${
              newsData.events.items.length > 1
                ? "grid-cols-1 lg:grid-cols-2"
                : "grid-cols-1"
            }`}
          >
            {newsData.events.items.map((event, index) => {
              // Optional: an event in data/news.ts can have a `link` (for example a
              // sign-up or inquiry form). If it does, clicking the poster opens that
              // link in a new tab; if not, the poster opens in a full-size viewer.
              const eventLink = "link" in event ? event.link : undefined;
              return (
              <div
                key={index}
                className="bg-white dark:bg-slate-800 rounded-lg overflow-hidden border dark:border-slate-700 shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Poster area. object-contain below shows the whole picture without cropping. */}
                <div className="relative h-[clamp(18rem,65vh,48rem)] bg-slate-100 dark:bg-slate-900">
                  {eventLink ? (
                    // CASE 1: the event has a link -> the poster is a link to it.
                    <a
                      href={eventLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${event.name} – open inquiry form`}
                      className="group absolute inset-0 w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-rose-500"
                    >
                      <Image
                        src={event.image || "/placeholder.svg"}
                        alt={event.name}
                        fill
                        sizes="100vw"
                        className="object-contain"
                      />
                      <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-black/65 px-3 py-2 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                        <ArrowUpRight className="h-4 w-4" />
                        Open inquiry form
                      </span>
                    </a>
                  ) : (
                  // CASE 2: no link -> clicking the poster opens it larger in a
                  // pop-up viewer (Dialog). The title/description inside are hidden
                  // visually (sr-only) but read aloud by screen readers.
                  <Dialog>
                    <DialogTrigger asChild>
                      <button
                        type="button"
                        aria-label={`View ${event.name} image larger`}
                        className="group absolute inset-0 w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-rose-500"
                      >
                        <Image
                          src={event.image || "/placeholder.svg"}
                          alt={event.name}
                          fill
                          sizes="100vw"
                          className="object-contain"
                        />
                        <span className="absolute bottom-3 right-3 flex items-center gap-2 rounded-full bg-black/65 px-3 py-2 text-sm text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100">
                          <ZoomIn className="h-4 w-4" />
                          View larger
                        </span>
                      </button>
                    </DialogTrigger>
                    <DialogContent className="w-[calc(100vw-2rem)] max-w-7xl overflow-hidden border-0 bg-black p-2 text-white sm:p-4">
                      <DialogTitle className="sr-only">
                        {event.name}
                      </DialogTitle>
                      <DialogDescription className="sr-only">
                        Full-size view of {event.name}.
                      </DialogDescription>
                      <div className="relative h-[calc(100dvh-4rem)] max-h-[900px] w-full">
                        <Image
                          src={event.image || "/placeholder.svg"}
                          alt={event.name}
                          fill
                          sizes="100vw"
                          className="object-contain"
                        />
                      </div>
                    </DialogContent>
                  </Dialog>
                  )}
                </div>
                {/* Text under the poster: name, then location, date, time and description.
                    The small coloured icons are decorative. */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold">{event.name}</h3>
                  <div className="mb-2 flex items-start gap-2">
                    <MapPin className="mt-1 h-4 w-4 shrink-0 text-rose-500" />
                    <p className="break-words text-base text-rose-500 dark:text-rose-400">
                      {event.location}
                    </p>
                  </div>
                  <div className="mb-2 flex items-center gap-2">
                    <CalendarDays className="h-4 w-4 shrink-0 text-rose-500" />
                    <p className="text-base text-muted-foreground">
                      {event.date}
                    </p>
                  </div>
                  <div className="mb-4 flex items-center gap-2">
                    <Clock className="h-4 w-4 shrink-0 text-rose-500" />
                    <p className="text-base text-muted-foreground">
                      {event.time}
                    </p>
                  </div>
                  <p className="text-base text-muted-foreground">
                    {event.description}
                  </p>
                </div>
              </div>
            );
            })}
          </div>
        </div>
      </section>

      {/* ========== FEED ==========
          Social Media Feed: auto-advancing carousel (3 s). Posts with an Instagram
          URL show the Instagram embed; others show their local images.
          The posts live in newsData.feed.instagram.posts (data/news.ts). Each post has:
            title, description, optional `url` (Instagram), optional `images` (files in
            public/assets) and an optional `link` (e.g. an inquiry form). */}
      <section className="bg-slate-50 dark:bg-slate-900 py-12 md:py-16">
        <h2 className="text-3xl font-bold tracking-tighter text-center mb-8 text-foreground">
          Feed
        </h2>
        <div className="flex justify-center">
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            plugins={[autoplay.current]}
            className="w-full max-w-xl md:max-w-2xl"
          >
            <CarouselContent>
              {newsData.feed.instagram.posts.map((post, postIndex) => {
                // Decide what kind of post this is.
                // Instagram posts/reels are marked with meta.type in data/news.ts.
                const contentType = post.meta?.type;
                const isInstagram =
                  contentType === "reel" || contentType === "post";
                const hasUrl = post.url && post.url.trim() !== "";
                const postLink = "link" in post ? post.link : undefined;

                // TYPE A - Instagram post/reel with a URL: show Instagram's own
                // embedded player (`<post url>embed/`) with the title on top, and
                // make the whole card a link to the original post.
                if (isInstagram && hasUrl) {
                  return (
                    <CarouselItem key={`post-${postIndex}`}>
                      <div className="p-2">
                        <a
                          href={post.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group"
                        >
                          <Card className="relative overflow-hidden border-0 shadow-sm bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl transition-all duration-300 hover:shadow-md group-hover:shadow-lg">
                            <CardContent className="flex aspect-square items-center justify-center p-0 overflow-hidden">
                              <iframe
                                src={`${post.url}embed/`}
                                width="100%"
                                height="100%"
                                className="absolute inset-0 w-full h-full border-none"
                                title={post.title}
                                allowFullScreen
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent rounded-lg"></div>
                              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                                <div className="flex items-center justify-between gap-3">
                                  <div className="space-y-1.5">
                                    <h3 className="text-lg font-semibold text-white dark:text-zinc-100 leading-snug">
                                      {post.title}
                                    </h3>
                                    {post.description && (
                                      <p className="text-sm text-white/80 dark:text-zinc-300/80 leading-relaxed">
                                        {post.description}
                                      </p>
                                    )}
                                  </div>
                                  <div className="p-2 rounded-full dark:bg-zinc-800/50 backdrop-blur-md group-hover:bg-white/20 dark:group-hover:bg-zinc-700/50 transition-colors duration-300">
                                    <ArrowUpRight className="w-4 h-4 text-white group-hover:-rotate-12 transition-transform duration-300" />
                                  </div>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </a>
                      </div>
                    </CarouselItem>
                  );
                }

                // TYPE B - everything else: one carousel slide per picture, using
                // images stored on this site. If the post has a `link`, an invisible
                // layer on top makes the slide clickable (opens in a new tab).
                // Pictures that are not stored in /assets are skipped (return null).
                return post.images?.map((image: string, imageIndex: number) => {
                  const isLocalImage =
                    image?.startsWith("/assets/") ||
                    image?.startsWith("assets/");

                  if (!isLocalImage) return null;

                  return (
                    <CarouselItem key={`post-${postIndex}-image-${imageIndex}`}>
                      <div className="p-2">
                        <div className="group relative">
                          {postLink && (
                            <a
                              href={postLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={`${post.title} – open inquiry form`}
                              className="absolute inset-0 z-20"
                            />
                          )}
                          <Card className="relative overflow-hidden border-0 shadow-sm bg-white/80 dark:bg-zinc-900/80 backdrop-blur-xl transition-all duration-300 hover:shadow-md group-hover:shadow-lg">
                            <CardContent className="flex aspect-square items-center justify-center p-0 overflow-hidden">
                              <div className="relative w-full h-full">
                                <Image
                                  src={
                                    image.startsWith("/") ? image : `/${image}`
                                  }
                                  alt={post.title}
                                  fill
                                  className="object-cover"
                                />
                              </div>
                              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent rounded-lg"></div>
                              <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
                                <div className="space-y-1.5">
                                  <h3 className="text-lg font-semibold text-white dark:text-zinc-100 leading-snug">
                                    {post.title}
                                  </h3>
                                  {post.description && (
                                    <p className="text-sm text-white/80 dark:text-zinc-300/80 leading-relaxed">
                                      {post.description}
                                    </p>
                                  )}
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        </div>
                      </div>
                    </CarouselItem>
                  );
                });
              })}
            </CarouselContent>

            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* ========== LATEST NEWS ==========
          Latest News: headline + photo, then award cards grouped by category and teacher.
          Each item in newsData.news.items = photo, date, title, summary, longer text
          and (optional) `achievements`. */}
      <section className="container py-12 md:py-16">
        <h2 className="text-3xl font-bold tracking-tighter mb-8 text-foreground">
          {newsData.news.title}
        </h2>
        {newsData.news.items.map((item, index) => (
          <div key={index} className="mb-16">
            <div className="grid gap-8 md:grid-cols-2 mb-8">
              <div className="relative h-[300px]">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  className="object-cover rounded-lg"
                />
              </div>
              <div>
                <div className="flex items-center gap-2 text-rose-500 dark:text-rose-400 mb-2">
                  <Award className="h-5 w-5" />
                  <time dateTime={item.date} className="font-semibold">
                    {item.date}
                  </time>
                </div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-lg text-muted-foreground mb-4">
                  {item.summary}
                </p>
                <p className="text-muted-foreground whitespace-pre-line">
                  {item.content}
                </p>
              </div>
            </div>

            {/* Awards Section (only shown when the news item has `achievements`).
                Structure in data/news.ts:
                  achievements -> category (piano / clarinet / other)
                               -> teachers -> students -> list of awards.
                One grey box per category, one heading per teacher, one small card per student. */}
            {item.achievements && (
              <div className="space-y-12">
                {Object.entries(item.achievements).map(
                  ([key, category]: [string, any]) => (
                    <div
                      key={key}
                      className="bg-slate-50 dark:bg-slate-900 rounded-lg p-8"
                    >
                      {/* Category heading. The icon depends on the category key:
                          music note for "piano" and "clarinet", award ribbon for "other".
                          To give a new category its own icon, add another line like these. */}
                      <div className="flex items-center gap-3 mb-6">
                        {key === "piano" && (
                          <Music className="h-6 w-6 text-rose-500" />
                        )}
                        {key === "clarinet" && (
                          <Music className="h-6 w-6 text-rose-500" />
                        )}
                        {key === "other" && (
                          <Award className="h-6 w-6 text-rose-500" />
                        )}
                        <h4 className="text-xl font-bold">{category.title}</h4>
                      </div>
                      <div className="space-y-8">
                        {category.teachers.map(
                          (teacher: any, teacherIndex: number) => (
                            <div key={teacherIndex}>
                              <div className="flex items-center gap-2 mb-4">
                                <Users className="h-5 w-5 text-rose-500" />
                                <h5 className="text-lg font-semibold">
                                  Teacher: {teacher.name}
                                </h5>
                              </div>
                              {/* One card per student: name on top, then each award with a small ribbon. */}
                              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                                {teacher.students.map(
                                  (student: any, studentIndex: number) => (
                                    <Card
                                      key={studentIndex}
                                      className="bg-white dark:bg-slate-800"
                                    >
                                      <CardHeader>
                                        <CardTitle className="text-base">
                                          {student.name}
                                        </CardTitle>
                                      </CardHeader>
                                      <CardContent>
                                        <div className="space-y-1">
                                          {student.awards.map(
                                            (
                                              award: string,
                                              awardIndex: number,
                                            ) => (
                                              <div
                                                key={awardIndex}
                                                className="text-sm text-muted-foreground flex items-center gap-2"
                                              >
                                                <Award className="h-4 w-4 text-rose-500" />
                                                <span>{award}</span>
                                              </div>
                                            ),
                                          )}
                                        </div>
                                      </CardContent>
                                    </Card>
                                  ),
                                )}
                              </div>
                            </div>
                          ),
                        )}
                      </div>
                    </div>
                  ),
                )}
              </div>
            )}
          </div>
        ))}
      </section>
    </div>
  );
}
