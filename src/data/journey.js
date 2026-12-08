// ✏️ Edit this file to add or change journey entries.
// Each entry needs a unique `slug` (used in the URL).
// `phase` must be one of the values in PHASES below.
// `cover` is optional: put an image in /public and use e.g. "/covers/ojt-day1.jpg".
// Entries are shown in the order they appear here (oldest first).

export const PHASES = ["1st Year", "2nd Year", "3rd Year", "4th Year", "OJT"];

export const journey = [
  {
    slug: "first-day-of-college",
    title: "Day One: Walking Into Computer Science",
    phase: "1st Year",
    date: "2023-08-14",
    excerpt:
      "I picked Computer Science without really knowing what it meant. Here's how the first week went.",
    content: [
      "I still remember walking into my first class with zero idea of what an algorithm was. Some of my classmates had been coding since high school, and honestly, I felt a little behind.",
      "Our first subject was Introduction to Computing. We learned how computers work from the inside — binary, hardware, and the basics of how a program runs.",
      "Looking back, the biggest lesson from that week was simple: everyone starts somewhere. Feeling lost is part of the process.",
    ],
    tags: ["first year", "beginnings"],
  },
  {
    slug: "hello-world",
    title: "My First \"Hello, World!\"",
    phase: "1st Year",
    date: "2023-10-02",
    excerpt:
      "Two words on a black terminal screen, and somehow it felt like magic.",
    content: [
      "In Computer Programming 1 we wrote our very first program. It printed \"Hello, World!\" — nothing fancy, but seeing my code actually run was a moment I won't forget.",
      "From there we moved on to variables, conditions, and loops. I spent a lot of nights fixing small syntax errors and wondering why my loop never ended.",
      "That semester taught me patience, and that reading error messages carefully saves a lot of time.",
    ],
    tags: ["programming", "basics"],
  },
  {
    slug: "data-structures",
    title: "Surviving Data Structures & Algorithms",
    phase: "2nd Year",
    date: "2024-11-18",
    excerpt:
      "Linked lists, stacks, trees — the subject that made me think like a programmer.",
    content: [
      "Second year was when things got serious. Data Structures and Algorithms pushed me to think about how data is organized and why some solutions are faster than others.",
      "Trees and recursion were the hardest for me. I drew a lot of diagrams on paper before things finally clicked.",
      "This subject changed the way I approach problems: break it down first, then code.",
    ],
    tags: ["DSA", "problem solving"],
  },
  {
    slug: "first-group-project",
    title: "Our First Real Group Project",
    phase: "2nd Year",
    date: "2025-03-10",
    excerpt:
      "Building a working system with a team taught me more than any lecture.",
    content: [
      "For our final project, our group built a simple management system with a database. It was the first time I worked on code with other people.",
      "We learned the hard way why version control matters — we overwrote each other's work more than once before we started using version control properly.",
      "Communication, splitting tasks, and meeting deadlines turned out to be as important as the code itself.",
    ],
    tags: ["teamwork", "database"],
  },
  {
    slug: "web-development",
    title: "Discovering Web Development",
    phase: "3rd Year",
    date: "2025-09-15",
    excerpt:
      "Building websites and seeing them come to life — I finally found the area I enjoy most.",
    content: [
      "Third year introduced me to web development, and I got hooked. Being able to see my work in the browser instantly was so satisfying.",
      "I started with the basics of structuring and styling web pages, then learned how to make them interactive, and later explored modern tools on my own through tutorials and side projects.",
      "This is also when I started building small personal projects just for fun, which helped me learn faster than anything else.",
    ],
    tags: ["web dev", "side projects"],
  },
  {
    slug: "thesis-journey",
    title: "The Thesis Grind",
    phase: "4th Year",
    date: "2026-08-24",
    excerpt:
      "Proposal defense, sleepless nights, and a lot of revisions.",
    content: [
      "Capstone and thesis were the biggest challenge of my college life so far. From choosing a topic to defending the proposal, every step had pressure.",
      "Our panel gave us a long list of revisions, and at first it felt discouraging. But each comment made our system better.",
      "I learned how to research properly, document a system, and present technical work in front of people.",
    ],
    tags: ["thesis", "capstone"],
  },
  {
    slug: "ojt-first-day",
    title: "First Day of OJT",
    phase: "OJT",
    date: "2026-10-05",
    excerpt:
      "New office, new people, and a real codebase. Nervous and excited at the same time.",
    content: [
      "My On-the-Job Training finally started. On the first day we were introduced to the team, the company's tools, and the projects we'd be helping with.",
      "Seeing a real production codebase for the first time was overwhelming — it was so much bigger than any school project.",
      "My goal for this OJT: ask questions, take notes, and absorb as much as I can.",
    ],
    tags: ["OJT", "first day"],
  },
  {
    slug: "ojt-lessons",
    title: "What OJT Taught Me So Far",
    phase: "OJT",
    date: "2026-11-23",
    excerpt:
      "Real tasks, real deadlines, and the lessons school couldn't fully teach.",
    content: [
      "A few weeks in, I've been assigned actual tasks: fixing bugs, building small features, and reviewing how others write code.",
      "The biggest lessons so far: read the existing code before writing new code, communicate early when stuck, and test your work before saying it's done.",
      "I'm grateful for supervisors and teammates who are patient with interns. This experience is shaping the kind of developer I want to be.",
    ],
    tags: ["OJT", "growth", "teamwork"],
  },
];

export const getEntry = (slug) => journey.find((e) => e.slug === slug);

export const formatDate = (iso) =>
  new Date(iso + "T00:00:00").toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
