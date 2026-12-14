import {
  projects,
  resumes,
  certificates,
  experience,
  profile,
  skills,
} from "../data.js";
import {
  tables,
  explain,
  layers,
  defenses,
  cases,
  validate,
  scenarios,
  pipeline,
  tips,
} from "../labs.js";
export const attendanceGuide = {
  summary:
    "Here, Mohamed explores mobile development through a Flutter application designed to simplify student attendance management.",
  project: "attendance",
  tech: skills.mobile,
  role: "software-engineer",
};
export const numbers = (i) => String(i + 1).padStart(2, "0");
const narration = [
  "Mohamed studies Computer Science in Cairo and expects to graduate in 2027.",
  "Watch neighboring values swap places until the array is in order.",
  "Each booking connects a client to a service.",
  "Backend .NET is Mohamed’s focus. Follow this booking request through ASP.NET Core to SQL Server.",
  "The booking rules can stay independent of HTTP and SQL.",
  "A test passes when the response matches the expected result.",
  "Mohamed is learning to check ownership as well as identity.",
  "From service bookings to lost items, each project solves a different problem.",
  "These documents track training in backend development and cybersecurity.",
  "Choose the resume that fits your opportunity, or contact Mohamed.",
];
export const channels = [
  [
    "My Story",
    "#ffbd82",
    "Start with Mohamed’s story.",
    "Mohamed is a final-year Computer Science student in Cairo. He’s working toward a career in backend .NET development.",
    "Travel between the dates to see what changed.",
    "C# · ASP.NET Core · SQL Server",
    "booking",
    "backend-dotnet",
  ],
  [
    "Computer Science",
    "#8be9e2",
    "What makes an array different from a tree?",
    "An array keeps values in sequence. A tree gives each child a parent. A graph can connect any pair of nodes.",
    "Run the sort and watch neighbors exchange places.",
    "Algorithms · Data structures · OOP",
    "lost",
    "software-engineer",
  ],
  [
    "Database Design",
    "#a5ccff",
    "What if a client books the same service twice?",
    "Each reservation has its own booking ID. The client and service IDs can repeat without losing the earlier booking.",
    "Select a table to inspect its keys.",
    skills.data,
    "booking",
    "database",
  ],
  [
    "Backend Engineering",
    "#ffb06b",
    "Welcome to Mohamed’s main specialization.",
    "Follow one booking request through ASP.NET Core, from a token check to a database operation and back.",
    "Choose a simulated request and send the packet.",
    skills.backend,
    "booking",
    "backend-dotnet",
  ],
  [
    "Software Architecture",
    "#d8bffa",
    "Which part of an application owns its rules?",
    "A controller receives the request. An application handler coordinates the work. Domain rules stay independent of the database.",
    "Separate the layers and inspect their dependencies.",
    skills.design,
    "shop",
    "software-engineer",
  ],
  [
    "Quality Assurance",
    "#9ddfa9",
    "What happens when the input is wrong?",
    "Mohamed checked APIs at CodeAlpha and wrote automated tests for Lost & Found. A rejected request can be a passing test.",
    "Try the faulty simulation and compare expected and actual responses.",
    skills.testing,
    "lost",
    "qa",
  ],
  [
    "Application Security",
    "#7ddcfc",
    "Signing in is only the first check.",
    "Mohamed is developing his security skills through access controls, token handling and validation. A valid identity alone cannot prove ownership.",
    "Compare identity alone with layered checks.",
    skills.security,
    "lost",
    "appsec",
  ],
  [
    "Projects",
    "#ffbd83",
    "Step inside the project gallery.",
    "These projects connect design choices to working software, from approving a lost-item claim to taking a booking.",
    "Choose an installation for its engineering case study.",
    skills.design,
    "booking",
    "backend-dotnet",
  ],
  [
    "Certificates & Experience",
    "#eed392",
    "Take a closer look at the original evidence.",
    "These documents trace Mohamed’s training in .NET, teamwork and cybersecurity alongside his internship and education.",
    "Choose a credential to read or download the original.",
    "ASP.NET Core · Infrastructure protection",
    "jobs",
    "software-engineer",
  ],
  [
    "Resumes & Contact",
    "#b7cffd",
    "Which perspective fits your opportunity?",
    "Each resume highlights a different part of the same journey. Backend .NET is Mohamed’s primary focus.",
    "Select a role, preview the document or get in touch.",
    skills.backend,
    "booking",
    "backend-dotnet",
  ],
].map(([name, color, welcome, summary, hint, tech, project, role], i) => ({
  name,
  color,
  welcome,
  summary,
  hint,
  tech,
  project,
  role,
  narration: narration[i],
  next:
    "Next up — " +
    [
      "Computer science",
      "Relational modeling",
      "Backend requests",
      "Software architecture",
      "Testing",
      "Security",
      "Projects",
      "Credentials",
      "Resumes",
      "My story",
    ][i],
}));
export const story = [...experience].reverse();
export const models = [
  story,
  ["Array", "Tree", "Graph"],
  Object.keys(tables),
  scenarios,
  layers,
  cases,
  defenses,
  projects,
  certificates,
  resumes,
];
export function description(i, j) {
  const d = models[i][j];
  switch (i) {
    case 0:
      return [d[2], d[3]];
    case 1:
      return [
        d,
        [
          "Compare adjacent values. Swap a pair when the left one is larger.",
          "Each node branches to its children. The root starts the hierarchy.",
          "Edges describe connections. A node can have several neighbors.",
        ][j],
      ];
    case 2:
      return [d, tables[d].at(-1)];
    case 3:
      return [d[0], "Simulated ASP.NET Core request · " + d[1] + " " + d[2]];
    case 4:
      return [d, explain[j]];
    case 5:
      return [
        d[0],
        "Expected HTTP " + d[2] + ". " + validate(d[1], j !== 6)[1] + ".",
      ];
    case 6:
      return [
        [
          "Secure communication",
          "Rate limiting",
          "Authentication",
          "Access control",
          "Input validation",
          "Security logging",
        ][j],
        d,
      ];
    case 7:
      return [d.title, d.solution];
    case 8:
      return [d.title, d.issuer + " · " + d.date + " · " + d.skills];
    case 9:
      return [d.title, d.description];
  }
}
export {
  projects,
  resumes,
  certificates,
  experience,
  profile,
  tables,
  pipeline,
  tips,
  cases,
  validate,
  scenarios,
};
