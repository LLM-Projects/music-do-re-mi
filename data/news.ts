// data/news.ts
// Content for the NEWS & EVENTS page (app/news/page.tsx).
// To add an event: copy an object in `events.items` (name, date, time, location,
// image, description, optional `link`). To add a feed post: copy one in
// `feed.instagram.posts`. Image files live in public/assets/events/. 

export const newsData = {
  hero: {
    title: "News & Events",
    description: "Stay updated with the latest events at Music Do-Re-Mi",
  },
  // Image carousel ("Feed"). A post with a real Instagram `url` shows the Instagram embed;
  // otherwise its `images` are shown. `link` makes the whole card clickable.
  feed: {
    instagram: {
      favicon:
        "https://static.cdninstagram.com/rsrc.php/v4/yI/r/VsNE-OHk_8a.png",
      posts: [
          {
          title: "Music Do-Re-Mi Appreciation Concert",
          description:
            "Join us on Sunday, November 22 at 3:00 pm for our Appreciation Concert. This performance is a concert organized to showcase the dedication, creativity, and progress of our students while also celebrating the spirit of Thanksgiving. It will be an afternoon of gratitude, joy, and artistic expression, bringing everyone together through the power of music!",
          images: [
            "/assets/events/Appreciation Concert Insta Post.png",
          ],
          duration: 800,
          url: "",
          meta: {
            type: "post",
          },
        },
        {
          title: "ACMI Recording Studio",
          description:
            "The in-house recording service of Music Do-Re-Mi, perfect for all of your audition/recital recording needs. Professional audio and video at an affordable price!",
          images: [
            "/assets/events/ACMI STUDIO FLYER.png",
          ],
          duration: 800,
          url: "",
          link: "https://forms.gle/oBocXnMwkKkmooQb7",
          meta: {
          },
        },
        {
          title: "Summer Camp 2026",
          description:
            "This summer, our annual Summer Music Camp was in full swing! Students explored violin, viola, cello, guitar, and piano, and showed off everything they learned at our end-of-camp concert.",
          images: [
            "/assets/events/summer-camp-2026.png",
          ],
          duration: 800,
          url: "",
          meta: {
            type: "post",
          },
        },
        {
          title: "Australia International Music Competition 2026",
          description:
            "This past weekend, our students traveled to Boston to compete in the Australia International Music Competition. Students were also able to tour Harvard University. We would like to congratulate our winners and all participants on their hard work!",
          images: [
            "/assets/events/australia-internation-music-competition/IMG_5046.png",
          ],
          duration: 800,
          url: "",
          meta: {
            type: "post",
          },
        },
        {
          title: "Sound of Spring 2026",
          description: "An annual spring concert at Northview High School.",
          images: [
            "/assets/events/sound-of-spring/IMG_20260514_194913.png",
            "/assets/events/sound-of-spring/IMG_20260514_194922.png",
            "/assets/events/sound-of-spring/IMG_20260514_194945.png",
          ],
          duration: 800,
          url: "",
          meta: {
            type: "post",
          },
        },
      ],
    },
  },
  // "Latest News": a headline plus award lists grouped by teacher.
  // CHECK student names that look inconsistent: "Zhenbo/Zhengbo Jiang", "Alex Zheng/Alex Zhou", "Yinan vs Yesheng/Yisheng", "Ricardo Silva Ferierra" (Ferreira?).
  news: {
    title: "Latest News",
    items: [
      {
        title: "Celebrating Our Students' Outstanding Achievements in 2026",
        date: "2026",
        image: "/assets/generic/10 - recital event.jpg",
        summary:
          "Congratulations to our talented students and dedicated teachers for getting selected to the All-State Ensemble 26'",
        content:
          "Instructor: Jay Webler\n\nStudents: Alex Zheng, Eric Mao, Zhenbo Jiang, Yinan Chen, Yesheng Yao, Joseph Lee",
        achievements: {
          piano: {
            title: "Piano Excellence",
            teachers: [
              {
                name: "Patty Chen",
                students: [
                  {
                    name: "Jayden Qian",
                    awards: ["ABRSM with Distinction", "NFMC"],
                  },
                  {
                    name: "Kelvin Yuan Gao",
                    awards: ["ABRSM with Merit", "NFMC"],
                  },
                  { name: "Jessie Ma", awards: ["ABRSM with Merit", "NFMC"] },
                  {
                    name: "Zhengbo Jiang",
                    awards: ["ABRSM with Distinction", "NFMC Superior Rating"],
                  },
                  {
                    name: "Aiden Wang",
                    awards: ["ABRSM", "NFMC Superior Rating"],
                  },
                  { name: "Katie Wang", awards: ["ABRSM with Merit", "IMAS"] },
                  {
                    name: "Jasmine Wang",
                    awards: ["NFMC Superior+ Rating", "3rd Place"],
                  },
                  { name: "Teddy Marshall", awards: ["NFMC Superior Rating"] },
                  { name: "Philip Deng", awards: ["NFMC Superior Rating"] },
                ],
              },
              {
                name: "Joyce Doyle",
                students: [
                  { name: "Bill Zhou", awards: ["NFMC Superior Rating"] },
                  { name: "Iris Chen", awards: ["NFMC Superior+ Rating"] },
                  { name: "Ivy Yin", awards: ["NFMC Superior Rating"] },
                  { name: "Darsh Raja", awards: ["NFMC Superior Rating"] },
                  { name: "Anish Raja", awards: ["NFMC Superior+ Rating"] },
                  {
                    name: "Charlene Carrizo",
                    awards: ["NFMC Superior Rating"],
                  },
                  {
                    name: "Sophia Lawrence",
                    awards: ["NFMC Superior+ Rating"],
                  },
                  { name: "Matthew Ma", awards: ["NFMC Superior+ Rating"] },
                  { name: "Mark Ma", awards: ["NFMC Superior+", "1st Place"] },
                  {
                    name: "Michael Ma",
                    awards: ["NFMC Superior+ Rating", "2nd Place"],
                  },
                  { name: "Alan Lam", awards: ["NFMC Superior+ Rating"] },
                  { name: "Logan Wen", awards: ["NFMC Superior+ Rating"] },
                  { name: "Olivia Ju", awards: ["NFMC Superior Rating"] },
                ],
              },
            ],
          },
          clarinet: {
            title: "Clarinet & Saxophone Excellence",
            teachers: [
              {
                name: "Jay Webler",
                students: [
                  { name: "Yangyang Gao", awards: ["All State"] },
                  { name: "Eric Mao", awards: ["Local, Regional and State"] },
                  { name: "Alex Zhou", awards: ["All State"] },
                  { name: "Zhenbo Jaydon Jiang", awards: ["All State"] },
                  { name: "Andrew Chen", awards: ["All State"] },
                  { name: "Joseph Lee", awards: ["All State"] },
                  { name: "Alex Zheng", awards: ["All State"] },
                  { name: "Raymond Chen", awards: ["All State"] },
                  { name: "Yinan Chen", awards: ["All State"] },
                  { name: "Yisheng Chen", awards: ["All State"] },
                  { name: "Jason Zhou", awards: ["All State"] },
                ],
              },
              {
                name: "Ricardo Silva Ferierra",
                students: [{ name: "Jeremy Yang", awards: ["All State"] }],
              },
            ],
          },
          other: {
            title: "Additional Outstanding Achievements",
            teachers: [
              {
                name: "Sunny Kim",
                students: [
                  {
                    name: "Erik Lee Christ",
                    awards: ["GMTA Outstanding Performer"],
                  },
                  {
                    name: "Edward Kim",
                    awards: [
                      "GMTA Outstanding Performer Regional, Local and State",
                    ],
                  },
                  { name: "Abigail Kim", awards: ["GMTA"] },
                ],
              },
            ],
          },
        },
      },
    ],
  },
  // "Announcements" cards.
  // Event location lines use the same address as the footer (Suite #525, 10475 Medlock Bridge Road, Duluth).
  events: {
    title: "Announcements",
    description:
      "Join us for our exciting events and activities throughout the year.",
    items: [
      {
        name: "Music Do-Re-Mi Calendar 2026",
        date: "365 days",
        time: "24 x 7",
        location:
          "Music Do-Re-Mi School ~ Recital Hall, Suite #525, 10475 Medlock Bridge Road, Duluth, GA",
        image: "/assets/events/musicdoremi-calendar-2026.png",
        description:
          "Stay updated with our events and activities throughout the year. Check out our calendar for upcoming concerts, recitals, and special events.",
      },
      {
        name: "ACMI Recording Studio OPEN NOW",
        date: "by appointment",
        time: "Contact us through our inquiry form",
        link: "https://forms.gle/oBocXnMwkKkmooQb7",
        location:
          "Music Do-Re-Mi School ~ Recital Hall, Suite #525, 10475 Medlock Bridge Road, Duluth, GA",
        image: "/assets/events/ACMI STUDIO FLYER.png",
        description:
          "Music Do-Re-Mi’s very own recording studio, ACMI recording studio, is now officially open! Run by Berklee student and office manager Tomo, we specialize in recording professional audio and video. With access to our beautiful concert hall (and the grand piano inside) and its naturally pleasing acoustics, as well as professional acoustic treatment from GIK Acoustics, this is the perfect recording service for all of your needs, whether it’s for recitals, auditions, social media, or simply a keepsake. If you’re interested or want to learn more, please click on the flyer above and you’ll be taken to our inquiry form.",
      },
    ],
  },
};
