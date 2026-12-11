// app/faculty/page.tsx
"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { facultyData } from "@/data/faculty";
import { useState } from "react";
import { Users, DollarSign, Music, MapPin } from "lucide-react";

// Icons for the lesson detail rows (matched by label from data/faculty.ts).
const detailIcons: Record<string, React.ReactNode> = {
  Ages: <Users className="h-5 w-5" aria-hidden="true" />,
  "Private trial lesson": <DollarSign className="h-5 w-5" aria-hidden="true" />,
  "Group violin class": <Music className="h-5 w-5" aria-hidden="true" />,
  Location: <MapPin className="h-5 w-5" aria-hidden="true" />,
};

// "Learn about Lessons" button. Used twice: near the top of the page and after 
// the FAQ. Both read their destination from facultyData.lessons.requestLink
// (see the comment in data/faculty.ts about pasting a Google Form link).
// Internal links (like "/contact") use Next's <Link>; links starting with
// "http" (like a Google Form) open in a new tab.
function LessonRequestButton({ label }: { label: string }) {
  const href = facultyData.lessons.requestLink;
  const isExternal = href.startsWith("http");
  return (
    <Button asChild size="lg" className="w-full sm:w-auto text-lg px-8 py-6">
      {isExternal ? (
        <a href={href} target="_blank" rel="noopener noreferrer">
          {label}
        </a>
      ) : (
        <Link href={href}>{label}</Link>
      )}
    </Button>
  );
}

// One teacher card with a "Read more / Read less" toggle.
// FIX: the old page called useState() INSIDE the .map() loop of the page
// component. That breaks React's "Rules of Hooks" (hooks must not be called in
// loops), it only worked by luck, and it would break as soon as the number of
// teachers changed between renders. Each card is now its own small component
// that owns its own expanded/collapsed state.
function FacultyCard({
  person,
}: {
  person: {
    title: string;
    content: string;
    image: string;
    languages?: string[];
  };
}) {
  const [isExpanded, setIsExpanded] = useState(false);
  const content = person.content;
  // Show only the first 150 characters until "Read more" is clicked.
  const truncatedContent =
    content.length > 150 ? content.substring(0, 150) + "..." : content;

  return (
    <Card className="overflow-hidden">
      {/* Photo (object-contain so faces/heads are never cropped) */}
      <div className="relative aspect-[4/3]">
        <Image
          src={person.image || "/placeholder.svg"}
          alt={person.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-contain bg-muted"
        />
      </div>
      <CardHeader>
        <CardTitle>{person.title}</CardTitle>
        <CardDescription></CardDescription>
      </CardHeader>
      <CardContent>
        <p>{isExpanded ? content : truncatedContent}</p>
        {content.length > 150 && (
          <Button
            variant="link"
            className="p-0 h-auto font-normal"
            onClick={() => setIsExpanded(!isExpanded)}
          >
            {isExpanded ? "Read less" : "Read more"}
          </Button>
        )}
        {/* Language badges */}
        {person.languages && person.languages.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1">
            {person.languages.map((language, i) => (
              <span
                key={i}
                className="bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200 rounded px-2 py-1 text-sm"
              >
                {language}
              </span>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// The Faculty page ("/faculty"). Data comes from data/faculty.ts.
// (Renamed from the misleading "ProgramsPage"; the file name decides the URL,
// so this does not change the route.)
export default function FacultyPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-100 to-rose-50 opacity-70 dark:from-rose-950 dark:to-slate-900 dark:opacity-90" />
        <div className="container relative py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl">
              {facultyData.hero.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              {facultyData.hero.description}
            </p>
            {/* Prominent button near the top of the page */}
            <div className="mt-8">
              <LessonRequestButton label={facultyData.hero.buttonText} />
            </div>
          </div>
        </div>
      </section>

      {/* LESSONS: details + FAQ. The id lets other pages link to /faculty#lessons.
          scroll-mt keeps the heading from hiding under the sticky header. */}
      <section
        id="lessons"
        className="container scroll-mt-24 py-12 md:py-16"
      >
        <h2 className="text-3xl font-bold tracking-tighter text-center mb-4 text-foreground">
          {facultyData.lessons.title}
        </h2>
        <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-8">
          {facultyData.lessons.intro}
        </p>

        {/* Details are plain text (selectable and readable by search engines) */}
        <dl className="mx-auto grid max-w-4xl gap-4 md:grid-cols-2">
          {facultyData.lessons.details.map((detail) => (
            <div
              key={detail.label}
              className="flex gap-4 rounded-lg border bg-rose-50 p-5 dark:bg-rose-950/20"
            >
              <div className="mt-1 text-rose-500">
                {detailIcons[detail.label]}
              </div>
              <div>
                <dt className="font-semibold text-foreground">
                  {detail.label}
                </dt>
                <dd className="mt-1 text-muted-foreground">{detail.text}</dd>
              </div>
            </div>
          ))}
        </dl>

        {/* FAQ. Answers are filled in data/faculty.ts (lessons.faq). An empty
            answer is hidden, so only the question shows until you add one. */}
        <div className="mx-auto mt-12 max-w-3xl">
          <h3 className="text-2xl font-bold tracking-tighter mb-4 text-foreground">
            {facultyData.lessons.faq.title}
          </h3>
          <div className="space-y-4">
            {facultyData.lessons.faq.items.map((item) => (
              <div key={item.question} className="rounded-lg border p-5">
                <h4 className="font-semibold text-foreground">
                  {item.question}
                </h4>
                {item.answer && (
                  <p className="mt-2 text-muted-foreground">{item.answer}</p>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Second button, after the FAQ */}
        <div className="mt-10 flex justify-center">
          <LessonRequestButton label={facultyData.lessons.buttonText} />
        </div>
      </section>

      {/* Tabs: one tab per instrument category (piano, flute, ...). Add teachers in data/faculty.ts */}
      <section className="container py-12 md:py-16">
        <h2 className="text-3xl font-bold tracking-tighter text-center mb-8 text-foreground">
          {facultyData.faculty.title}
        </h2>
        <Tabs defaultValue="piano" className="w-full">
          <div className="flex justify-center mb-8">
            <TabsList className="max-w-full bg-rose-50 dark:bg-rose-900/20 px-5 py-7 shadow-md">
              <div className="flex items-center overflow-x-auto">
                {facultyData.faculty.categories.map((category) => (
                  <TabsTrigger
                    key={category.name}
                    value={category.name}
                    className="px-6 text-lg font-semibold"
                  >
                    {category.label}
                  </TabsTrigger>
                ))}
              </div>
            </TabsList>
          </div>

          {facultyData.faculty.categories.map((category) => (
            <TabsContent
              key={category.name}
              value={category.name}
              className="space-y-8"
            >
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {category.items.map((person) => (
                  <FacultyCard key={person.title} person={person} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </section>

      {/* Call-to-action box at the bottom */}
      <section className="container py-12 md:py-16">
        <div className="bg-rose-50 dark:bg-rose-950/20 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4">{facultyData.cta.title}</h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            {facultyData.cta.description}
          </p>
          <Button asChild size="lg">
            <Link href={facultyData.cta.buttonLink}>
              {facultyData.cta.buttonText}
            </Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
