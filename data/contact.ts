// data/contact.ts
// Text for the CONTACT page (app/contact/page.tsx).

export const contactData = {
  // Page banner.
  hero: {
    title: "Contact Us",
    description:
      "We'd love to hear from you. Reach out with questions about our programs, schedule a tour, or inquire about enrollment.",
  },
  // The four info cards. `icon` must be MapPin, Phone, Mail or Clock; each string in `content` is one line.
  // Address is the same everywhere now: 10475 Medlock Bridge Road, Suite 525 (rear building), Duluth, GA 30097.
  // If it ever changes, update here, in data/news.ts (event locations) and in the footer (data/index.ts).
  contactInfo: {
    items: [
      {
        icon: "MapPin",
        title: "Visit Us",
        content: [
          "10475 Medlock Bridge Road,",
          "Suite 525 (rear building),",
          "Duluth, GA 30097",
        ],
      },
      {
        icon: "Phone",
        title: "Call Us",
        content: ["347-399-1924"],
      },
      {
        icon: "Mail",
        title: "Email Us",
        content: ["musicdoremi525@gmail.com"],
      },
      {
        icon: "Clock",
        title: "Office Hours",
        content: [
          "Weekdays: 3:30 PM - 7:00 PM",
          "Saturday: 9:00 AM - 6:00 PM",
          "Sunday: Closed",
        ],
      },
    ],
  },
  // Frequently asked questions: { question, answer } pairs shown as cards.
  faq: {
    title: "Frequently Asked Questions",
    items: [
      {
        question: "How do I enroll in lessons?",
        answer:
          "To enroll, simply reach out to us by phone, email, or in person. We'll schedule a consultation to discuss your goals and find the right program for you.",
      },
      {
        question: "What ages do you teach?",
        answer:
          "We offer programs for all ages, from early childhood (starting at age 3) through adult learners. It's never too early or too late to start your musical journey!",
      },
      {
        question: "Do I need my own instrument?",
        answer:
          "While having your own instrument is ideal for regular practice, we offer instruments for rent and purchase. Our staff can help you choose the right option for your needs.",
      },
      {
        question: "Can I test out my instrument?",
        answer:
          "Yes! If you're thinking of buying an instrument from us, we allow you to take home your instrument for a one week trial to help make sure it's perfect for you.",
      },
      {
        question: "Do you have instruments for small children?",
        answer:
          "Yes! We have instruments like violins and ukuleles for young children.",
      },
      {
        question: "Can I cancel my rental at any time?",
        answer: "Yes, you can cancel at any time. No cancellation fee",
      },
      {
        question: "What if my child grows and needs a larger instrument?",
        answer:
          "No problem!  If your child has grown out of their rental instrument, we will swap your current instrument for the right size.",
      },
      {
        question: "Where are you located?",
        answer:
          "Our school and office are at 10475 Medlock Bridge Road, Suite 525, Duluth, GA 30097 (Johns Creek area), in the rear building. Many of our customers are also in the Alpharetta, Cumming, Johns Creek, and Suwanee neighborhoods.",
      },
    ],
  },
};
