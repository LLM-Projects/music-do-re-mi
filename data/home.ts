// data/home.ts
// Text, images and links for the HOME page (app/page.tsx).
// FIX: every image/video path now starts with "/" (e.g. "/assets/hero.mov").
// Without the leading slash the path is relative to the current URL, which
// breaks if a page is ever served from a sub-folder URL.

export const homeData = {
  // Pop-up on the homepage inviting families to request a trial lesson
  // (component: components/lesson-popup.tsx).
  //  - enabled: set to false to switch the pop-up off.
  //  - delay: milliseconds after the page loads before it appears.
  //  - showDetails: which lines from the Lessons section (data/faculty.ts, lessons.details)
  //    to repeat inside the pop-up, by their label. Remove names to show fewer lines.
  //  - The main button goes to facultyData.lessons.requestLink (data/faculty.ts):
  //    the Contact page for now, your Google Form later.
  lessonPopup: {
    enabled: true,
    delay: 4000,
    title: "Try a Lesson Today",
    description:
      "New to music, or thinking about a new instrument? Request a trial lesson and meet one of our teachers.",
    showDetails: ["Ages", "Private trial lesson"],
    buttonText: "Request a Trial Lesson",
    detailsLinkText: "See lesson details",
  },

  // Top banner: headline, subtitle, background video and two buttons.
  hero: {
    title: "Discover the Joy of Music",
    description:
      "At Music Do-Re-Mi, we nurture music talent through expert instruction, inspiring facilities, and a supportive community.",
    video: {
      src: "/assets/hero.mov",
      type: "video/quicktime",
      fallback: "Your browser does not support the video tag."
    },
    cta: [
      { label: "Latest Updates", href: "/news", variant: "default" },
      { label: "Contact Us", href: "/contact", variant: "outline" },
    ],
  },
  // Short "about us" teaser block with a photo.
  // CHECK: says "over 30 years" but data/about.ts timeline says founded in 2005.
  about: {
    title: "Our Passion for Music Education",
    description:
      "For over 30 years, Music Do-Re-Mi has been a cornerstone of musical education in the Duluth, Johns Creek, and Suwanee community",
    // Bottom call-to-action box.
    cta: { label: "About Us", href: "/about" },
    image: "/assets/generic/9 - cello lesson.jpg",
    imageAlt: "Music students in a class",
  },
  // Three program cards (title, blurb, photo). The strings photo is hosted on Yelp;
  // consider saving it into public/assets so it can't disappear.
  programs: {
    title: "Our Music Programs",
    description:
      "Discover the perfect program to match your musical interests and goals.",
    items: [
      {
        title: "Piano Lessons",
        description:
          "Master the keyboard with our comprehensive piano curriculum.",
        image: "/assets/generic/4 - Piano.JPG",
      },
      {
        title: "Strings - Violin, Viola, Cello, Bass",
        description:
          "From classical to rock, learn to play string instruments with confidence.",
        image: "https://s3-media0.fl.yelpcdn.com/bphoto/RUuM27ljarUqeRP23uJ_nw/o.jpg",
      },
      {
        title: "Band - Guitar, Flute, Clarinet, Saxophone",
        description:
          "We offer a wide range of other music lessons, including guitar, and more.",
        image: "/assets/generic/14 - clarinet lesson.jpg",
      },
    ],
    cta: { label: "Lessons and Teachers", href: "/faculty#lessons" },
  },
  // Parent/student reviews shown in the scrolling strip. Add a new { quote, author, role } to add one.
  testimonials: {
    title: "What Our Customers Say",
    items: [
      {
        quote:
          "Great music school for kids! My 5 yo son goes for piano lessons and really enjoys class with Ms. Irena!",
        author: "Skanda and Chao",
        role: "Parents",
      },
      {
        quote:
          "My kid loves Sunny Kim. She is a piano teacher but also teach my kid about fundamentals music keys . I was so frustrated when my daughter learned 1 year of piano outside and didn't even know how to read the music scores. She enjoys her class and now at least she can play piano without any help. I will recommend this school.",
        author: "Yang",
        role: "Parent",
      },
      {
        quote:
          "My daughter has been going to this school for more than ten years now for different music lessons. DoReMi maintains the quality of its teachers. Special mention to Ms Irina and Ms Bonnie. Great music school!",
        author: "Sukesh",
        role: "Parent",
      },
      {
        quote:
          "Great music school! Tons of variety and the teachers are all amazing! Greatly recommend to any new learners.",
        author: "Ellyne",
        role: "Student",
      },
    ],
  },
  cta: {
    title: "Ready to Begin Your Musical Journey?",
    description:
      "Schedule a trial lesson and discover the joy of music today!",
    buttons: [
      { label: "Contact Us", href: "/contact", variant: "default" },
      { label: "Lessons and Teachers", href: "/faculty#lessons", variant: "outline" },
    ],
    image: "/assets/generic/2-piano_theory.jpg",
    imageAlt: "Music instruments",
  },
};// data/home.ts
// Text, images and links for the HOME page (app/page.tsx).
// FIX: every image/video path now starts with "/" (e.g. "/assets/hero.mov").
// Without the leading slash the path is relative to the current URL, which
// breaks if a page is ever served from a sub-folder URL.

