// data/about.ts
// Text for the ABOUT page (app/about/page.tsx).
// "mission" and "timeline" are not shown right now (their sections are
// commented out in the page) but the data is kept for when they come back.

export const aboutData = {
  // Page banner.
  hero: {
    title: "About Music Do-Re-Mi",
    description:
      "Discover our story, mission, and the passionate team behind our music school.",
  },
  // "Our Story": one array entry = one paragraph. `image` is hosted on postimg.cc;
  // consider copying it into public/assets.
  story: {
    title: "Our Story",
    content: [
      "Welcome to Music Do-Re-Mi, your local music store and academy. We're passionate about helping people of all ages discover and enjoy music.",
      "We offer a wide selection of musical instruments for sale and rent, making it easy for students, beginners, and experienced musicians to find the right instrument. We also provide instrument repairs and maintenance to keep everything sounding its best",
      "Interested in learning? Our experienced teachers offer private music lessons for a variety of instruments, including piano, violin, trumpet, drums, voice, and more. Whether you're preparing for school band, starting a new hobby, or improving your skills, our lessons are tailored to help you succeed.",
      "At Music Do-Re-Mi, we're more than just a music store—we're a community that believes music should be fun, accessible, and inspiring. From choosing your first instrument to continuing your musical journey, we're here to support you every step of the way.",
      "Whether you're looking for lessons, instrument rentals, repairs, or your next instrument, Music Do-Re-Mi is here to help you learn, play, and grow through music.",
    ],
    image: "https://i.postimg.cc/zGGX2DyZ/temp-Imagenlu7-BM.avif",
    imageAlt: "Music Do-Re-Mi Building",
  },
  // "Our Mission" (currently hidden on the page).
  mission: {
    title: "Our Mission",
    content: [
      "Whether you're a beginner looking to start your musical journey or a seasoned player searching for quality gear, we got you covered.",
      "At Music Do-Re-Mi, we offer a wide range of instrument for rent and purchase, to make learning and playing more accessible.",
      "Whether you need an instrument for school, a short-term event, or just want to try something new, our flexible rental options ensure you have what you need without a long-term commitment.",
      "We also provide music lessons for all ages and skill levels.",
      "Our experienced instructors are passionate about helping you grow, whether you're picking up an instrument for the first time or refining advanced techniques.",
      "We tailor our lessons to fit your goals, ensuring a fun and productive learning experience.",
    ],
  },
  // "Our Values": `icon` must be one of Music, Users, Award, Clock (see app/about/page.tsx).
  values: {
    title: "Our Values",
    items: [
      {
        icon: "Music",
        title: "Musical Excellence",
        description:
          "We uphold the highest standards of musical instruction and performance.",
      },
      {
        icon: "Users",
        title: "Inclusive Community",
        description:
          "We welcome students of all backgrounds, ages, and ability levels.",
      },
      {
        icon: "Award",
        title: "Creative Growth",
        description:
          "We encourage creative expression and personal development through music.",
      },
      {
        icon: "Clock",
        title: "Lifelong Learning",
        description:
          "We inspire a lifelong appreciation and pursuit of musical knowledge.",
      },
    ],
  },
  // "Our Facilities": photo plus a list of facilities.
  facilities: {
    title: "Our Facilities",
    image:
      "https://s3-media0.fl.yelpcdn.com/bphoto/UMQ_tegNVXiEpk1cxzznDQ/o.jpg",
    imageAlt: "Music Do-Re-Mi facilities",
    items: [
      {
        title: "Teaching Studios",
        description:
          "Our school features 12 soundproofed teaching studios, each equipped with professional instruments, including Yamaha grand pianos, and audio equipment for recording and playback.",
      },
      {
        title: "Performance Hall",
        description:
          "Our 150-seat recital hall provides an intimate setting for student performances, master classes, and guest artist concerts.",
      },
      {
        title: "Ensemble Rooms",
        description:
          "Dedicated spaces for group lessons, chamber music, and ensemble rehearsals allow students to experience the joy of making music together.",
      },
      {
        title: "Music Library",
        description:
          "Our extensive collection of sheet music, books, and digital resources supports students and teachers in their musical studies.",
      },
    ],
  },
  // "Our Journey" (currently hidden on the page).
  // CHECK: says the school opened in 2005, but the home page says "over 30 years".
  timeline: {
    title: "Our Journey",
    items: [
      {
        year: "2005",
        title: "Founding",
        description:
          "Music Do-Re-Mi opens its doors with 2 teachers and 15 students.",
      },
      {
        year: "2008",
        title: "First Expansion",
        description:
          "Added 4 new teaching studios and expanded faculty to 8 instructors.",
      },
      {
        year: "2012",
        title: "Community Programs",
        description:
          "Launched outreach programs in local schools and community centers.",
      },
      {
        year: "2015",
        title: "New Facility",
        description:
          "Moved to our current location with expanded facilities including a recital hall.",
      },
      {
        year: "2020",
        title: "Online Learning",
        description:
          "Developed comprehensive virtual learning programs to reach students worldwide.",
      },
      {
        year: "Today",
        title: "Continuing Growth",
        description:
          "Serving over 500 students with a faculty of 25 professional musicians and educators.",
      },
    ],
  },
};
