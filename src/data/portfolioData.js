// client/src/data/portfolioData.js

export const personalInfo = {
  name: "Ashmeet Singh",
  fullName: "Ashmeet Singh Renu",
  pronouns: "He/Him",
  title: "Software Developer at Digital Buddies | Full-Stack Developer (MERN)",
  headline: "Software Developer at Digital Buddies | Full-Stack Developer (MERN & TypeScript) | MCA (AI & ML) | D.Y. Patil University",
  tagline: "Architecting scalable web applications with clean full-stack architecture and modern user experiences.",
  bio: "Full-Stack Software Engineer pursuing a Master of Computer Applications (AI & ML) at D.Y. Patil University, Pune, with international academic mobility experience at INTI International University, Malaysia. Currently contributing as a Software Developer at Digital Buddies while delivering 10+ live production client platforms across healthcare, Dubai & Nagpur real estate, industrial modular manufacturing, UK cultural heritage, e-commerce, hospitality, wildlife tourism, and F&B.",
  aboutParagraphs: [
    "I'm a Full-Stack Software Engineer specializing in React.js, TypeScript, Node.js, Express.js, MongoDB, PostgreSQL, and Tailwind CSS — focused on turning real business requirements into fast, scalable, and user-centric digital products.",
    "Currently working as a Software Developer at Digital Buddies, following hands-on engineering internships at Zidio Development and Labmentix. Across agency delivery and freelance engineering, I have designed, built, and shipped 10+ live production client platforms (including PhysioPrime healthcare booking, CRESTSHORE Dubai real estate, Zameen Par Nagpur PropTech, Modu Pro industrial solutions, BVG Tradition Forward UK, and Razorpay e-commerce checkouts) alongside 30+ full-stack builds.",
    "Pursuing my Master of Computer Applications (MCA — AI & ML, 8.29 CGPA) at D.Y. Patil University, Pune, enriched by an International Mobility Program at INTI International University, Malaysia, where cross-cultural collaboration sharpened my system design, research methodology, and communication."
  ],
  email: "ashmeetsingh022@gmail.com",
  phone: "+91-7083583127",
  location: "Pune & Nagpur, Maharashtra, India",
  availability: "Open to Full-Time Roles & High-Impact Opportunities",
  openToWorkRoles: [
    "Full-Stack Developer",
    "MERN Stack Engineer",
    "Frontend Developer (React / TypeScript)",
    "Software Engineer"
  ],
  openToWorkLocations: "Pune · Nagpur · Remote · Hybrid · Global",
  connections: "500+",
  followers: "625",
  portfolioDomain: "portfolio-xi-nine-42.vercel.app",
  topSkills: ["React.js", "Node.js", "TypeScript", "MongoDB", "Express.js", "Tailwind CSS", "REST APIs"],
  socials: {
    github: "https://github.com/ASHMEETSINGHRENU",
    linkedin: "https://www.linkedin.com/in/ashmeet-singh-renu-9a2a36275/",
    instagram: "https://www.instagram.com/ashmeetsingh022/",
    email: "mailto:ashmeetsingh022@gmail.com"
  },
  resumePdf: "/Resume.pdf",
  stats: [
    { label: "Live Production Platforms", value: "10+", sublabel: "Commercial & client deployments", icon: "Globe" },
    { label: "Projects Delivered", value: "30+", sublabel: "Full-stack & academic builds", icon: "Briefcase" },
    { label: "Verified Credentials", value: "16+", sublabel: "Forage, Udemy & industry", icon: "Award" },
    { label: "MCA (AI & ML) CGPA", value: "8.29", sublabel: "D.Y. Patil Univ. & INTI Malaysia", icon: "GraduationCap" }
  ]
};

export const coreValues = [
  {
    title: "Problem Solver First",
    subtitle: "Root-Cause Engineering",
    description: "I approach every technical challenge from first principles, designing elegant architectures before writing a single line of code.",
    accent: "from-amber-400 to-amber-600",
    badge: "Strategy"
  },
  {
    title: "Full-Stack Mastery",
    subtitle: "End-to-End Delivery",
    description: "From pixel-perfect, accessible user interfaces to resilient database schemas and high-throughput REST APIs.",
    accent: "from-blue-400 to-indigo-600",
    badge: "Architecture"
  },
  {
    title: "Global Perspective",
    subtitle: "International Mindset",
    description: "Enriched through international academic mobility in Malaysia and global engineering simulations with Fortune 500 leaders.",
    accent: "from-emerald-400 to-teal-600",
    badge: "Leadership"
  },
  {
    title: "Performance & Scale",
    subtitle: "Production Ready",
    description: "Committed to clean code, responsive layouts, fast Core Web Vitals, and secure authentication workflows.",
    accent: "from-purple-400 to-pink-600",
    badge: "Standard"
  }
];