export const homeData = {
  // Pop-up on the homepage inviting families to request a trial lesson
  // (component: components/lesson-popup.tsx).
  //  - enabled: set to false to switch the pop-up off.
  //  - delay: milliseconds after the page loads before it appears.
  //  - showDetails: which lines from the Lessons section (data/faculty.ts, lessons.details)
  //    to repeat inside the pop-up, by their label. Remove names to show fewer lines.
  //  - The main button goes to facultyData.lessons.requestLink (data/faculty.ts):
  //    the Contact page for now, your Google Form later.
  lessonPopup: {
    enabled: true,
    delay: 4000,
    title: "Try a Lesson Today",
    description:
      "New to music, or thinking about a new instrument? Request a trial lesson and meet one of our teachers.",
    showDetails: ["Ages", "Private trial lesson"],
    buttonText: "Request a Trial Lesson",
    detailsLinkText: "See lesson details",
  },

  // Top banner: headline, subtitle, background video and two buttons.
  hero: {
    title: "Discover the Joy of Music",
    description:
      "At Music Do-Re-Mi, we nurture music talent through expert instruction, inspiring facilities, and a supportive community.",
    video: {
      src: "/assets/hero.mov",
      type: "video/quicktime",
      fallback: "Your browser does not support the video tag."
    },
    cta: [
      { label: "Latest Updates", href: "/news", variant: "default" },
      { label: "Contact Us", href: "/contact", variant: "outline" },
    ],
  },
  // Short "about us" teaser block with a photo.
  // CHECK: says "over 30 years" but data/about.ts timeline says founded in 2005.
  about: {
    title: "Our Passion for Music Education",
    description:
      "For over 30 years, Music Do-Re-Mi has been a cornerstone of musical education in the Duluth, Johns Creek, and Suwanee community",
    // Bottom call-to-action box.
    cta: { label: "About Us", href: "/about" },
    image: "/assets/generic/9 - cello lesson.jpg",
    imageAlt: "Music students in a class",
  },
  // Three program cards (title, blurb, photo). The strings photo is hosted on Yelp;
  // consider saving it into public/assets so it can't disappear.
  programs: {
    title: "Our Music Programs",
    description:
      "Discover the perfect program to match your musical interests and goals.",
    items: [
      {
        title: "Piano Lessons",
        description:
          "Master the keyboard with our comprehensive piano curriculum.",
        image: "/assets/generic/4 - Piano.JPG",
      },
      {
        title: "Strings - Violin, Viola, Cello, Bass",
        description:
          "From classical to rock, learn to play string instruments with confidence.",
        image: "https://s3-media0.fl.yelpcdn.com/bphoto/RUuM27ljarUqeRP23uJ_nw/o.jpg",
      },
      {
        title: "Band - Guitar, Flute, Clarinet, Saxophone",
        description:
          "We offer a wide range of other music lessons, including guitar, and more.",
        image: "/assets/generic/14 - clarinet lesson.jpg",
      },
    ],
    cta: { label: "Lessons and Teachers", href: "/faculty#lessons" },
  },
  // Parent/student reviews shown in the scrolling strip. Add a new { quote, author, role } to add one.
  testimonials: {
    title: "What Our Customers Say",
    items: [
      {
        quote:
          "Great music school for kids! My 5 yo son goes for piano lessons and really enjoys class with Ms. Irena!",
        author: "Skanda and Chao",
        role: "Parents",
      },
      {
        quote:
          "My kid loves Sunny Kim. She is a piano teacher but also teach my kid about fundamentals music keys . I was so frustrated when my daughter learned 1 year of piano outside and didn't even know how to read the music scores. She enjoys her class and now at least she can play piano without any help. I will recommend this school.",
        author: "Yang",
        role: "Parent",
      },
      {
        quote:
          "My daughter has been going to this school for more than ten years now for different music lessons. DoReMi maintains the quality of its teachers. Special mention to Ms Irina and Ms Bonnie. Great music school!",
        author: "Sukesh",
        role: "Parent",
      },
      {
        quote:
          "Great music school! Tons of variety and the teachers are all amazing! Greatly recommend to any new learners.",
        author: "Ellyne",
        role: "Student",
      },
    ],
  },
  cta: {
    title: "Ready to Begin Your Musical Journey?",
    description:
      "Schedule a trial lesson and discover the joy of music today!",
    buttons: [
      { label: "Contact Us", href: "/contact", variant: "default" },
      { label: "Lessons and Teachers", href: "/faculty#lessons", variant: "outline" },
    ],
    image: "/assets/generic/2-piano_theory.jpg",
    imageAlt: "Music instruments",
  },
};
