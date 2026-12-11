// data/index.ts
// Central site settings: SEO info, navigation menu, footer text. Also re-exports
// Import data from the individual page files (these re-exports are at the bottom).
// the data for each page so other files can do:  import { homeData } from "@/data"
// To change the menu, footer address/phone/email or social links, edit here. 

// Site configuration
// Site configuration: used by app/layout.tsx for SEO and Google Analytics.
export const siteConfig = {
  name: "Music Do-Re-Mi",
  description: "Learn music with our expert instructors at Music Do-Re-Mi",
  url: "https://musicdoremi.com",
  keywords: [
    "music school",
    "instrument rentals",
    "instrument purchase",
    "johns creek music school",
    "duluth music school",
    "music school near me",
    "violin lessons",
    "piano classes",
    "guitar lessons",
  ],
  author: "Music Do-Re-Mi",
  creator: "Music Do-Re-Mi",
  publisher: "Music Do-Re-Mi",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://musicdoremi.com",
    siteName: "Music Do-Re-Mi",
    description:
      "Learn music with expert instructors at Music Do-Re-Mi. Offering piano, guitar, voice, strings, and more for all ages and skill levels.",
  },
  title: "Music Do-Re-Mi ~ Premier Music School & Lessons",
  robots: {
    index: true,
    follow: true,
  },
  gaId: "G-TJRVQMPP52",
};

// Navigation
// Navigation menu (desktop bar and mobile sheet). Order here = order on screen.
export const navigationLinks = [
  { href: "/about", label: "About" },
  { href: "/faculty", label: "Lessons and Faculty" },
  { href: "/news", label: "News & Events" },
  { href: "/instruments", label: "Instruments for Rent and Purchase" },
  { href: "/contact", label: "Contact Us" },
];

// Import data from individual files
import { homeData } from "./home";
import { aboutData } from "./about";
import { facultyData } from "./faculty";
import { instrumentsData } from "./instruments";
import { contactData } from "./contact";
import { newsData } from "./news";


// Footer data
// Footer data: blurb, social links, quick links and contact details.
export const footerData = {
  description:
    "Inspiring musical excellence. We provide quality music education for students of all ages and abilities.",
  socialLinks: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/people/Music-Do-Re-Mi/61576684795987/",
    },
    { name: "Instagram", href: "https://www.instagram.com/musicdoremi525/" },
  ],
  quickLinks: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Lessons and Faculty", href: "/faculty" },
    { label: "News & Events", href: "/news" },
    { label: "Contact Us", href: "/contact" },
    // FIX: was href "/rentals", a page that does not exist (404). The real page is /instruments.
    { label: "Instruments for Rent and Purchase", href: "/instruments" },
  ],
  // CHECK: the address differs between files (here "Suite 525, 10475 Medlock Bridge Rd, Duluth";
  // data/contact.ts says "Street 101"; data/news.ts says "Suite #525, 10740 ... Johns Creek").
  // Pick the correct one and use it everywhere.
  contactInfo: {
    address: "10475 Medlock Bridge Road, Suite 525 Duluth, GA 30097",
    phone: "347-399-1924",
    email: "musicdoremi525@gmail.com",
  },
};

// Re-export all data
export {
  homeData,
  aboutData,
  facultyData,
  instrumentsData,
  contactData,
  newsData,
};
