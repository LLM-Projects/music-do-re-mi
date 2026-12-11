// app/instruments/page.tsx  ("/instruments")
// Rent-to-own explanation + a card for every instrument (prices in
// data/instruments.ts). The "Rental Plans", "Process" and "Policies" sections are
// commented out (hidden) - they need `CardFooter` and the `Table*` components
// imported if you ever switch them back on. 

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { instrumentsData } from "@/data/instruments";

export default function InstrumentsPage() {
  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-100 to-rose-50 opacity-70 dark:from-rose-950 dark:to-slate-900 dark:opacity-90" />
        <div className="container relative py-16 md:py-24">
          <div className="max-w-3xl">
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl text-foreground">
              {instrumentsData.hero.title}
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              {instrumentsData.hero.description}
            </p>
          </div>
        </div>
      </section>

      {/* Rent-to-own explanation (left) and photo (right) */}
      <section className="container py-12 md:py-16">
        <div className="grid gap-8 md:grid-cols-2 items-center">
          <div className="space-y-4">
            <h2 className="text-3xl font-bold tracking-tighter text-foreground">
              {instrumentsData.rent.title}
            </h2>
            <p className="text-foreground">
              Our Rent-to-Own program is designed to make quality musical
              instruments <span className="font-bold">affordable</span> for
              everyone. Instead of paying the full purchase price
              upfront, you make{" "}
              <span className="font-bold">
                convenient monthly rental payments
              </span>{" "}
              while your child learns and grows. <br />
              <br />A portion of each payment is applied toward the instrument's
              purchase price and varies for each instrument. As long as you
              continue making payments, you{" "}
              <span className="font-bold">build credit</span> in your account
              until your instrument is{" "}
              <span className="font-bold">fully paid off</span> and becomes
              yours to keep.
              <br />
              <br />
              This program gives the opportunity to play a quality
              instrument without a large initial investment, while offering the
              flexibility to upgrade to a larger size or different instrument as
              their needs change.
            </p>
            <ul className="space-y-2">
              {instrumentsData.rent.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <Check className="mr-2 h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
                  <span className="text-foreground">{benefit}</span>
                </li>
              ))}
            </ul>
            <p className="text-foreground">
              At Music Do-Re-Mi we believe{" "}
              <span className="font-bold">
                every student and musician
                should have access{" "}
              </span>{" "}
              to great instrument and the opportunity to enjoy music
            </p>
          </div>
          <div className="relative h-[350px] rounded-lg overflow-hidden">
            <Image
              src={instrumentsData.rent.image}
              alt={instrumentsData.rent.imageAlt}
              fill
              className="object-cover"
            />
          </div>
        </div>
      </section>

      {/* One card per instrument.
          "Credits received" = the part of the monthly rent that counts toward
          buying the instrument. Empty prices in the data file are hidden. */}
      <section className="bg-slate-50 dark:bg-slate-900 py-12 md:py-16">
        <div className="container">
          <h2 className="text-3xl font-bold tracking-tighter text-center mb-8 text-foreground">
            {instrumentsData.instruments.title}
          </h2>
          <h3 className="text-lg text-center mb-8 text-muted-foreground">
            Difference between credits and price is the maintenance and tax
            cost.
          </h3>

          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {instrumentsData.instruments.items.map((instrument, index) => (
              <Card
                key={index}
                className="overflow-hidden dark:border-slate-700"
              >
                <div className="relative h-[200px]">
                  <Image
                    src={instrument.image}
                    alt={instrument.name}
                    fill
                    className="object-contain"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="text-foreground">
                    {instrument.name}
                  </CardTitle>
                  <CardDescription>{instrument.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground">
                    <span className="font-semibold">Credits Received:</span> $
                    {instrument.creditsReceived}/month
                  </p>
                  {instrument.rentalPrice && (
                    <p className="text-foreground">
                      <span className="font-semibold">Rental Price:</span> $
                      {instrument.rentalPrice}/month
                    </p>
                  )}
                  {instrument.purchasePrice && (
                    <p className="text-foreground">
                      <span className="font-semibold">Purchase Price: </span>
                      {instrument.purchasePrice}
                    </p>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call-to-action box with Contact / Latest Updates buttons */}
      <section className="container py-12 md:py-16">
        <div className="bg-slate-50 dark:bg-slate-900 rounded-lg p-8 text-center">
          <h2 className="text-2xl font-bold mb-4 text-foreground">
            {instrumentsData.cta.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto mb-6">
            {instrumentsData.cta.description}
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            {instrumentsData.cta.buttons.map((button, index) => (
              <Button
                key={index}
                asChild
                size="lg"
                variant={index === 0 ? "default" : "outline"}
              >
                <Link href={button.href}>{button.label}</Link>
              </Button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