export const skillCategories = [
  {
    id: "frontend",
    name: "Front-End Engineering",
    description: "Crafting fluid, accessible, and performant user interfaces with modern reactive paradigms.",
    color: "from-blue-500 to-cyan-400",
    borderColor: "border-blue-500/30",
    skills: [
      { name: "React.js", level: 92, tag: "Core" },
      { name: "JavaScript (ES6+)", level: 90, tag: "Core" },
      { name: "Tailwind CSS", level: 95, tag: "Design" },
      { name: "HTML5 / Semantic DOM", level: 95, tag: "Standard" },
      { name: "CSS3 / Animations", level: 90, tag: "Styling" },
      { name: "Framer Motion", level: 85, tag: "Motion" },
      { name: "Bootstrap", level: 88, tag: "UI" }
    ]
  },
  {
    id: "backend",
    name: "Back-End & Microservices",
    description: "Developing scalable servers, secure endpoints, and business logic pipelines.",
    color: "from-emerald-500 to-teal-400",
    borderColor: "border-emerald-500/30",
    skills: [
      { name: "Node.js", level: 88, tag: "Runtime" },
      { name: "Express.js", level: 88, tag: "Framework" },
      { name: "RESTful API Design", level: 92, tag: "Architecture" },
      { name: "PHP", level: 80, tag: "Backend" },
      { name: "Core Java", level: 82, tag: "OOP" },
      { name: "JWT & Auth Security", level: 85, tag: "Security" },
      { name: "API Integration", level: 90, tag: "Services" }
    ]
  },
  {
    id: "database",
    name: "Databases & Architecture",
    description: "Structuring high-integrity relational and document-oriented databases.",
    color: "from-amber-500 to-yellow-400",
    borderColor: "border-amber-500/30",
    skills: [
      { name: "MongoDB & Compass", level: 88, tag: "NoSQL" },
      { name: "MySQL / Relational DB", level: 85, tag: "SQL" },
      { name: "Data Modeling", level: 84, tag: "Design" },
      { name: "Database Optimization", level: 80, tag: "Query" }
    ]
  },
  {
    id: "cloud-devops",
    name: "Cloud, Tools & Methodology",
    description: "Deploying production builds, continuous deployment, and testing workflows.",
    color: "from-purple-500 to-indigo-400",
    borderColor: "border-purple-500/30",
    skills: [
      { name: "Git & GitHub", level: 92, tag: "VCS" },
      { name: "Vercel & Netlify", level: 90, tag: "Deploy" },
      { name: "AWS Cloud Basics", level: 78, tag: "Cloud" },
      { name: "Postman API Testing", level: 88, tag: "Testing" },
      { name: "VS Code & XAMPP", level: 92, tag: "Tooling" },
      { name: "Agile / Scrum Methodologies", level: 85, tag: "Workflow" }
    ]
  },
  {
    id: "ai-emerging",
    name: "Emerging Tech & AI",
    description: "Leveraging artificial intelligence and data science tools to augment software development.",
    color: "from-pink-500 to-rose-400",
    borderColor: "border-pink-500/30",
    skills: [
      { name: "GenAI Powered Analytics", level: 82, tag: "AI" },
      { name: "Machine Learning Fundamentals", level: 75, tag: "ML" },
      { name: "Python for Data Science", level: 80, tag: "Python" }
    ]
  }
];

