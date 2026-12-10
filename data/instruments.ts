// data/instruments.ts
// Text, prices and images for the INSTRUMENTS page (app/instruments/page.tsx).
// Prices are plain strings; the page adds the "$" and "/month" for credits and
// rental price. Leave rentalPrice or purchasePrice as "" to hide that line.

export const instrumentsData = {
  // Page banner.
  hero: {
    title: "Instruments for Rent and Purchase",
    description:
      "Providing instruments for rental and purchase in Duluth and the Johns Creek area for over 30 years",
  },
  // Rent-to-own bullet points + photo (the long intro paragraph is written directly in the page file).
  rent: {
    title: "RENT-TO-OWN Program",
    description: "",
    benefits: [
      "Low monthly rates: Our rental plans are designed to be affordable and flexible, making it easy for you to get started with music.",
      "No large upfront costs: We offer a variety of rental plans to fit your budget, so you can start playing without breaking the bank.",
      "Payments count towards ownership.",
      "Flexible upgrade options for growing musicians.",
      "Quality instruments that support successful learning.",
    ],
    image:
      "https://media.istockphoto.com/id/894058154/photo/musical-instruments.jpg?s=612x612&w=0&k=20&c=uB0TFyqeY1wu1BPyH2EB7NMoOCaSb86pk7YNQ5QVCGQ=",
    imageAlt: "Musical instruments available for rent",
  },
  // One entry per instrument card. creditsReceived = part of the rent that counts toward buying it.
  instruments: {
    title: "Available Instruments",
    items: [
      {
        name: "Violins",
        description:
          "Available in different sizes for different ages and levels",
        creditsReceived: "17",
        rentalPrice: "25",
        purchasePrice: "$650 - $8000",
        image:
          "/assets/instruments/violins.png",
      },
      {
        name: "Violas",
        description:
          "Available in different sizes for different ages and levels",
        creditsReceived: "17",
        rentalPrice: "25",
        purchasePrice: "$650 - $8000",
        image:
          "/assets/instruments/viola.png",
      },
      {
        name: "Cellos",
        description:
          "Available in different sizes for different ages and levels",
        creditsReceived: "35",
        rentalPrice: "45",
        purchasePrice: "$650 - $8000",
        image:
          "/assets/instruments/cello.png",
      },
      {
        name: "Flutes",
        description:
          // FIX: the old text ("sizes 1/4 ... 4/4", "fingerstyle playing") was copied from a
          // guitar/violin listing and doesn't describe flutes. Replace with your own wording if you like.
          "Available for different ages and levels. Perfect for classical music and band.",
        creditsReceived: "35",
        rentalPrice: "45",
        purchasePrice: "$500 - $6000",
        image:
          "/assets/instruments/flute.jpg",
      },
      {
        name: "Clarinets",
        description:
          "Available in different sizes for different ages and levels",
        creditsReceived: "35",
        rentalPrice: "45",
        purchasePrice: "$500 - $6000",
        image:
          "/assets/instruments/clarinet.jpg",
      },
      {
        name: "Saxophones",
        description:
          "Available in different sizes for different ages and levels",
        creditsReceived: "35",
        rentalPrice: "45",
        purchasePrice: "$700 - $1200",
        image: "/assets/instruments/altosax.jpg",
      },
      {
        name: "Trumpets",
        description:
          "Available in different sizes for different ages and levels",
        creditsReceived: "35",
        rentalPrice: "45",
        purchasePrice: "",
        image:
          "/assets/instruments/trumpets.png",
      },
      {
        name: "Trombones",
        description:
          "Available in different sizes for different ages and levels",
        creditsReceived: "35",
        rentalPrice: "45",
        purchasePrice: "",
        image:
          "/assets/instruments/trombone.png",
      },
      {
        name: "Guitars",
        description:
          "Available in different sizes for different ages and levels",
        creditsReceived: "17",
        rentalPrice: "25",
        purchasePrice: "$200",
        image: "/assets/instruments/guitar.png",
      },
      {
        name: "Double Bass",
        description:
          "Available in different sizes for different ages and levels",
        creditsReceived: "60",
        rentalPrice: "76",
        purchasePrice: "$1200",
        image:
          "/assets/instruments/doublebass.png",
      },
    ],
  },
  // Rental plans, process steps and policies below are currently NOT shown on the site (sections commented out in the page).
  plans: {
    title: "Rental Plans",
    items: [
      {
        title: "Monthly Plan",
        description: "Perfect for trying out an instrument",
        price: "Varies",
        period: "month",
        badge: "Most Flexible",
        features: [
          "Month-to-month commitment",
          "Basic maintenance included",
          "Return anytime with no penalty",
          "Size exchanges as needed",
        ],
        buttonText: "Choose Plan",
        buttonVariant: "outline",
      },
      {
        title: "Semester Plan",
        description: "Ideal for school-year rentals",
        price: "10% Off",
        period: "monthly rate",
        badge: "Most Popular",
        features: [
          "4-month minimum commitment",
          "Full maintenance included",
          "One free service check-up",
          "Size exchanges as needed",
          "Option to apply 50% of payments toward purchase",
        ],
        buttonText: "Choose Plan",
        buttonVariant: "default",
        highlighted: true,
      },
      {
        title: "Annual Plan",
        description: "Best option for long-term rentals",
        price: "20% Off",
        period: "monthly rate",
        badge: "Best Value",
        features: [
          "12-month commitment",
          "Premium maintenance package",
          "Two free service check-ups",
          "Size exchanges as needed",
          "Option to apply 75% of payments toward purchase",
          "Free basic accessories kit",
        ],
        buttonText: "Choose Plan",
        buttonVariant: "outline",
      },
    ],
  },
  process: {
    title: "How Our Rental Process Works",
    items: [
      {
        step: "1",
        title: "Choose Your Instrument",
        description:
          "Browse our selection and select the instrument you want to rent.",
      },
      {
        step: "2",
        title: "Select a Plan",
        description:
          "Pick the rental plan that best fits your needs and budget.",
      },
      {
        step: "3",
        title: "Complete Application",
        description:
          "Fill out our rental application form online or in person.",
      },
      {
        step: "4",
        title: "Pick Up & Play",
        description:
          "Pick up your instrument from our school and start making music!",
      },
    ],
  },
  policies: {
    title: "Rental Policies",
    items: [
      {
        policy: "Damage Protection",
        details:
          "Optional damage protection plan available for $5 covers accidental damage. Without protection, renter is responsible for all repairs beyond normal wear and tear.",
      },
      {
        policy: "Maintenance",
        details:
          "Regular maintenance is included in all rental plans. Additional repairs due to misuse or neglect will be charged separately.",
      },
      {
        policy: "Early Returns",
        details:
          "Monthly plans can be returned anytime. Semester and annual plans may be subject to an early termination fee if returned before the minimum commitment period.",
      },
      {
        policy: "Late Payments",
        details:
          "Payments are due on the 1st of each month. A $15 late fee applies after the 10th day.",
      },
      {
        policy: "Rent-to-Own",
        details:
          "A portion of rental payments can be applied toward the purchase of a new instrument. See specific plans for details.",
      },
    ],
  },
  // Bottom call-to-action box.
  cta: {
    title:
      "Start your musical journey today—no strings attached (unless it's a violin, of course)! 🎶",
    description:
      "Ready to rent your first instrument? Stop by our location in Duluth, GA (rear building, Suite 525), or contact us to learn more about our rental options!",
    buttons: [
      { label: "Contact Us", href: "/contact" },
      // Link to the Lessons section (trial lesson details) on the Lessons and Faculty page
      { label: "Lessons and Teachers", href: "/faculty#lessons" },
      { label: "Latest Updates", href: "/news" },
    ],
  },
};
