// components/footer.tsx
// Site footer: school blurb + social icons, quick links, and contact details.
// All text comes from `footerData` in data/index.ts, so edit it there.
// (Server component: no state needed.)

import Link from "next/link";
import {
  Music,
  Facebook,
  Instagram,
  Twitter,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { footerData } from "@/data";

export default function Footer() {
  return (
    <footer className="border-t bg-background">
      <div className="container py-8 md:py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Music className="h-6 w-6 text-rose-500" />
              <span className="text-xl font-bold text-foreground">
                Music Do-Re-Mi
              </span>
            </div>
            <p className="text-sm text-muted-foreground">
              {footerData.description}
            </p>
            {/* Social icons: the icon is chosen by matching the name in the data file */}
            <div className="flex gap-4">
              {footerData.socialLinks.map((social) => (
                <Link
                  key={social.name}
                  href={social.href}
                  className="text-muted-foreground hover:text-primary"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {social.name === "Facebook" && (
                    <Facebook className="h-5 w-5" />
                  )}
                  {social.name === "Instagram" && (
                    <Instagram className="h-5 w-5" />
                  )}
                  {social.name === "Twitter" && <Twitter className="h-5 w-5" />}
                  <span className="sr-only">{social.name}</span>
                </Link>
              ))}
            </div>
          </div>
          {/* Column 2: page links (fixed in data/index.ts: "/rentals" -> "/instruments") */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground">
              Quick Links
            </h3>
            <ul className="space-y-2">
              {footerData.quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          {/* Column 3: address (opens Google Maps), phone (tap to call), email */}
          <div className="space-y-3">
            <h3 className="text-lg font-semibold text-foreground">
              Contact Us
            </h3>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 text-rose-500" />
                <a
                  href={`https://maps.app.goo.gl/72ix6jkf4rkgJQsK7`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-primary"
                >
                  {footerData.contactInfo.address}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4 text-rose-500" />
                <a
                  href={`tel:${footerData.contactInfo.phone}`}
                  className="hover:text-primary"
                >
                  {footerData.contactInfo.phone}
                </a>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4 text-rose-500" />
                <a
                  href={`mailto:${footerData.contactInfo.email}`}
                  className="hover:text-primary"
                >
                  {footerData.contactInfo.email}
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* Copyright line: the year updates itself when the site is built */}
        <div className="mt-8 border-t pt-6 text-center text-sm text-muted-foreground">
          <p>
            © {new Date().getFullYear()} Music Do-Re-Mi. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