// Real-World Commercial & Production Client Projects
export const industryProjects = [
  {
    id: "ind-6",
    title: "PhysioPrime — Book Physiotherapist at Home",
    tagline: "On-Demand At-Home Physiotherapy & Healthcare Booking Platform",
    client: "PhysioPrime",
    industry: "Healthcare & Telehealth",
    projectType: "Full-Stack Web Application",
    image: require("../assets/real world project/physioprime.png"),
    summary: "Full-stack at-home physiotherapy platform enabling patients to discover verified physiotherapists, schedule and reschedule home sessions, and complete secure Razorpay payments with dedicated patient, doctor, and admin workflows.",
    description: "PhysioPrime is a production-grade healthcare booking platform engineered with React, TypeScript, Node.js, Express, and PostgreSQL. It streamlines home physiotherapy discovery and appointment booking through Supabase authentication, role-based access control for patients, doctors, and administrators, verified Razorpay payments, reviews, notifications, blogs, and automated payout management.",
    features: [
      "At-home physiotherapist discovery & instant appointment booking",
      "Supabase authentication & role-based access control (Patient, Doctor, Admin)",
      "Appointment scheduling, rescheduling & session management flows",
      "Secure Razorpay payment verification & practitioner payout workflows",
      "Verified practitioner profiles, patient reviews, notifications & blog hub"
    ],
    tech: ["React.js", "TypeScript", "Vite", "Tailwind CSS", "Node.js", "Express.js", "PostgreSQL", "Razorpay"],
    liveUrl: "https://www.physio-prime.in/",
    category: "Commercial Client Work",
    badge: "Live Production App",
    isCommercial: true,
    year: "2026"
  },
  {
    id: "ind-7",
    title: "CRESTSHORE — Dubai Real Estate Platform",
    tagline: "Luxury Dubai Property Marketplace for Brokers, Buyers & Investors",
    client: "CRESTSHORE",
    industry: "Luxury Real Estate (Dubai)",
    projectType: "Full-Stack Real Estate Platform",
    image: require("../assets/real world project/rstate dubai.png"),
    summary: "Full-stack Dubai real estate platform built for brokers and clients to buy, sell, and manage residential and investment properties across Dubai with dedicated public, broker, and admin portals.",
    description: "CRESTSHORE is a multi-application Dubai real estate ecosystem engineered inside an npm workspaces monorepo with React, TypeScript, Node.js, Express, and MongoDB. It supports curated property discovery for buyers and investors alongside dedicated broker and admin dashboards for lead management, property moderation, viewing coordination, commission tracking, and Dubai market insights.",
    features: [
      "Dedicated public property storefront, broker portal & admin workspace",
      "JWT authentication & role-based access control across user tiers",
      "Buy, sell & luxury listing discovery with advanced property filtering",
      "Lead pipeline management, viewing schedules & client coordination",
      "Property moderation, commission tracking & Dubai market insights"
    ],
    tech: ["React.js", "TypeScript", "Node.js", "Express.js", "MongoDB", "JWT Auth", "Tailwind CSS"],
    liveUrl: "https://n-k-web.vercel.app/",
    category: "Commercial Client Work",
    badge: "Live Production App",
    isCommercial: true,
    year: "2026"
  },
  {
    id: "ind-8",
    title: "Modu Pro — Woodworking & Modular Solutions",
    tagline: "Complete Solutions for Woodworking & Modular Furniture Industries",
    client: "Modu Pro Innovation",
    industry: "Industrial & Modular Manufacturing",
    projectType: "Commercial Website Design & Development",
    image: require("../assets/real world project/Modu pro.png"),
    summary: "Designed and developed a modern B2B industrial web platform for Modu Pro Innovation, delivering complete machinery, tooling, and turnkey manufacturing solutions for woodworking and modular industries.",
    description: "Modu Pro Innovation needed an authoritative, conversion-focused commercial storefront to present its industrial woodworking and modular manufacturing solutions to factory owners and enterprise buyers. The website organizes complex machinery catalogs, technical specifications, turnkey factory setup services, and direct B2B consultation inquiries into a fast, responsive web experience.",
    features: [
      "Structured B2B product & machinery showcase for modular manufacturing",
      "Turnkey woodworking industry workflow & solution highlights",
      "Direct enterprise consultation & quotation inquiry pipeline",
      "Clean, responsive industrial brand UI optimized for desktop & mobile",
      "Fast asset delivery and structured SEO-ready commercial architecture"
    ],
    tech: ["React.js", "Tailwind CSS", "JavaScript", "Responsive Design", "B2B Lead Capture"],
    liveUrl: "https://moduproinnovation.com/",
    category: "Commercial Client Work",
    badge: "Live Industry Brand",
    isCommercial: true,
    year: "2025 - 2026"
  },
  {
    id: "ind-9",
    title: "Zameen Par — Nagpur Verified Real Estate",
    tagline: "Verified Residential Flats, Commercial Spaces & Classified Plots Across Nagpur",
    client: "Zameen Par",
    industry: "Real Estate & PropTech",
    projectType: "Full-Stack Real Estate Platform",
    image: require("../assets/real world project/zameen par.png"),
    summary: "Explore verified residential flats, commercial spaces, and classified plots across Nagpur on the Zameen Par platform — backed by mandatory 7-day compliance verification and direct advisory.",
    description: "Zameen Par is a trust-first Nagpur real estate discovery platform connecting property seekers with verified residential flats, commercial spaces, and classified land plots. Engineered around transparency, every listing integrates mandatory 7-day compliance verification, locality-based search, and direct advisory workflows to eliminate brokerage friction.",
    features: [
      "Verified listings across residential flats, commercial spaces & classified plots",
      "Mandatory 7-day compliance verification workflow for listing authenticity",
      "Nagpur locality-based property discovery & structured filtering",
      "Direct advisory inquiry pipeline connecting buyers with property advisors",
      "Mobile-first responsive layout aligned with the Zameen Par mobile experience"
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "REST APIs"],
    liveUrl: "https://nagpur-real-estate-platform-2.onrender.com/",
    category: "Commercial Client Work",
    badge: "Live Production App",
    isCommercial: true,
    year: "2026"
  },
  {
    id: "ind-10",
    title: "BVG Tradition Forward — Indian Choral Heritage (UK)",
    tagline: "Sacred Indian Choral & Classical Heritage Across the United Kingdom",
    client: "BVG Tradition Forward",
    industry: "Arts, Culture & Heritage (UK)",
    projectType: "Website Design & Development",
    image: require("../assets/real world project/BVG.png"),
    summary: "Preserving sacred Indian choral and classical heritage across the UK through majestic harmony, orchestral fusion, and welcoming community stages.",
    description: "BVG Tradition Forward is a culturally rich international web presence built for a UK-based Indian choral and classical music collective. Designed with refined editorial typography and fluid motion, the site celebrates orchestral fusion performances, sacred choral repertoire, upcoming community concerts, and welcoming pathways for singers and audiences across the UK.",
    features: [
      "Editorial cultural storytelling celebrating Indian choral & orchestral fusion",
      "Performance showcase, community stage highlights & event visibility",
      "Welcoming community participation & audience inquiry pathways",
      "Fluid animations and responsive design tailored for UK & global visitors",
      "High-performance static/SPA deployment on Vercel"
    ],
    tech: ["React.js", "Tailwind CSS", "Framer Motion", "Responsive Design", "Vercel"],
    liveUrl: "https://bvg-web.vercel.app/",
    category: "Commercial Client Work",
    badge: "Live UK Cultural Brand",
    isCommercial: true,
    year: "2026"
  },
  {
    id: "ind-1",
    title: "Pohewala — Food & Franchise Website",
    tagline: "Authentic Maharashtrian Culinary Brand & Multi-Outlet Franchise Suite",
    client: "Pohewala Foods",
    industry: "Food & Beverage (F&B)",
    projectType: "Website Design & Development",
    image: require("../assets/real world project/pohewala.png"),
    summary: "Designed and developed a modern, engaging website for Pohewala, a food brand celebrating the authentic taste of Maharashtra through its traditional poha varieties. The website highlights the brand’s menu, food offerings, outlet locations, customer testimonials, and franchise opportunities through a vibrant, user-friendly interface.",
    description: "Pohewala is a full-scale digital brand and franchise portal designed and engineered to support the rapid retail and culinary expansion of Maharashtra's authentic traditional poha varieties. The website highlights the brand's expansive regional culinary menu, outlet discovery, bulk catering inquiries, and prospective franchise partnership pipelines with a high-conversion, mobile-responsive layout.",
    features: [
      "Responsive multi-device layout & mobile-first UI",
      "Interactive digital food menu & regional varieties showcase",
      "Multi-location outlet locator with geographic map navigation",
      "Franchise partnership & investor lead capture pipeline",
      "Customer testimonials, reviews & social proof highlights",
      "Food delivery information & bulk order inquiry pathways",
      "Instagram social feed integration & culinary blog journal"
    ],
    tech: ["React.js", "Tailwind CSS", "JavaScript", "Responsive Design", "REST APIs", "Analytics"],
    liveUrl: "https://www.pohewala.com/",
    category: "Commercial Client Work",
    badge: "Live Industry Brand",
    isCommercial: true,
    year: "2025 - 2026"
  },
  {
    id: "ind-2",
    title: "Shutter and Stripes — Wildlife Safari & Travel",
    tagline: "Immersive Wildlife Expeditions & Nature Tourism Portal",
    client: "Shutter and Stripes Safaris",
    industry: "Wildlife Tourism & Travel",
    projectType: "Website Design & Development",
    image: require("../assets/real world project/ShutterAndStripes.png"),
    summary: "Designed and developed a premium wildlife safari website for Shutter and Stripes, offering immersive, locally guided wildlife experiences across the tiger reserves of Maharashtra and Madhya Pradesh. The website showcases safari destinations, upcoming tours, wildlife photography, and ethical tourism practices through a nature-inspired, adventure-focused design.",
    description: "Shutter and Stripes is an experiential eco-tourism and safari booking platform engineered for nature photographers, conservationists, and wildlife enthusiasts exploring central India's premier tiger reserves (Tadoba, Pench, Kanha, Bandhavgarh). The website seamlessly pairs high-resolution wildlife imagery with logistical booking assistance, seasonal expedition itineraries, and ethical tourism charters.",
    features: [
      "Wildlife reserve directory across Maharashtra and Madhya Pradesh",
      "Interactive safari map & seasonal tour itinerary showcases",
      "Customized safari expedition planning & direct booking assistance",
      "Real-time booking inquiry tracking & guest support assistance",
      "High-resolution wildlife photography gallery & showcase",
      "Travel journal & ethical forest tourism highlights"
    ],
    tech: ["React.js", "Tailwind CSS", "Interactive Maps", "Responsive Design", "Travel Booking UI"],
    liveUrl: "https://www.shutterandstripessafaris.com/",
    category: "Commercial Client Work",
    badge: "Live Industry Brand",
    isCommercial: true,
    year: "2025 - 2026"
  },
  {
    id: "ind-3",
    title: "Sumam’s Boutique — Luxury Saree E-Commerce",
    tagline: "Traditional Bengali Handloom & Handcrafted Textile Storefront",
    client: "Sumam’s Boutique",
    industry: "Fashion & Ethnic Wear",
    projectType: "E-Commerce Website Design & Development",
    image: require("../assets/real world project/Sumams.png"),
    summary: "Designed and developed an elegant e-commerce website for Sumam’s Boutique, showcasing traditional Bengali handloom sarees and handcrafted Indian textiles. The website combines cultural heritage with a modern shopping experience, highlighting premium silk sarees, Tant, Jamdani, Tussar, and other traditional weaves.",
    description: "Sumam’s Boutique is a bespoke luxury e-commerce platform celebrating indigenous Indian textile heritage. Designed with refined editorial aesthetics, it provides a seamless shopping journey for authentic handloom sarees. Features include rich product collection showcases, fabric filter navigation (Tant, Jamdani, Tussar, Pure Silk), persistent shopping cart, verified buyer reviews, and Razorpay secure payment checkout.",
    features: [
      "Curated artisanal collections with fabric & weave category browsing",
      "Dynamic product catalog, transparent pricing & detail views",
      "Interactive shopping bag & persistent customer cart checkout",
      "Secure payment gateway integration powered by Razorpay",
      "Customer reviews & verified buyer ratings curation",
      "Brand heritage storytelling & newsletter subscription engine",
      "Instagram social feed integration & community lookbook"
    ],
    tech: ["React.js", "E-Commerce Architecture", "Razorpay Payment Gateway", "Tailwind CSS", "Cart State Management"],
    liveUrl: "https://www.sumamsboutique.com/",
    category: "Commercial Client Work",
    badge: "Live E-Commerce",
    isCommercial: true,
    year: "2025 - 2026"
  },
  {
    id: "ind-4",
    title: "La Jhinga Seafood & Cafe — Coastal Dining",
    tagline: "Palolem Beach Coastal Cuisine & Live Acoustic Ambience Platform",
    client: "La Jhinga Seafood & Cafe",
    industry: "Hospitality & Food Services",
    projectType: "Website Design & Development",
    image: require("../assets/real world project/lajhinga.png"),
    summary: "Designed and developed a premium, modern website for La Jhinga Seafood & Cafe, located near Palolem Beach, South Goa. The website highlights fresh seafood, authentic Goan cuisine, multi-cuisine dining, open-air ambience, and live acoustic music through an elegant, coastal-inspired design.",
    description: "La Jhinga Seafood & Cafe required an inviting digital storefront to reflect its beachfront coastal dining vibe near South Goa's renowned Palolem Beach. The website presents guests with an interactive fresh catch menu, traditional Goan spice profiles, seating ambiance gallery, live acoustic music event schedules, and a streamlined online table reservation engine.",
    features: [
      "Coastal-inspired responsive design capturing the Palolem beachfront atmosphere",
      "Interactive food & beverage menu with fresh catch seafood specials",
      "Multi-cuisine categorization (Authentic Goan, Continental, Tandoor, Grills)",
      "Online table reservation system & seating preference selection",
      "Live acoustic music event schedule & artist performance lineup",
      "High-res visual image gallery & dining guest reviews",
      "Google Maps location routing & verified diner testimonials"
    ],
    tech: ["React.js", "Tailwind CSS", "Responsive Web Design", "Table Booking Pipeline", "Google Maps API"],
    liveUrl: "https://www.lajhinga.com/",
    category: "Commercial Client Work",
    badge: "Live Industry Brand",
    isCommercial: true,
    year: "2025 - 2026"
  },
  {
    id: "ind-5",
    title: "9PM Bar & Cafe — Luxury Nightlife Website",
    tagline: "South Goa Nightlife Experience, Live DJ Sets & Craft Cocktails",
    client: "9PM Bar & Cafe",
    industry: "Hospitality & Nightlife",
    projectType: "Website Design & Development",
    image: require("../assets/real world project/9pm.png"),
    summary: "Designed and developed a premium, modern website for 9PM Bar & Cafe, located in Palolem, South Goa. The website showcases the venue’s nightlife experience, live DJ events, signature cocktails, food menu, guest reviews, and gallery through an immersive, visually engaging interface.",
    description: "9PM Bar & Cafe is South Goa's premier hotspot for late-night energy, high-profile DJ sets, and bespoke craft cocktails. The website was engineered with an immersive dark aesthetic, high-contrast neon luminescence, and fluid motion to capture the late-night energy. It features interactive cocktail menus, weekend DJ event lineups, VIP table reservation inquiries, and venue photo galleries.",
    features: [
      "High-energy dark-mode nightlife aesthetic with neon visual identity",
      "Signature cocktail & mixology showcase with ingredient profiles",
      "Live DJ schedules, event calendars & guest artist announcements",
      "Online VIP table reservation & private party booking forms",
      "Venue atmosphere photo & video gallery",
      "Customer reviews, location integration & late-night dining guide"
    ],
    tech: ["React.js", "Tailwind CSS", "Framer Motion", "Nightlife UI Experience", "Event Scheduling"],
    liveUrl: "https://www.9pmbarandcafe.com/",
    category: "Commercial Client Work",
    badge: "Live Nightlife Brand",
    isCommercial: true,
    year: "2025 - 2026"
  }
];

