import type { StudentOutcome } from "./types";

export const staticStudentOutcomes: StudentOutcome[] = [
  {
    title: "Project 1",
    subtitle: "Full Stack Website",
    description:
      "Shubh Safar — a premium self-drive car rental website with location-based car search, a verified fleet, and a quick booking flow with WhatsApp confirmation.",
    student_name: "Dimple Kumari",
    badge_label: "Featured Project",
    badge_tone: "teal",
    tools: ["React", "Node.js", "MongoDB"],
    screenshots: [
      { url: "/outcomes/shubh-safar-home.png", alt: "Shubh Safar home page with car search and premium self-drive rentals hero" },
      { url: "/outcomes/shubh-safar-how-it-works.png", alt: "Shubh Safar booking steps: book your ride in 3–5 minutes" },
      { url: "/outcomes/shubh-safar-fleet.png", alt: "Shubh Safar fleet page listing available cars with prices" },
    ],
    preview_position: "center 85%",
    is_featured: true,
    sort_order: 0,
    published: true,
  },
  {
    title: "Project 2",
    subtitle: "E-commerce Website",
    description:
      "Sthulas Handicraft — an online store for handmade brass, wooden, bamboo, and metal décor with category pages, filters, deals, and bestsellers.",
    student_name: "Varsha",
    badge_label: "E-commerce Website",
    badge_tone: "orange",
    tools: ["Shopify", "Store Setup", "Product Listings"],
    screenshots: [
      { url: "/outcomes/sthulas-banner.png", alt: "Sthulas Handicraft banner: Handcrafted for a Better You" },
      { url: "/outcomes/sthulas-home.png", alt: "Sthulas home page with category menu and natural bamboo banner" },
      { url: "/outcomes/sthulas-bestsellers.png", alt: "Sthulas handmade metal figurines and candle holders on deal" },
      { url: "/outcomes/sthulas-brass.png", alt: "Sthulas Timeless Brass Elegance section" },
      { url: "/outcomes/sthulas-furniture.png", alt: "Sthulas furniture collection of rattan cane chairs and sofas" },
      { url: "/outcomes/sthulas-wooden.png", alt: "Sthulas handmade wooden mugs, coasters, and tableware" },
    ],
    is_featured: false,
    sort_order: 1,
    published: true,
  },
  {
    title: "Project 3",
    subtitle: "E-commerce Website",
    description:
      "LeatherKart — an online leather store with product categories, filters, top-rated picks, offers, and new arrivals for bags, shoes, and accessories.",
    student_name: "Priti",
    badge_label: "E-commerce Website",
    badge_tone: "teal",
    tools: ["React", "Node.js", "MongoDB"],
    screenshots: [
      { url: "/outcomes/leatherkart-home.png", alt: "LeatherKart home page with kids' shoes offer banner" },
      { url: "/outcomes/leatherkart-new-arrivals.png", alt: "LeatherKart new arrivals banner for leather bags" },
      { url: "/outcomes/leatherkart-hero-product.png", alt: "LeatherKart hero product of the month: everyday leather tote" },
      { url: "/outcomes/leatherkart-top-rated.png", alt: "LeatherKart top rated products carousel" },
      { url: "/outcomes/leatherkart-category.png", alt: "LeatherKart leather trays category page with filters" },
    ],
    is_featured: false,
    sort_order: 2,
    published: true,
  },
  {
    title: "Project 4",
    subtitle: "Movie Discovery Website",
    description:
      "onView — a movie browsing website with a featured movies carousel, genre filters, ratings, and search by movie, director, or actor.",
    student_name: "Heer",
    badge_label: "Web App",
    badge_tone: "purple",
    tools: ["React", "JavaScript", "Movie API"],
    screenshots: [
      { url: "/outcomes/onview-home.png", alt: "onView home page with featured movie Oppenheimer" },
      { url: "/outcomes/onview-popular.png", alt: "onView popular movies grid with genre filters and ratings" },
    ],
    is_featured: false,
    sort_order: 3,
    published: true,
  },
  {
    title: "Project 5",
    subtitle: "Task Manager App",
    description:
      "Dash Board — a to-do dashboard to add tasks with reminders, organise them by project, and track daily progress with pending and completed lists.",
    student_name: "Riddhi Agarwal",
    badge_label: "Productivity App",
    badge_tone: "green",
    tools: ["React", "Firebase", "JavaScript"],
    screenshots: [
      { url: "/outcomes/todo-dashboard-today.png", alt: "Dash Board today view with task stats, to-do and completed lists" },
      { url: "/outcomes/todo-dashboard-new-todo.png", alt: "Dash Board new todo dialog with reminder day, time, and project" },
    ],
    is_featured: false,
    sort_order: 4,
    published: true,
  },
];
