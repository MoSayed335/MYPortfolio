export const profile = {
  name: "Mohamed Sayed Abdelkader",
  headline: "Computer Science Student & Backend .NET Developer",
  location: "Cairo, Egypt",
  summary:
    "I build APIs with C# and ASP.NET Core. I’m interested in how a request travels through a system, what gets stored and how to check that the right person gets the right result.",
  education:
    "Final-year Computer Science student · Cairo Higher Institute for Engineering, Computer Science and Management · Expected graduation 2027",
};
export const contact = {
  email: "mo.sayed2037@gmail.com",
  github: "https://github.com/MoSayed335",
  linkedin: "https://linkedin.com/in/mo7amed-abdelkader",
};
export const skills = {
  backend:
    "C# · ASP.NET Core MVC & Web API · REST · Dependency Injection · SignalR · Hangfire · Docker",
  mobile: "Flutter · Dart · Provider",
  data: "SQL Server · Entity Framework Core · LINQ",
  design: "SOLID · Clean Architecture · CQRS · MediatR · Repository Pattern",
  testing: "Postman · xUnit · Moq · Integration testing",
  security: "ASP.NET Core Identity · JWT · Role-based authorization",
};
export const journey = [
  "The Beginning",
  "The Logic",
  "The Blueprint",
  "The Engine",
  "The Architecture",
  "The Quality",
  "The Shield",
  "The Creation",
  "The Milestones",
  "The Identity",
  "The Next Chapter",
];
export const ids = [
  "journey",
  "logic",
  "blueprint",
  "engine",
  "architecture",
  "quality",
  "shield",
  "projects",
  "credentials",
  "resumes",
  "contact",
];
export const experience = [
  [
    "Sep 2026",
    "Bootcamp",
    "DIGITERA · Technical Track",
    "Built LostAndFound.API and collaborated on JobApplication.API.",
  ],
  [
    "Jun 2026",
    "Internship",
    "CodeAlpha · Backend Development",
    "Debugged ASP.NET Core endpoints and checked their behavior against manual test cases.",
  ],
  [
    "Apr – Jun 2026",
    "Training",
    "EraaSoft · Backend .NET",
    "Built web applications with SQL Server, authentication and payments.",
  ],
  [
    "Feb – Sep 2025",
    "Employment",
    "Amazon · ICQA Associate",
    "Audited fulfillment center inventory and investigated discrepancies in Cairo.",
  ],
  ["2023 – 2027", "Education", "Computer Science", profile.education],
];
export const certificates = [
  [
    "ocfa",
    "Cybersecurity Fundamentals Associate",
    "OPSWAT Academy",
    "2026-10-25",
    "Cybersecurity",
    "cybersecurity_fundamentals_associate.png",
    "Security fundamentals",
    "Mohamed Sayed",
    "Stm04cHnFw",
    "2027-10-24",
  ],
  [
    "icip",
    "Introduction to Critical Infrastructure Protection",
    "OPSWAT Academy",
    "2026-10-13",
    "Cybersecurity",
    "introduction_to_cip.png",
    "Infrastructure protection",
    "Mohamed Sayed",
    "I1Dr81uJvA",
    "2027-10-13",
  ],
  [
    "digitera",
    "DIGITERA Technical Track",
    "iCareer & Plan International Egypt",
    "2026-09",
    "Bootcamp",
    "WhatsApp Image 2026-09-27 at 12.50.12 AM (3).jpeg",
    "Team development · Web APIs",
    "Mohamed Sayed Abdelkader Sayed",
  ],
  [
    "dotnet",
    "Back-End (.NET) Diploma",
    "EraaSoft Academy",
    "2026-07-25",
    "Backend",
    "WhatsApp Image 2026-09-27 at 12.50.13 AM.jpeg",
    "ASP.NET Core · SQL Server",
    "Mohamed Sayed Abdelkader",
  ],
].map(
  ([
    id,
    title,
    issuer,
    date,
    category,
    file,
    skills,
    recipient,
    credentialId,
    expires,
  ]) => ({
    id,
    title,
    issuer,
    date,
    category,
    file: "MYCertificant/" + file,
    skills,
    recipient,
    credentialId,
    expires,
    verificationUrl:
      credentialId &&
      "https://learn.opswatacademy.com/certificate/" + credentialId,
    featured: ["dotnet", "ocfa"].includes(id),
  }),
);
export const resumes = [
  [
    "backend-dotnet",
    "Backend .NET Developer",
    "",
    "REST APIs, booking workflows and real-time updates with ASP.NET Core.",
    "C# · EF Core · SignalR · JWT",
    ["booking", "lost", "shop"],
    ["dotnet", "digitera"],
    "#ffb378",
  ],
  [
    "software-engineer",
    "Software Engineer",
    "Software_Engineering",
    "Designing maintainable applications and checking behavior with unit and integration tests.",
    "SOLID · CQRS · MediatR · xUnit · Flutter · Dart",
    ["lost", "jobs", "shop", "attendance"],
    ["digitera", "dotnet"],
    "#98c5ff",
  ],
  [
    "qa",
    "Software Testing & QA",
    "Software_Testing_QA",
    "Manual endpoint verification, automated tests and structured debugging.",
    "Postman · Moq · xUnit · WebApplicationFactory",
    ["lost"],
    ["digitera"],
    "#b5dc95",
  ],
  [
    "appsec",
    "Application Security",
    "Application_Security",
    "Seeking internship experience in application security. My projects cover access control and upload validation.",
    "Identity · JWT · Upload validation",
    ["lost", "shop"],
    ["ocfa", "icip"],
    "#eab3ff",
  ],
  [
    "database",
    "Database Development",
    "Database_Development",
    "Relational modeling for booking and claim workflows.",
    "SQL Server · EF Core · Migrations · LINQ",
    ["booking", "lost"],
    ["dotnet"],
    "#87dbcc",
  ],
  [
    "support",
    "Application Support",
    "Application_Support",
    "Investigating API behavior through structured logs, exception handling and health checks.",
    "Serilog · Postman · SQL Server · Hangfire",
    ["lost", "booking"],
    ["dotnet"],
    "#ff9797",
  ],
].map(
  ([
    id,
    title,
    suffix,
    description,
    skills,
    projects,
    certificates,
    color,
  ]) => ({
    id,
    title,
    description,
    skills,
    projects,
    certificates,
    color,
    file:
      "MyCV/Mohamed_Sayed_Abdelkader" +
      (suffix ? "_" + suffix + "_CV" : "") +
      ".pdf",
  }),
);
export const projects = [
  [
    "booking",
    "Shatbly",
    "Servers-Booking-Platform",
    "Services booking platform",
    "Client|Booking|Worker",
    "Course project · Backend development",
    "How can a client reserve a time that a worker can actually accept?",
    "I built a five-step booking flow with availability checks, worker acceptance, recurring visits and cancellation rules.",
    "A reservation and an accepted job are different states. Keeping them separate makes cancellations easier to reason about.",
    {
      Backend:
        "SignalR delivers live chat and tracking. Hangfire handles background jobs.",
      Architecture:
        "ASP.NET Core MVC delegates commands and queries to MediatR handlers in a Clean Architecture design.",
      Database:
        "EF Core maps services, availability and bookings to SQL Server.",
      Security:
        "Clients, workers and admins have distinct permissions. Sign-in includes OAuth2 and OTP verification.",
    },
  ],
  [
    "lost",
    "Lost & Found",
    "LostAndFound.API",
    "Matching and claims API",
    "Report|Claim|Return",
    "Bootcamp final project · API development",
    "Several people can recognize the same item. Who can approve a return?",
    "I ranked possible matches by category, location, time and text, then modeled the claim and return process.",
    "An approval has to settle competing requests in the same operation. That rule gives the tests a precise outcome to check.",
    {
      Backend:
        "The .NET 9 API scores reports and tracks active, claimed and returned items.",
      Database:
        "EF Core and SQL Server persist state changes. Approval rejects competing requests atomically.",
      Architecture:
        "CQRS handlers use repositories and a unit of work. Serilog records application events.",
      Testing:
        "I wrote 72 unit and integration tests with xUnit, Moq and WebApplicationFactory.",
      Security:
        "Identity and JWT establish the user. Ownership checks prevent self-claims. Upload checks cover size, extension and file signature.",
    },
  ],
  [
    "shop",
    "E-Commerce API",
    "Ecommerce-API",
    "From MVC to REST",
    "Catalog|Cart|Order",
    "Backend development",
    "How can another client use the store without depending on its MVC pages?",
    "I moved product filtering, cart operations and Stripe checkout behind a REST API with 34 endpoints across six modules.",
    "Moving checkout behind an endpoint makes the boundary between the UI and order processing explicit.",
    {
      Backend: "ASP.NET Core exposes catalog, cart and order operations.",
      Database: "EF Core and SQL Server store products and orders.",
      Architecture:
        "Clean Architecture separates API handling from repository access.",
      Security:
        "JWT authentication, refresh-token rotation, email OTP and three permission levels protect account operations.",
    },
  ],
  [
    "attendance",
    "Smart Attendance System",
    "student_attendance",
    "Intelligent Attendance Management",
    "Session|Check-in|Review",
    "Mobile Application Development · Flutter & Dart",
    "How can instructors accept check-ins for a limited time and still let students challenge an incorrect mark?",
    "I built a Flutter prototype with separate student and instructor dashboards. Instructors open timed sessions. Students check in, review their records across courses and request corrections. The app runs on in-memory sample data.",
    "Keeping the correction request separate from the attendance record lets an instructor review the reason before changing a mark.",
    {
      Features:
        "Students can review a calendar, track streaks and compare points on a leaderboard. Instructors can explore attendance heatmaps, see absence risk flags and approve or reject corrections.",
      Architecture:
        "The core layer defines themes and rules. The data layer holds Dart models and three ChangeNotifier providers for authentication, attendance and gamification. The presentation layer separates shared widgets from role-specific screens.",
      Technologies:
        "Flutter and Dart power the Material interface. Provider shares state across screens, table_calendar displays attendance by date and percent_indicator draws progress indicators.",
      Challenges:
        "A check-in must fall within an open session. The attendance provider checks for duplicates and conflicting check-ins across courses within five minutes, then applies the late threshold.",
      Decisions:
        "I kept the records in memory so both roles can try the full review flow without a server. Approving a request updates the matching record and marks it as corrected. Changes last only for the current run.",
    },
  ],
  [
    "cinema",
    "Cinema",
    "Cinema",
    "Ticketing and payments",
    "Film|Showtime|Ticket",
    "Full-stack MVC development",
    "The same film can have multiple showtimes and seat prices.",
    "I built an MVC booking flow that calculates ticket prices by seat type and takes payment through Stripe.",
    "A showtime gives each booking a specific screening, even when the same film plays twice.",
    {
      Backend:
        ".NET 9 and ASP.NET Core MVC handle listings, pricing and checkout.",
      Database: "SQL Server stores movies, showtimes, seat types and bookings.",
      Security:
        "SuperAdmin, Admin, Employee and Customer roles scope permissions.",
    },
  ],
  [
    "jobs",
    "JobApplication.API",
    "JobApplication.API",
    "Collaborative recruitment API",
    "Candidate|Application|Job",
    "DIGITERA · Team contributor",
    "How do candidates and recruiters work with the same job application?",
    "I worked on candidate, recruiter, job and application modules with a bootcamp team using Git and GitHub.",
    "Sharing migrations gives teammates a common record of schema changes.",
    {
      Backend: "ASP.NET Core Web API exposes the recruitment modules.",
      Database: "EF Core migrations track the data model.",
    },
  ],
].map(
  ([
    id,
    title,
    repo,
    subtitle,
    flow,
    role,
    problem,
    solution,
    lesson,
    views,
  ]) => ({
    id,
    title,
    url: contact.github + "/" + repo,
    subtitle,
    flow: flow.split("|"),
    role,
    problem,
    solution,
    lesson,
    views,
  }),
);