export const projects = [
  {
    id: 1,
    title: "SlideNova – Presentation Platform",
    tagline: "Professional Pitch Deck & PPT Design MERN Suite",
    category: "Full Stack",
    image: require("../photos/slidenova.png"),
    summary: "SlideNova is a high-performance MERN web application delivering tailored presentation design services for enterprises, startups, and academic leaders.",
    description: "SlideNova is a comprehensive full-stack presentation services platform engineered with React, Node.js, Express, and MongoDB. It streamlines the lifecycle of pitch decks, corporate presentations, and visual storytelling. Features include interactive service discovery, client consultation booking, requirement upload pipeline, dynamic showcase portfolio, and automated service management.",
    features: [
      "Dynamic interactive service catalog & showcase",
      "Integrated client requirement submission with validation",
      "Full MERN stack architecture with MongoDB data persistence",
      "Responsive glassmorphism UI built with Tailwind CSS"
    ],
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "REST APIs"],
    liveUrl: "https://front-slidenova.vercel.app/home",
    githubUrl: "https://github.com/ASHMEETSINGHRENU",
    featured: true,
    year: "2025"
  },
  {
    id: 2,
    title: "InterviewReady – Technical Preparation Hub",
    tagline: "Adaptive Interview Preparation & Coding Platform",
    category: "Full Stack",
    image: require("../photos/interviewready.png"),
    summary: "A purpose-built technical prep engine empowering job candidates with curated DSA challenges, conceptual guides, and real-world mock scenarios.",
    description: "InterviewReady addresses the fragmentation in technical interview prep by consolidating structured coding challenges, core computer science conceptual primers, and interview scenarios into a unified, high-speed web application. Built with modern React workflows and scalable API endpoints.",
    features: [
      "Structured categorized problem repositories",
      "Interactive code concept walkthroughs and solutions",
      "Progressive learning journey with clean UI navigation",
      "RESTful backend data fetching and fast caching"
    ],
    tech: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS"],
    liveUrl: "https://interview-r-frontend.vercel.app/",
    githubUrl: "https://github.com/ASHMEETSINGHRENU",
    featured: true,
    year: "2025"
  },
  {
    id: 3,
    title: "WorkWagon – Freelance Marketplace",
    tagline: "Decentralized Service & Talent Connection Portal",
    category: "Full Stack",
    image: require("../photos/freelance.png"),
    summary: "A modern freelancer ecosystem connecting businesses with vetted developers, digital marketers, and creative technologists.",
    description: "WorkWagon simplifies remote service procurement with a streamlined marketplace UI. Clients can explore specialized services, assess freelancer portfolios, and initiate engagements while freelancers can market their capabilities with rich profile cards.",
    features: [
      "Service listing directory with multi-tag filtering",
      "Dynamic freelancer profile cards and review highlights",
      "Intuitive client inquiry and lead capture pipeline",
      "High-speed SPA routing with responsive layouts"
    ],
    tech: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
    liveUrl: "https://frontend-workwagon.vercel.app/",
    githubUrl: "https://github.com/ASHMEETSINGHRENU",
    featured: true,
    year: "2024"
  },
  {
    id: 4,
    title: "Glam Cosmetics E-Commerce",
    tagline: "Luxury Beauty & Personal Care Commerce Platform",
    category: "Web Application",
    image: require("../photos/glam.png"),
    summary: "Responsive cosmetics storefront featuring dynamic product catalogs, wishlist curation, and interactive shopping interactions.",
    description: "Designed and built an end-to-end e-commerce experience for cosmetic and skincare brands. Engineered with a PHP/MySQL backend architecture for catalog management, shopping cart operations, and personalized user wishlists.",
    features: [
      "Dynamic product catalog with category filtering",
      "Wishlist curation and user preference persistence",
      "Relational MySQL schema for products, categories, and orders",
      "Interactive responsive UI designed with Bootstrap and custom CSS"
    ],
    tech: ["PHP", "MySQL", "JavaScript", "HTML5", "CSS3", "Bootstrap", "XAMPP"],
    liveUrl: "https://github.com/ASHMEETSINGHRENU/glam2.0",
    githubUrl: "https://github.com/ASHMEETSINGHRENU/glam2.0",
    featured: false,
    year: "2024"
  },
  {
    id: 5,
    title: "AAOKHAAO Food Delivery Portal",
    tagline: "Dynamic Food Ordering & Order Management System",
    category: "Web Application",
    image: require("../photos/aaokhaao.png"),
    summary: "Full-cycle food delivery portal equipped with dual consumer ordering and administrative menu/order control panels.",
    description: "Engineered a responsive food delivery solution featuring customer authentication, live dynamic food menu, custom order submission, and a dedicated administrator dashboard for inventory management and status tracking.",
    features: [
      "Role-based authentication for customers and administrators",
      "Dynamic menu rendering with pricing and availability flags",
      "Order processing pipeline with database state management",
      "Secure SQL database queries and session handling"
    ],
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap", "HTML5", "CSS3", "XAMPP"],
    liveUrl: "https://github.com/ASHMEETSINGHRENU/AAOKHAAO-food-delivery",
    githubUrl: "https://github.com/ASHMEETSINGHRENU/AAOKHAAO-food-delivery",
    featured: false,
    year: "2023"
  },
  {
    id: 6,
    title: "Bank Management Enterprise System",
    tagline: "Secure Core Banking & Transaction Engine",
    category: "Software & Systems",
    image: require("../photos/BMS.png"),
    summary: "Robust object-oriented banking application handling accounts, deposits, withdrawals, PIN protection, and audit logs.",
    description: "A secure desktop and server banking suite implemented in Core Java with MySQL database persistence. Demonstrates object-oriented software engineering principles, transactional integrity, input sanitization, and audit ledger tracking.",
    features: [
      "Account lifecycle: opening, validation, PIN modification",
      "Atomic deposit and withdrawal transaction handling",
      "Historical statement generation with database query audit",
      "Clean UI paired with secure JDBC database bridge"
    ],
    tech: ["Core Java", "JDBC", "MySQL", "OOP Architecture", "XAMPP"],
    liveUrl: "https://github.com/ASHMEETSINGHRENU/BANK-MANAGEMENT-SYSTEM",
    githubUrl: "https://github.com/ASHMEETSINGHRENU/BANK-MANAGEMENT-SYSTEM",
    featured: false,
    year: "2023"
  }
];

