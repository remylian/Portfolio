export type ProjectTheme = "link-1" | "link-2" | "link-3";

export type ProjectCategory = "client" | "personal" | "school";

export type ProjectStatus =
  | "in-progress"
  | "completed"
  | "maintained"
  | "prototype";

export type Project = {
  id: number;
  title: string;
  category: ProjectCategory;
  theme: ProjectTheme;
  status: ProjectStatus;

  logoSrc: string;
  logoAlt: string;

  bg: string;

  transform: string;
  mobileTransform: string;

  z: string;
  origin: string;

  repoUrl?: string;
  liveUrl?: string;

  shortDescription: string;
  imageSrc: string;
  imageAlt: string;
  imageCaption: string;

  infoTitle: string;
  infoContent: string;
};

const DECK_CARD_BG =
  "bg-[#0b1020] bg-gradient-to-br from-violet-500/20 via-transparent to-cyan-400/15";

export const projects: readonly Project[] = [
  {
    id: 1,
    title: "Rainydays",
    category: "school",
    theme: "link-1",
    status: "completed",

    shortDescription:
      "A responsive storefront for outdoor jackets, built as an early HTML and CSS course assignment with focus on layout, structure, and clear product presentation.",

    imageSrc: "/assets/rainydays-logo.svg",
    imageAlt: "Rainydays project logo",
    imageCaption:
      "Rainydays — responsive storefront concept for outdoor jackets.",

    logoSrc: "/assets/rainydays-logo.svg",
    logoAlt: "Rainydays logo",

    bg: DECK_CARD_BG,

    transform: "translate-x-[15px] rotate-[2deg]",
    mobileTransform:
      "max-[900px]:translate-x-[0%] max-[900px]:translate-y-[-15%] max-[900px]:rotate-0",

    z: "z-50",
    origin: "origin-bottom-center",

    repoUrl: "https://github.com/remylian/html-css-course-assignment-remylian",
    liveUrl: "https://remylian.github.io/html-css-course-assignment-remylian/",

    infoTitle: "Rainydays",
    infoContent:
      "Rainydays was my first course project: a responsive storefront for an outdoor jacket brand.\n\n" +
      "What I built:\n" +
      "- A multi-page storefront structure\n" +
      "- Product-focused pages with clear calls to action\n" +
      "- Responsive layouts for desktop and mobile screens\n" +
      "- Consistent use of typography, spacing, and visual hierarchy\n" +
      "- A simple brand direction aimed at active outdoor users\n\n" +
      "Focus and approach:\n" +
      "The goal was to practice building a clean, structured website using HTML and CSS. I focused on making the pages easy to understand, keeping the product presentation clear, and creating a visual style that matched the outdoor clothing concept.\n\n" +
      "Challenges and solutions:\n" +
      "The biggest challenge was learning how to keep layout, spacing, and responsiveness consistent across several pages. I solved this by reusing patterns, thinking more carefully about page structure, and testing the design at different screen sizes.\n\n" +
      "What I learned:\n" +
      "This project helped me understand the importance of semantic HTML, consistent layout rules, and simple responsive design. It also gave me practice turning a visual idea into a working website.\n\n" +
      "What I would improve next:\n" +
      "If I were to continue improving Rainydays, I would add stronger product card components, improve accessibility, replace placeholder visuals with stronger product photography, and modernize the code structure.",
  },
  {
    id: 2,
    title: "Community Science Museum",
    category: "school",
    theme: "link-3",
    status: "completed",
    shortDescription:
      "A responsive museum website focused on accessibility, navigation, and presenting educational content clearly for families and young visitors.",

    imageSrc: "/assets/community-museum-hero.png",
    imageAlt: "Community Science Museum homepage showcasing exhibitions",
    imageCaption:
      "Community Science Museum — responsive layout built with accessibility and clear navigation in focus.",

    logoSrc: "/assets/logo-final.svg",
    logoAlt: "Community Science Museum logo",

    bg: DECK_CARD_BG,

    transform: "translate-x-[250px] rotate-[15deg]",
    mobileTransform:
      "max-[900px]:translate-x-[25%] max-[900px]:translate-y-[-20%] max-[900px]:rotate-0",

    z: "z-30",
    origin: "origin-bottom-center",

    repoUrl: "https://github.com/remylian/Semester-project-1",
    liveUrl: "https://remylian.github.io/Semester-project-1/index.html",

    infoTitle: "Community Science Museum",
    infoContent:
      "Community Science Museum was a semester project focused on creating an accessible, informative website for a family-friendly science museum.\n\n" +
      "What I built:\n" +
      "- A responsive multi-page museum website\n" +
      "- Pages for exhibitions, visitor information, and educational content\n" +
      "- Navigation designed around clear user journeys\n" +
      "- Layouts aimed at families, children, and school visitors\n" +
      "- A visual identity that supports curiosity and learning\n\n" +
      "Focus and approach:\n" +
      "The goal was to present information in a way that felt approachable, organized, and easy to navigate. I focused on clear page hierarchy, readable content sections, and making practical visitor information easy to find.\n\n" +
      "Challenges and solutions:\n" +
      "The main challenge was organizing a lot of information without overwhelming the user. I solved this by breaking the site into clear sections and using consistent layouts so users could quickly understand where they were and what to do next.\n\n" +
      "What I learned:\n" +
      "This project strengthened my understanding of accessibility, responsive design, and content hierarchy. It also helped me think more like a user: what information matters first, what needs to be easy to find, and how design can reduce confusion.\n\n" +
      "What I would improve next:\n" +
      "If I continued the project, I would improve the visual polish, add stronger accessibility testing, refine the mobile navigation, and create more reusable layout patterns.",
  },
  {
    id: 3,
    title: "Adventurer’s Alehouse",
    category: "school",
    theme: "link-2",
    status: "completed",
    shortDescription:
      "Adventurer’s Alehouse is a themed blog-style website inspired by fantasy taverns, tabletop roleplaying, and D&D-style storytelling.",

    imageSrc: "/assets/alehouse-hero.png",
    imageAlt: "Adventurer's Alehouse homepage hero section",
    imageCaption:
      "Adventurer’s Alehouse — fantasy tavern concept site with immersive theming.",

    logoSrc: "/assets/logo.svg",
    logoAlt: "Adventurer’s Alehouse logo",

    bg: DECK_CARD_BG,

    transform: "translate-x-[-140px] -rotate-[55deg]",
    mobileTransform:
      "max-[900px]:translate-x-[-25%] max-[900px]:translate-y-[-10%] max-[900px]:rotate-0",

    z: "z-40",
    origin: "origin-bottom",

    repoUrl: "https://github.com/remylian/FED1-PE1-remylian",
    liveUrl: "https://remylian.github.io/FED1-PE1-remylian/",

    infoTitle: "Adventurer’s Alehouse",
    infoContent:
      "Adventurer’s Alehouse was my first-year Exam project, and is a themed blog-style website inspired by fantasy taverns, tabletop roleplaying, and D&D-style storytelling.\n\n" +
      "What I built:\n" +
      "- A themed homepage with a clear visual identity\n" +
      "- Blog-style content structure\n" +
      "- A design direction built around fantasy atmosphere\n" +
      "- Responsive page layouts\n" +
      "- Navigation and page sections designed to support exploration\n\n" +
      "Focus and approach:\n" +
      "The main focus was combining content structure with personality. I wanted the site to feel more memorable than a standard blog while still keeping it understandable and usable.\n\n" +
      "Challenges and solutions:\n" +
      "The biggest challenge was balancing style and readability. A fantasy-themed site can easily become too decorative, so I focused on keeping the structure clear while using visuals, naming, and atmosphere to create personality.\n\n" +
      "What I learned:\n" +
      "This project taught me a lot about matching design decisions to a concept. I became more aware of how typography, imagery, layout, and tone all contribute to the user’s first impression.\n\n" +
      "What I would improve next:\n" +
      "If I were to revisit the project, I would refine the article layout, improve accessibility and contrast in some areas, and rebuild parts of the site with a more modern component-based structure.",
  },
  {
    id: 4,
    title: "Auction House",
    category: "school",
    status: "completed",
    theme: "link-3",

    shortDescription:
      "An auction marketplace with authentication, listings, bidding flow, profile features, and API-driven data.",

    imageSrc: "/assets/sp2.webp",
    imageAlt: "Semester Project 2 auction platform screenshot",
    imageCaption:
      "Semester Project 2 — full auction platform with listing and bidding features.",

    logoSrc: "/assets/logo-auction.png",
    logoAlt: "Auction House logo",

    bg: DECK_CARD_BG,

    transform: "translate-x-[0px] rotate-[0deg]",
    mobileTransform:
      "max-[900px]:translate-x-0 max-[900px]:translate-y-0 max-[900px]:rotate-0",

    z: "z-0",
    origin: "origin-bottom-center",

    repoUrl: "https://github.com/remylian/FED2-SP2",
    liveUrl: "https://fed-2-sp-2.vercel.app/",

    infoTitle: "Semester Project 2",
    infoContent:
      "Auction House is a fully functional auction platform built with vanilla TypeScript and TailwindCSS, integrating with the Noroff Auction House API.\n\n" +
      "What I built:\n" +
      "- User registration restricted to @stud.noroff.no emails\n" +
      "- Secure login/logout with persistent session handling\n" +
      "- Profile management with editable bio, avatar, and banner\n" +
      "- Real-time credit display visible while logged in\n" +
      "- Full CRUD functionality for listings\n" +
      "- Media gallery rendering with flexible API response handling\n" +
      "- Bidding system with live bid history\n" +
      "- Self-overbid prevention logic\n" +
      "- Search and browse functionality for guest users\n" +
      "- Real-time auction countdown\n" +
      "- Lazy-loaded images and loading skeleton states\n\n" +
      "Unlike framework projects, this assignment required vanilla JavaScript/TypeScript without frontend frameworks. This pushed me to rely on strong architectural decisions instead of framework abstractions.\n\n" +
      "Challenges and solutions:\n" +
      "The bidding system was the most complex part. I solved self-overbidding by validating active bids in memory before submitting new ones. Another challenge was inconsistent API media responses, which I handled with a flexible gallery renderer.\n\n" +
      "What I learned:\n" +
      "Building a complex application without a frontend framework strengthened my understanding of core JavaScript architecture, modular code, and predictable state handling.\n\n" +
      "What I would improve next:\n" +
      "If I were to extend this project, I would further refactor larger modules, add automated testing for critical flows, and improve edge-case handling for broken media or expired sessions.",
  },
  {
    id: 5,
    title: "Holidaze",
    category: "school",
    status: "completed",
    theme: "link-1",

    shortDescription:
      "A full React + TypeScript accommodation booking app with customer booking flow, venue manager tools, authentication, and API-driven data.",

    imageSrc: "/assets/holidaze.webp",
    imageAlt: "Holidaze booking platform screenshot",
    imageCaption:
      "Holidaze — final exam project with venue browsing, booking flow, profile features, and manager tools.",

    logoSrc: "/assets/logo-holidaze.png",
    logoAlt: "Holidaze logo",

    bg: DECK_CARD_BG,

    transform: "translate-x-[0px] rotate-[0deg]",
    mobileTransform:
      "max-[900px]:translate-x-0 max-[900px]:translate-y-0 max-[900px]:rotate-0",

    z: "z-20",
    origin: "origin-bottom-center",

    repoUrl: "https://github.com/remylian/FED2-PE2",
    liveUrl: "https://fed-2-pe-2.vercel.app/",

    infoTitle: "Holidaze",
    infoContent:
      "Holidaze was my final exam project: a full accommodation booking application built with React, TypeScript, TailwindCSS, and the Noroff Holidaze API.\n\n" +
      "What I built:\n" +
      "- Public venue browsing with search, sorting, and pagination\n" +
      "- Individual venue pages with images, details, amenities, and booking options\n" +
      "- Customer booking flow with date selection, guest count, and price calculation\n" +
      "- User registration and login with role-aware navigation\n" +
      "- Profile page with user information and avatar update support\n" +
      "- Customer bookings page with upcoming and past bookings\n" +
      "- Venue manager dashboard for managing owned venues\n" +
      "- Create, edit, and delete venue flows for managers\n" +
      "- Manager booking overview for venues owned by the logged-in user\n" +
      "- API validation and safer data handling using Zod schemas\n" +
      "- State and server data handling using Zustand and TanStack Query\n\n" +
      "Framework choice and why:\n" +
      "I chose React with TypeScript because the project needed routing, reusable UI patterns, role-based flows, shared state, and reliable API integration. TypeScript helped make the data flow safer, especially when working with nested API responses and different user roles.\n\n" +
      "Architecture and approach:\n" +
      "The application is structured around separation of concerns. API calls, validation schemas, route guards, reusable components, layout components, and page-level logic are kept separate where possible. This made the project easier to debug, test manually, and extend during the exam period.\n\n" +
      "Challenges and solutions:\n" +
      "The most challenging part was handling the booking flow reliably. Dates needed to be selected, compared, displayed, and submitted in a predictable format. I solved this through using consistent date keys and helper functions for converting and comparing dates.\n\n" +
      "Another challenge was supporting both customer and venue manager behaviour in the same application. I solved this through role-aware routing, protected routes, and a clear separation between public pages, authenticated customer pages, and manager-only pages.\n\n" +
      "What I learned:\n" +
      "Holidaze helped me bring together everything I had learned across the frontend course: API integration, routing, validation, authentication, state management, responsive UI, error handling, and deployment. It also gave me more confidence in structuring a larger React project and making practical decisions under exam constraints.\n\n" +
      "What I would improve next:\n" +
      "If I continued improving Holidaze, I would add stronger automated tests for booking and manager flows, refine loading and empty states, improve accessibility testing, and polish the calendar interaction further.",
  },
  {
    id: 6,
    title: "DoneDish",
    category: "personal",
    status: "in-progress",
    theme: "link-2",

    shortDescription:
      "A bilingual meal-planning PWA designed to reduce everyday decision fatigue through weekly meal planning, recipe management, and automated shopping lists.",

    imageSrc: "/assets/logo-donedish.svg",
    imageAlt: "DoneDish application logo",
    imageCaption:
      "DoneDish — a digital meal-planning solution designed to simplify everyday family life.",

    logoSrc: "/assets/logo-donedish.svg",
    logoAlt: "DoneDish logo",

    bg: DECK_CARD_BG,

    transform: "translate-x-[0px] rotate-[0deg]",
    mobileTransform:
      "max-[900px]:translate-x-0 max-[900px]:translate-y-0 max-[900px]:rotate-0",

    z: "z-10",
    origin: "origin-bottom-center",

    liveUrl: "https://app.donedish.net/",

    infoTitle: "DoneDish — More evening. Less planning.",
    infoContent:
      "DoneDish is a collaborative product designed to reduce the time, effort, and decision fatigue associated with everyday meal planning. The application brings weekly dinner planning, recipes, and shopping lists together in a single mobile-focused progressive web app.\n\n" +
      "The problem:\n" +
      "For many families, deciding what to cook is a recurring source of stress. DoneDish aims to simplify this process, reduce the mental workload of household planning, and give users more time for everyday life.\n\n" +
      "Product validation:\n" +
      "The concept was shaped through surveys and interviews with potential users. The findings helped identify time pressure and meal-related decision fatigue as central problems worth addressing.\n\n" +
      "My role:\n" +
      "I am responsible for frontend development, user experience, interface design, and frontend integration with the backend API. The product is developed in collaboration with a backend developer, allowing us to maintain a clear separation of responsibilities while working toward a shared product vision.\n\n" +
      "Implemented features:\n" +
      "- User registration and authentication through Supabase Auth\n" +
      "- Terms acceptance and re-consent when terms are updated\n" +
      "- Weekly meal planner with client-side allergen filtering\n" +
      "- Automatic shopping list generation and household items\n" +
      "- Private recipe creation and management\n" +
      "- Recipe submission, moderation, and administrator approval\n" +
      "- Ratings and user feedback\n" +
      "- Administration panel\n" +
      "- User data export and account deletion supporting GDPR requirements\n" +
      "- Norwegian and English localization\n" +
      "- Mobile-focused progressive web application\n\n" +
      "Frontend technology stack:\n" +
      "- React 19\n" +
      "- TypeScript\n" +
      "- Vite\n" +
      "- Tailwind CSS 4\n" +
      "- TanStack Query\n" +
      "- Zod 4\n" +
      "- Internationalization (i18n)\n" +
      "- Vitest\n" +
      "- Supabase Auth\n" +
      "- Netlify deployment\n\n" +
      "Backend architecture:\n" +
      "The backend is developed by my collaborator using .NET 10, Entity Framework Core, and PostgreSQL hosted on Supabase, with backend deployment on Render.\n\n" +
      "Technical approach:\n" +
      "The frontend uses React and TypeScript to support reusable components and predictable data structures. TanStack Query handles server-state management, while Zod provides runtime validation. Internationalization is integrated into the application to support both Norwegian and English users.\n\n" +
      "Current development:\n" +
      "DoneDish is publicly deployed and operational. Household sharing has been implemented behind a feature flag and is currently being tested. Payment integration is planned but has not yet been implemented.\n\n" +
      "Future direction:\n" +
      "The focus moving forward is to improve the user experience, validate functionality through real-world usage, introduce household collaboration, and continue developing the product into a sustainable service.\n\n" +
      "Availability:\n" +
      "The application is publicly accessible, but requires a registered account. The source repository is private.",
  },
];
