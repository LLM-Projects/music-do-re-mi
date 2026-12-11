// data/faculty.ts
// Teachers for the FACULTY page (app/faculty/page.tsx), grouped into tabs.
// To add a teacher: copy one `items` entry in the right category and give it
// title (name), content (bio), image (file in public/assets/faculty/) and languages.
// FIX: every image path now starts with "/" (see data/home.ts for why).
// Text typos fixed below are marked in the notes at the bottom of this file.

export const facultyData = {
  hero: {
    title: "Lessons and Faculty",
    description:
      "Learn how lessons work, then meet our exceptional faculty of professional musicians and educators dedicated to nurturing musical talent",
    // Label for the button near the top of the page.
    buttonText: "Learn about Lessons",
  },

  // ---------------------------------------------------------------------------
  // LESSONS SECTION (shown above the faculty tabs; anchor: /faculty#lessons)
  // ---------------------------------------------------------------------------
  lessons: {
    title: "Lessons",
    intro: "Not sure where to start? Here is what to know before your first lesson.",

    // TRIAL LESSON REQUEST LINK
    // Both "Learn about Lessons" buttons (top of page and after the FAQ) use this
    // one value, so you only change it here.
    //   - For now it goes to our Contact page.
    //   - LATER: paste your Google Form link below, e.g.
    //       "https://forms.gle/XXXXXXXXXXXX"
    //     Links that start with "http" automatically open in a new tab.
    requestLink: "/contact",
    buttonText: "Learn about Lessons",

    // Visible, selectable text. Edit the wording here.
    details: [
      {
        label: "Ages",
        text: "Children ages 4 and up can request a trial lesson.",
      },
      {
        label: "Private trial lesson",
        text: "$45 for 30 minutes.",
      },
      {
        label: "Group violin class",
        text: "Tuesdays from 3:15 to 4:00 p.m. Families can contact us to ask whether the class is a good fit for their child.",
      },
      {
        label: "Location",
        text: "About a five-minute walk from Wilson Creek Elementary. Families are responsible for transportation. We\u2019re in the rear building on the second floor, Suite 525.",
      },
    ],

    // FAQ
    // TO ADD AN ANSWER: type it between the quotes after `answer:` for the
    // question you want. While `answer` is "" (empty) only the question shows
    // on the page. To add another question, copy one { question, answer } pair.
    faq: {
      title: "Lesson FAQ",
      items: [
        {
          question: "Do we need a violin for the first lesson?",
          // ANSWER GOES HERE (replace the empty quotes below):
          answer: "No, for trial lessons for students trying out instruments, ",
        },
        {
          question: "Should my child start with private or group lessons?",
          // ANSWER GOES HERE (replace the empty quotes below):
          answer: "We reccommend private lessons for children who want 1 on 1 time to improve themselves and specific help. We reccommend group lessons for beginners who want to learn the basics and try out the instrument before committing.",
        },
      ],
    },
  },
  // Each category = one tab. `name` is the internal id, `label` is the tab text.
  faculty: {
    title: "Our Faculty",
    categories: [
      {
        // PIANO
        name: "piano",
        label: "Piano",
        items: [
          {
            title: "Irina Jermakyan",
            content:
              "Ms. Irina has over 30 years' experience in educating children and adults of all ages and levels in classical piano. Her educational background is most impressive. As a student, she started her studies at the age of 6, entering a classical piano school in Yerevan, Armenia – a former Soviet Union Republic. At the age of 14, she was admitted to the Tchaikovsky Musical Academy in Yerevan. After graduation, she successfully passed the Komitas Conservatory admittance exams and joined the class of renowned pianist, Professor Georgie Saradjev, earning a Master of Arts degree in Piano Performance and Teaching. Her performance career started at the age of 7 when soloing in her first city performance concert. Since then, Ms. Irina has performed as a soloist and with orchestras for many audiences. Ms. Irina started her pedagogical career while being a student at the Komitas Conservatory. Since then, Irina has educated hundreds of children and adults enrolled in her classes. Many of them have participated and have won professional performance contests. Some of Irina's students have chosen the path of professional performers or educators themselves. Ms. Irina's teaching style combines the best European academic traditions with her abilities to motivate students, build good student-teacher relationships, inject love of music, and esthetic values in general. Her program for piano is unique and innovative, serious, responsible, and result oriented. She emphasizes the development of the student's musical abilities through a well-balanced and well-thought-out program, which covers Baroque, Classical, Romantic, and Contemporary music with the following: various piano technique exercises, music theory, ear training, memory skills, sight-reading, piano ensembles, and public performance skills",
            image: "/assets/faculty/irina.jpg",
            languages: ["English", "Russian"],
          },
          {
            title: "Joyce Doyle",
            content:
              "Ms. Joyce Doyle grew up in Chattanooga, Tennessee. She earned her BM from Oberlin Conservatory in Oberlin, Ohio, with a major in piano performance and a minor in organ. During her studies, she participated in a Junior Year Abroad program in Salzburg, Austria, where she studied at the Mozarteum Akademie für Musik und Darstellende Kunst. Ms. Doyle has also lived in Austria and Japan for extended periods. With many years of teaching experience, she has served as a church pianist at several churches. She has taught both group and private lessons for Steinway Piano Co., working with both adults and children. Ms. Doyle is a member of MTNA, NGPT, and NFMC. She is available to teach students of all ages and skill levels, from beginners to advanced pianists.",
            image: "/assets/faculty/joyce-doyle.png",
            languages: ["English"],
          },
          {
            title: "Paul Chen",
            content:
              "Mr. Paul Chen (American Chinese Pianist) has over 30 years of experience teaching classical piano and piano theory. He currently teaches in the Duluth and Johns Creek community at Music Do-Re-Mi with 2025 being his 17th year. He is active as a world class piano soloist and chamber musician. He attended China Central Conservatory of Music where he earned his master's degree in classical piano. His students have attended several national and international piano competitions, where they earned outstanding achievements.",
            image: "/assets/faculty/paul-chen.jpg",
            languages: ["English", "Mandarin Chinese"],
          },
          {
            title: "Sunny Kim",
            content:
              "Sunny Kim is a pianist, arranger, and educator with over 22 years of teaching experience. She has earned her Master of Music degree on a full scholarship from Florida Atlantic University, where she studied piano performance with Dr. Irena Kofman and composition with Dr. Stuart Glazer. She currently teaches music in public schools in Gwinnett County and Fulton County, and serves as a collaborative pianist for women’s vocal ensembles and the Georgia choir community. She has also worked as a collaborative pianist for orchestras, high school and college choirs, and is active in orchestral arranging. In addition, she directs a student band and teaches piano and theory in Georgia.",
            image: "/assets/faculty/sunny-kim.png",
            languages: ["English", "Korean"],
          },
          {
            title: "Patty (Kuopei) Chen",
            content:
              "Mrs. Patty Chen has over 30 years of experience with teaching classical piano and piano theory to children and adults. She attended the Taipei National University of the Arts and began her teaching career in Taiwan. She currently teaches in the John's Creek community at Music Do-Re-Mi, with this year being her 25th year with the studio. She was one of two teachers that helped this studio grow when it first opened its doors. Mrs. Patty's students participate in the National Federation of Music Club annually. Students consistently receive superior awards and honorable mentions at the concerto. Aside from the federation and winter recitals, many of Mrs. Patty's students practice diligently and study hard to participate in ABRSM (The Associated Board of the Royal Schools of Music). Students have been invited to the 'High Score Concerts' based on their stellar performances. It is the true passion of Mrs. Patty to share the world of piano and classical music with curious minds of all ages. Her approach is rooted in fostering a strong foundation of musical technique while also nurturing creativity and self-expression. Known for her patience, enthusiasm, and commitment to her craft, Mrs. Patty believes in the power of music to enrich lives and is devoted to helping every student reach their fullest potential on the piano.",
            education: "Bachelors - Taipei National University",
            experience:
              "Has been teaching piano for 25+ years and has sent many students to NFMC and ABRSM",
            associations: [
              "National Federation of Music Club",
              "Associated Board of the Royal Schools of Music",
            ],
            image: "/assets/faculty/patty-kuopei-chen.JPEG",
            languages: ["English", "Mandarin Chinese"],
          },
          {
            title: "Sunhee Hwang",
            content:
              "Ms. Sunhee Hwang is a dedicated and passionate piano instructor with over 30 years of teaching experience. She holds a Bachelor of Arts in Music from Rollins College and has completed extensive certification training in Suzuki Piano Pedagogy at the University of Miami, University of Wisconsin-Stevens Point, and Converse College. In addition, she is certified in Musikgarten early childhood music education.",
            image: "/assets/faculty/sunhee-hwang.jpg",
            languages: ["English", "Korean"],
          },
          {
            title: "Hu Chen",
            content:
              "Ms. Hu Chen is an experienced music teacher having taught piano and voice for over 15 years. She earned her Bachelor of Arts in Piano Pedagogy from Wuhan Conservatory of Music and has won numerous awards including the Gold Prize in Pearl River Cup Piano Competition, Young Maestro International Competition and Silver Prize in Professional Skills Pentathlon Competition. Several of her students have been recognized as well. Her students span the ages of 4 to 60. She teaches classical, contemporary, and performance piano as well as music theory.",
            image: "/assets/faculty/huchen photo.jpeg",
            languages: ["English", "Mandarin Chinese"],
          },
          {
            title: "Joy (Hsin Hui) Gilmore",
            content:
              "Hsin Hui “Joy” Gilmore is a Taiwanese‐American pianist and classical composer with over 45 years of teaching and performing experience, known for her vibrant, student‐centered approach and lifelong dedication to musical artistry. She holds a Bachelor’s degree in piano performance and church music and is certified in Carl Orff Pedagogy, blending strong classical foundations with creative, engaging methods that inspire learners of all ages. As a distinguished educator with the National Federation of Music Clubs (NFMC), Joy has guided her students to earn Superior Ratings and the coveted NFMC Artistry Award every single year since 2019—a testament to her exceptional instruction, meticulous attention to detail, and unwavering commitment to developing confident, expressive musicians.",
            image: "/assets/faculty/hsin-hui-gilmore.png",
            languages: ["English", "Mandarin Chinese"],
          }
        ],
      },
      {
        // FLUTE
        name: "flute",
        label: "Flute",
        items: [
          {
            title: "Bonnie Kim",
            content:
              "Native of Seoul, Korea, Bonnie Bo-Kyung Kim started her music studies with piano. After moving with her family to Tokyo, Japan, she began her flute studies. When she returned to Seoul, she graduated from Seoul Arts High School. Ms. Kim continued her study in Paris and New York earning her Master degree and Professional studies degree from the Manhattan School of Music. As a student, Ms. Kim won numerous prizes, including the Bellin, Nerini, l'UFAM, and the Young Artist Competition in France. Ms. Kim has performed often in France, New York and in Seoul, including solo and chamber performances in Carnegie Weil Recital Hall and Alice Tully Hall in New York. Much of Ms. Kim's music career has been devoted to teaching young flutists. Prior to joining Music DoReMi, she was a member of the faculty of Manhattan School of Music, Preparatory Division. During that time Ms. Kim guided numerous students into America's most prestigious music conservatories, including The Juilliard School, Curtis Institute, Manhattan School of Music, Oberlin, and Mannes Conservatory. Her students won many prestigious competitions including NFA. Ms. Kim has served as a director of International Flute Institute of New York Summer Music Festival and adjunct faculty at Christopher Newport University and Old Dominion University.",
            image: "/assets/faculty/bonnie.jpg",
            languages: ["English", "Korean"],
          },
          {
            title: "Quinny Ou",
            content:
              "Quinny Ou holds a Bachelor of Music degree in Flute Performance from Penn State University and Masters of Music degree in Flute Performance from University of Northern Iowa. He has also completed all coursework for a Doctoral Music degree program at Florida State University. Quinny has been teaching flute privately for over 10 years, where he helped many students win their all-state auditions, college auditions, as well as other regional competitions. As an international musician, Quinny has appeared as a performer in North America, Europe, as well as South America. At the age of 19, Quinny made his New York City solo debut in Merkin Hall at the Kaufman Music Center. He is also an active member of the National Flute Association, Florida Flute Association and Atlanta Flute Club. Quinny served as a judge for several flute competitions including Florida Flute Association and Iowa All-State Flute Workshops. Quinny is also a scholarship winner for multiple flute festivals such as Arosa Music Festival in Switzerland, CLAZZ Music Festival in Italy and the Summer@Eastman program. In 2020, Quinny was selected as a winner for the Advanced Masterclass Competition at FFA.",
            image: "/assets/faculty/quinny-ou.png",
            languages: ["English", "Mandarin Chinese"],
          }
        ],
      },
      {
        // VIOLIN / VIOLA
        name: "violin",
        label: "Violin/Viola",
        items: [
          {
            title: "David Chong",
            content:
              "Mr. David Chong has a Bachelors and Masters in violin performance at Georgia State University where he served as Concertmaster with the University Orchestra. During his several decades of teaching, many of his students have auditioned in youth orchestras such as ASYO, ESYO, MYSO, All-State Orchestra and many other youth orchestras as principal and concertmaster; some even performed solos with orchestras. Mr. Chong has performed with many of the orchestras such as Atlanta ballet/pops, Macon, Savannah, Albany, Valdosta, New Atlanta, Lawrenceville, Georgia, Columbus, Dekalb, and many other symphony orchestras not listed. Currently Mr. Chong is serving as concertmaster with New Atlanta, and Lawrenceville Symphony Orchestra.",
            image: "/assets/faculty/david-chong.jpg",
            languages: ["English", "Korean"],
          },
          {
            title: "Marina Dmitriyev",
            content:
              "Marina Dmitriyev has over 40 years of experience teaching Violin and Piano with traditional and Suzuki methods of all levels, beginners through advanced. She earned her degree in Violin Performance and Music Education from Music Conservatory in Saint Petersburg, Russia and received Suzuki Pedagogy training with Mary Cay Neal at SUNY Buffalo, NY. As a professional violinist, she performed with Buffalo Philharmonic Orchestra, Buffalo Opera Company, Western NY Chamber Players, and Gwinnett Symphony orchestra in Georgia. She is a member of Suzuki Association of Americas and NY State Music Teacher Association. Her philosophy is that the gift of music is for everyone and strives to bring out the best in each of her students.",
            image: "/assets/faculty/marina-dmitriyev.png",
            languages: ["English", "Russian"],
          },
          {
            title: "Ian Smith",
            content:
              "Ian Smith is a violist from Fayetteville, Georgia. Since starting viola at the age of 10, his love for the instrument has grown immensely.  Ian received both his Bachelors and Masters degrees in Viola Performance from Georgia State University in 2018 and 2020 respectively, studying with Tania Maxwell Clements. Since graduating in 2020, Ian has performed with the Rome Symphony Orchestra, Carroll Symphony Orchestra, Griffin Choral Arts, and the Gainesville Theater Alliance. He also plays in various string quartets at weddings across Georgia. He has been teaching private lessons in the north Atlanta area for three years, including running viola sectionals at Northview High School.",
            image: "/assets/faculty/ian-smith.jpg",
            languages: ["English"],
          },
          {
            title: "Hiyori Williams",
            content:
              "Hiyori Williams is a violinist and educator who combines professional performance experience with a personalized approach to teaching. She earned her Bachelor of Music in Violin Performance, graduating cum laude from Columbus State University’s Schwob School of Music, where she studied with Boris Abramov and Samuel Vargas. Her performance credits include the LaGrange Symphony Orchestra, Albany Symphony Orchestra, and Schwob Opera Orchestra, as well as an appearance with pianist and composer Zade Dirani at Atlanta Symphony Hall. Since 2020, Hiyori has taught violinists of all ages and skill levels, successfully preparing students for selection to All-State Orchestra. She has also coached chamber ensembles at Martha Stilwell School of the Arts. Her teaching emphasizes technical precision, musical understanding, and expressive playing, with instruction tailored to each student’s strengths and goals.",
            image: "/assets/faculty/hiyori.jpg",
            languages: ["English"],
          },
        ],
      },
      {
        // CELLO
        name: "cello",
        label: "Cello",
        items: [
          {
            title: "Ayu Wang",
            content:
              "Ayu Wang is an American Chinese Cellist and Faculty Member of the Shanghai Conservatory of Music.  Ms. Ayu is active on the world stage as a Solo and Chamber music cellist and improvisation musician.",
            image: "/assets/faculty/ayu-wang.png",
            languages: ["English", "Mandarin Chinese"],
          },
          {
            title: "Aria Posner",
            content:
              "Aria Posner is an Atlanta-based cellist and teacher. She holds a Master's degree in Cello Performance from the Royal Academy of Music in London, where she studied with Robert Cohen, and a Bachelor’s degree in Cello Performance from the Cleveland Institute of Music, where she studied with Dr. Melissa Kraut. At CIM, she earned a minor in Suzuki Pedagogy and completed long-term teacher training with Abbey Hansen, becoming certified in all 10 Suzuki books. Aria holds positions with the Greenville Symphony Orchestra and Columbus Symphony Orchestra and performs regularly with the Atlanta Ballet, Atlanta Opera, Atlanta Pops Orchestra, and other orchestras throughout the Southeast. In addition to her orchestral performance career, she is the orchestra director at Academe of the Oaks, maintains a private studio, and is a co-founder of the award-winning piano trio, Trio Thalassa.",
            image: "/assets/faculty/aria-posner.JPG",
            languages: ["English"],
          },
          {
            title: "Daniel Kim",
            content:
              "Daniel Kim is the Orchestra Director of Paul Duke STEM High School in Gwinnett County Public Schools. He received his Bachelor of Music Education degree from Kennesaw State University as a Dean’s List Student. With over a decade of public string education and private cello and double bass lesson experience, Mr. Kim’s students have performed for the likes of the GMEA All-State Orchestra, Gwinnett County Youth Symphony Orchestra, and the Metropolitan Youth Symphony Orchestra. He also enjoys clinician work for events such as the annual GCPS 6th Grade Honor Orchestra and works for other local schools.",
            image: "/assets/faculty/daniel-kim.jpg",
            languages: ["English"],
          },
          {
            title: "Angie Kim",
            content:
              "Angie Kim is a cellist and music educator with more than 20 years of teaching experience. She has studied piano pedagogy as an exchange student in St. Petersburg, Russia, and completed the Suzuki Pedagogy Program at the Lamont School of Music. She holds a music performance degree from Towson University in Maryland and has performed on a concert tour of Spain, including Barcelona and six other cities, and has played with the Anne Arundel County Orchestra under conductor Anna Binneweg, as well as the Emory University Orchestra and the Alpharetta Symphony. Through Vivo Music & Art and her own studio, Angie’s Music Studio, she leads a cello ensemble and teaches private cello and piano students of all levels, preparing many for GMEA All-State Orchestra auditions. As a member of the National Federation of Music Clubs, Angie is dedicated to helping each student build strong technique and a lasting love of music.",
            image: "/assets/faculty/angie-kim.png",
            languages: ["English", "Korean"],
          }
        ],
      },
      {
        // CLARINET & SAXOPHONE
        name: "clarinet",
        label: "Clarinet & Saxophone",
        items: [
          {
            title: "Jay Webler",
            content:
              "Mr. Jay Webler performed in Air Force Bands for Ten years. During that time, he studied Music Theory through the Navy School of Music. He studied with the Principal Clarinetist of the Atlanta Ballet for 4 years and has been teaching full time in the Atlanta area for the last 25 years. His students have been accepted at UGA, Kennesaw State, & Indiana University just to name a few. Many of his students have performed in the ASYO, AYWS, MAYWE, and the summer Carnegie Hall Program. Mr. Webler has typically had 8 – 12 students annually in All State for the last 20 years.",
            image: "/assets/faculty/jay-webler.png",
            languages: ["English"],
          },
        ],
      },
      {
        // GUITAR
        name: "guitar",
        label: "Guitar",
        items: [
          {
            title: "Scott Plato",
            content:
              "Mr. Scott Plato received his Bachelor's degree in Classical Guitar Performance from Georgia State University under the instruction of John Sutherland, a protege of Andres Segovia. Scott then completed a Master of Music degree from Adams State University in Alamosa, Colorado. His book on guitar improvisation, 'Creating Guitar Solos,' is now being sold worldwide on www.lulu.com. Previous collaborations have included performances with members of the Atlanta Symphony and the Atlanta Ballet Orchestra. Scott currently maintains a busy schedule as a performer and teacher in the Atlanta area. He is a guitar instructor at Oxford College of Emory and he teaches music courses online for the University System of Georgia. Scott is endorsed by Augustino LoPrinzi Guitars, Peterson Tuners, Boveda (Guitar Humidifiers), and KNA Pickups. Scott is also endorsed by and performs with Hannabach strings. Hannabach strings are handmade in Egglkofen, Germany. Scott was also a former voting member for the Grammy Awards. In 2017 Scott released a solo CD 'Sacred Music on Solo Guitar'. Scott has performed internationally on concert series in locations from the USA to the UK. He is currently on staff as a guitarist at the Northeast Georgia Health System in the Arts In Healthcare Department.",
            image: "/assets/faculty/scott-plato.jpg",
            languages: ["English", "Italian"],
          },
          {
            title: "Jordan Dumas",
            content:
              "Jordan Michael Dumas is a musician and audio professional with four years of teaching and performing experience. He specializes in jazz, rock, pop, and country, working as a bassist with several top corporate bands while guiding students in bass guitar, double bass, guitar, ukulele, and beginner piano. Whether mixing full bands live or in the studio, Jordan is dedicated to delivering clear, dynamic sound. He also designs and builds custom acoustic treatments for studios, game rooms, and movie rooms. With an Associate Degree in The Science and Art of Mixing and Mastering from the Atlanta Institute of Music and Media, he is now preparing to launch his own recording studio.",
            image: "/assets/faculty/jordan-dumas.jpg",
            languages: ["English"],
          },
          {
            title: "Aaron Richard",
            content:
              "Aaron Richard is an Atlanta-based singer-songwriter with over a decade of experience in music performance, theory, and production. He is fluent in traditional notation in treble & bass clef, guitar/ukulele/bass guitar tablature, and modern chord structures (the 'Universal Chord Families', the 'Circle of Fifths', & the 'Nashville Number System'). He currently specializes as a by-instrument instructor for students interested in learning Acoustic & Electric Guitar, Bass Guitar, Ukulele, and Trombone. He also offers rudimentary music theory in tandem with guided curricula to further encourage and guide students towards a healthy development of instrumental proficiency, in addition to musical literacy.",
            image: "/assets/faculty/aaron-richard.jpeg",
            languages: ["English"],
          },
          {
            title: "Gokul Parasuram",
            content:
              "Gokul Parasuram is an experienced guitar instructor and performing musician serving the Alpharetta and Roswell communities. With a strong background in jazz theory from Georgia State University, Gokul brings both academic knowledge and real-world performance experience to his teaching. As a versatile guitarist, he has experience performing across a wide range of musical styles, including jazz, rock, punk, shoegaze, and more. This diverse musical background allows him to tailor lessons to each student’s individual interests, goals, and learning style. Gokul welcomes students of all ages and skill levels, from complete beginners building a strong foundation to more advanced players looking to deepen their understanding of technique, improvisation, music theory, and performance. His goal is to help each student develop confidence, musicianship, and a lasting enjoyment of playing guitar.",
            image: "/assets/faculty/gokul-parasuram.png",
            languages: ["English"],
          }
        ],
      },
      {
        // DRUMS
        name: "drums",
        label: "Drums",
        items: [
          {
            title: "Noah Samuelson",
            content:
              "Mr. Noah Samuelson, an active musician and educator, has been serving the communities of Middle and North Georgia since 2015. As a percussionist, Mr. Samuelson has performed throughout the United States and Europe with notable performances at PASIC in 2018 and the IPCL in 2022. He works with the Alpharetta Symphony Orchestra as principal percussionist and development coordinator. Since 2021, Mr. Samuelson has been a clinician and instructor to Henry, Fayette, and Coweta County schools, teaching percussion techniques to middle and high school students. He has been a percussion instructor for the East Coweta Indoor Percussion and East Coweta Marching Indians for the past two seasons. Mr. Samuelson also holds a successful private lessons studio, with several students in the GMEA District and All-State Honor Bands annually. Mr. Samuelson holds a bachelor’s in music from Georgia State University and a master’s in music from the University of Illinois Urbana-Champaign.",
            image: "/assets/faculty/noah.JPEG",
            languages: ["English"],
          },
        ],
      },
      {
        // VOCAL
        name: "vocal",
        label: "Vocal",
        items: [
          {
            title: "Shihan Wang",
            content:
              "Shihan Wang has Master’s in Vocal Performance (Bel Canto), Zhejiang Conservatory of Music (2016); featured vocalist in major national concerts and opera productions (Mozart’s Le Nozze di Figaro – Contessa); award-winning bel canto singer with multiple national and international prizes; experienced instructor specializing in bel canto training, children’s vocal education, choir direction, and stage performance coaching.",
            image: "/assets/faculty/shihan-wang.png",
            languages: ["English"],
          },
        ],
      },
      {
        // MUSIC PRODUCTION
        name: "music-production",
        label: "Music Production",
        items: [
          {
            title: "Tomo (Zhiyang) Shu",
            content:
              "Tomo (Zhiyang) Shu is a pianist, producer, and audio engineer with over 20 years of piano experience and over 5 years of music production experience. He graduated from Boston University with a Bachelor’s in Music, where he studied a blend of multidisciplinary studies including music theory, music history, and music education, and he is currently pursuing a Master’s in Music Production at Berklee College of Music under instruction of Grammy-winning professors such as Enrique Gonzalez Müller and John Whynot. Born in Japan, raised in China, and educated in the United States, Tomo comes from a diverse and multicultural background, with a deep understanding of each country’s unique cultures. As a result, he is able to blend the musical influences from the pop music of each country and bring a unique sound to any production and mix he works on. As an audio engineer, Tomo is familiar with a variety of microphones, mic placements, and recording techniques, and he understands the fundamentals of many instruments. Since the start of his journey in 2020, he has produced and mixed over 50 projects for both himself as well as for other independent musicians, achieving tens of thousands of plays combined on streaming platforms. His philosophy is striving to always maximize the emotions behind every recording he captures and in every production he’s a part of.",
            image: "/assets/faculty/zhiyang-shu.png",
            languages: ["English", "Mandarin Chinese"],
          },
        ],
      },
    ],
  },
  // Call-to-action box at the bottom of the page.
  cta: {
    title: "Ready to Start Your Musical Journey?",
    description:
      "Contact us today to schedule a free consultation and learn more about our programs.",
    buttonText: "Contact Us",
    buttonLink: "/contact",
  },
};

// Text fixes made in this version: "Joyce Doyal" -> "Joyce Doyle" (3 places; the card
// title, image file and news page all use Doyle); "Gold Price" -> "Gold Prize";
// "Julliard" -> "Juilliard"; "6 th" -> "6th"; Sunny Kim's bio began "Is a pianist..." (name added);
// missing spaces after two full stops in Patty Chen's bio.