export const educationHistory = [
  {
    title: "Master of Computer Applications (MCA) — AI & Machine Learning",
    institution: "D.Y. Patil University, Pune",
    shortCode: "DYP",
    location: "Pune, Maharashtra, India",
    period: "2024 – 2026",
    status: "Graduating 2026",
    badge: "8.29 CGPA · 80%",
    accent: "from-[#0A66C2] to-[#004182]",
    skills: ["Artificial Intelligence", "Machine Learning", "Cloud Architecture", "Full-Stack Systems"],
    highlights: [
      "Specializing in Artificial Intelligence, Machine Learning, Distributed Systems, and Software Engineering",
      "Architected full-stack MERN and TypeScript production platforms alongside research coursework",
      "Maintained 8.29 CGPA (80%) across graduate core computing modules"
    ]
  },
  {
    title: "MCA — Information Technology (International Mobility Program)",
    institution: "INTI International University",
    shortCode: "INTI",
    location: "Nilai / Kuala Lumpur, Malaysia",
    period: "Aug 2025 – Jan 2026",
    status: "Completed",
    badge: "International Exchange",
    accent: "from-[#057642] to-[#045B32]",
    skills: ["Big Data Analytics", "Machine Learning", "International Collaboration"],
    highlights: [
      "Selected for international academic mobility semester in Malaysia",
      "Collaborated across multicultural student teams on applied computing research & Big Data Analytics",
      "Gained global exposure to modern engineering workflows and international tech ecosystems"
    ]
  },
  {
    title: "Bachelor of Computer Applications (BCA) — Information Technology",
    institution: "G.H. Raisoni College of Commerce, Science & Technology",
    shortCode: "GHR",
    location: "Nagpur, Maharashtra, India",
    period: "Jul 2021 – Jun 2024",
    status: "Graduated with Distinction",
    badge: "8.30 CGPA · 81%",
    accent: "from-slate-700 to-slate-900",
    skills: ["Data Structures", "Core Java", "DBMS", "Web Technologies"],
    highlights: [
      "Strong core foundation in Data Structures, Algorithms, DBMS, Core Java, and Full-Stack Web Development",
      "Led academic capstone software engineering projects and coding hackathons",
      "Graduated with 8.30 CGPA (81%) under RTMNU"
    ]
  }
];

export const experienceHistory = [
  {
    role: "Software Developer",
    company: "Digital Buddies Agency & Institute",
    shortCode: "DB",
    location: "Nagpur, Maharashtra, India · On-site",
    period: "May 2026 – Present",
    duration: "Current",
    isCurrent: true,
    type: "Full-time",
    description: "Designing, developing, and deploying responsive web application features and commercial client sites using React.js, Tailwind CSS, JavaScript (ES6+), and RESTful APIs in an agile engineering team.",
    skills: ["React.js", "Tailwind CSS", "JavaScript (ES6+)", "REST APIs", "Software Design", "Agile"],
    achievements: [
      "Built and deployed responsive production web application features using React.js, Tailwind CSS, and JavaScript (ES6+), resolving cross-browser UI bugs reported during QA",
      "Integrated internal and third-party RESTful APIs to solve real-time data rendering bottlenecks and delivered progress updates in daily Agile stand-ups",
      "Collaborated with cross-functional teams to analyze client business requirements and translate briefs into shippable, high-converting interfaces"
    ]
  },
  {
    role: "Web Developer Intern",
    company: "Zidio Development",
    shortCode: "ZD",
    location: "Remote",
    period: "May 2026 – Oct 2026",
    duration: "6 mos",
    isCurrent: false,
    type: "Internship",
    description: "Engineered full-stack web features, modular front-end architectures, and optimized database queries across collaborative production sprints.",
    skills: ["Full-Stack Development", "Front-End Development", "Database Optimization", "Node.js"],
    achievements: [
      "Developed modular React components and responsive views following clean component architecture standards",
      "Collaborated on backend REST API design and MongoDB query optimization to reduce response latency",
      "Participated in code reviews, Git feature-branch workflows, and iterative sprint deliveries"
    ]
  },
  {
    role: "Full-Stack Web Developer Intern",
    company: "Labmentix Solutions",
    shortCode: "LX",
    location: "Remote",
    period: "Jun 2025 – Nov 2025",
    duration: "6 mos",
    isCurrent: false,
    type: "Internship",
    description: "Built end-to-end MERN stack web applications featuring responsive UI interfaces, Node.js/Express REST APIs, JWT authentication, and MongoDB persistence.",
    skills: ["React.js", "Node.js", "Express.js", "MongoDB", "JWT Authentication"],
    documents: [
      {
        title: "Official Offer Letter",
        image: require("../photos/offer_letter.png"),
        pdf: "/Offer_L.pdf"
      },
      {
        title: "Internship Completion Certificate",
        image: require("../photos/labmentix_Certificate.png"),
        pdf: "/labmentix.pdf"
      }
    ],
    achievements: [
      "Architected clean, responsive UI components using React.js and Tailwind CSS",
      "Implemented secure JWT authentication flows and custom RESTful API endpoints",
      "Completed 6-month structured engineering delivery verified with formal offer and completion credentials"
    ]
  }
];

export const certificatesData = {
  global: [
    {
      id: "g1",
      title: "Advanced Software Engineering Simulation",
      issuer: "Walmart Global Tech (via Forage)",
      date: "2026",
      category: "Global Simulation",
      image: require("../photos/walmart.png"),
      pdf: "/walmart.pdf",
      skillsLearned: ["Advanced Data Structures", "Relational Database Design", "Processor Architecture", "Software Optimization"],
      featured: true
    },
    {
      id: "g2",
      title: "Software Engineering Simulation",
      issuer: "Commonwealth Bank (via Forage)",
      date: "2026",
      category: "Global Simulation",
      image: require("../photos/commonwealth.png"),
      pdf: "/common_wealth.pdf",
      skillsLearned: ["Microservices", "API Security", "Enterprise Architecture", "DevOps Principles"],
      featured: true
    },
    {
      id: "g3",
      title: "Front-End Software Engineering Simulation",
      issuer: "Skyscanner (via Forage)",
      date: "2026",
      category: "Global Simulation",
      image: require("../photos/sykscanner.png"),
      pdf: "/sykscanner.pdf",
      skillsLearned: ["React Architecture", "Accessibility (a11y)", "Responsive Design", "Client-Side Testing"],
      featured: true
    },
    {
      id: "g4",
      title: "Data Analytics Job Simulation",
      issuer: "Deloitte (via Forage)",
      date: "2026",
      category: "Global Simulation",
      image: require("../photos/deloitte.png"),
      pdf: "/deloitte.pdf",
      skillsLearned: ["Data Quality Assessment", "Insight Visualization", "Executive Storytelling", "Statistical Analysis"],
      featured: true
    },
    {
      id: "g5",
      title: "GenAI Powered Data Analytics",
      issuer: "Tata Group (via Forage)",
      date: "2026",
      category: "Global Simulation",
      image: require("../photos/tata.png"),
      pdf: "/tata.pdf",
      skillsLearned: ["Generative AI Tools", "Predictive Analytics", "Business Intelligence", "Prompt Engineering"],
      featured: true
    }
  ],
  professional: [
    {
      id: "p1",
      title: "Software Development Internship Certificate",
      issuer: "Labmentix Solutions",
      date: "2024",
      category: "Professional Experience",
      image: require("../photos/labmentix_Certificate.png"),
      pdf: "/labmentix.pdf",
      skillsLearned: ["Full Stack Development", "MERN Stack", "REST APIs", "Production Code Quality"],
      featured: true
    },
    {
      id: "p2",
      title: "Full Stack Web Development",
      issuer: "Apna College",
      date: "2024",
      category: "Professional Certification",
      image: require("../photos/fullstack.png"),
      pdf: "/Apna_college.pdf",
      skillsLearned: ["React.js", "Node.js", "Express.js", "MongoDB", "Tailwind CSS", "RESTful Architecture"],
      featured: true
    },
    {
      id: "p3",
      title: "AI & Machine Learning Foundations",
      issuer: "AI Specialized Academy",
      date: "2024",
      category: "Professional Certification",
      image: require("../photos/AIML.png"),
      pdf: "/AIML.pdf",
      skillsLearned: ["Supervised Learning", "Model Training", "Neural Networks", "Data Preprocessing"],
      featured: true
    },
    {
      id: "p4",
      title: "Version Control with Git & GitHub",
      issuer: "Open Academy",
      date: "2024",
      category: "Professional Certification",
      image: require("../photos/vorsion.png"),
      pdf: "/version.pdf",
      skillsLearned: ["Branching Workflows", "Pull Requests", "Merge Conflict Resolution", "CI/CD Actions"],
      featured: false
    },
    {
      id: "p5",
      title: "Cloud Computing Fundamentals",
      issuer: "Cloud Institute",
      date: "2024",
      category: "Professional Certification",
      image: require("../photos/cloud.png"),
      pdf: "/Cloud_C.pdf",
      skillsLearned: ["Cloud Storage", "Serverless Infrastructure", "Virtual Machines", "Scalability"],
      featured: false
    }
  ],
  udemy: [
    {
      id: "u1",
      title: "AI & Machine Learning Mastery",
      issuer: "Udemy",
      date: "2024",
      category: "Udemy Specialization",
      image: require("../photos/AI&ML.png"),
      pdf: "/AI&ML.pdf",
      skillsLearned: ["Deep Learning", "NLP Basics", "TensorFlow", "Computer Vision"],
      featured: true
    },
    {
      id: "u2",
      title: "Data Science Complete Bootcamp",
      issuer: "Udemy",
      date: "2024",
      category: "Udemy Specialization",
      image: require("../photos/DS.png"),
      pdf: "/DS.pdf",
      skillsLearned: ["Pandas", "NumPy", "Matplotlib", "Exploratory Data Analysis"],
      featured: true
    },
    {
      id: "u3",
      title: "Full Stack Web Development Masterclass",
      issuer: "Udemy",
      date: "2024",
      category: "Udemy Specialization",
      image: require("../photos/FullS.png"),
      pdf: "/fullstack.pdf",
      skillsLearned: ["Modern JavaScript", "React State Management", "Node Security", "API Design"],
      featured: false
    },
    {
      id: "u4",
      title: "Java Programming Masterclass",
      issuer: "Udemy",
      date: "2024",
      category: "Udemy Specialization",
      image: require("../photos/java.png"),
      pdf: "/java.pdf",
      skillsLearned: ["OOP Concepts", "Multithreading", "Collections Framework", "JDBC & MySQL"],
      featured: false
    },
    {
      id: "u5",
      title: "Python for Data Science & ML",
      issuer: "Udemy",
      date: "2024",
      category: "Udemy Specialization",
      image: require("../photos/python.png"),
      pdf: "/python.pdf",
      skillsLearned: ["Python Data Structures", "Statistical Analysis", "Scikit-Learn", "Jupyter"],
      featured: false
    },
    {
      id: "u6",
      title: "Machine Learning A-Z",
      issuer: "Udemy",
      date: "2024",
      category: "Udemy Specialization",
      image: require("../photos/ML.png"),
      pdf: "/ML.pdf",
      skillsLearned: ["Regression", "Classification", "Clustering", "Model Evaluation"],
      featured: false
    }
  ]
};
