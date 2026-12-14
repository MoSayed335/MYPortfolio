import { shield } from "./diagrams.js";
const tables = {
  Students: [
    "StudentId PK",
    "Name NOT NULL",
    "One student can have many enrollments. Keep their name here so a correction only changes one row.",
  ],
  Enrollments: [
    "StudentId FK",
    "CourseId FK",
    "Grade NULL",
    "The two foreign keys form a composite primary key. This example allows one enrollment per student and course. An index on CourseId helps course lookups.",
  ],
  Courses: [
    "CourseId PK",
    "Title NOT NULL",
    "One course can have many students. The junction table resolves this many-to-many relationship without duplicating course titles.",
  ],
};
const scenarios = [
  ["GET /bookings/7", 200, "OK", 8],
  ["POST /bookings · missing date", 400, "Bad Request", 5],
  ["GET /bookings · signed out", 401, "Unauthorized", 3],
  ["GET /bookings/99", 404, "Not Found", 8],
  ["POST /bookings · valid", 201, "Created", 8],
];
const pipeline = [
  "Client",
  "HTTP request",
  "Middleware",
  "Authentication",
  "Authorization",
  "Controller",
  "Business logic",
  "Data access",
  "Database",
  "HTTP response",
];
const tips = [
  "Choose a booking operation.",
  "Send the route, headers and any request body.",
  "Start request logging and exception handling.",
  "Check the supplied identity token.",
  "Check the role required by this endpoint.",
  "Bind the input and check required fields.",
  "Apply booking rules.",
  "Translate the operation through EF Core.",
  "Read or write the booking in SQL Server.",
  "Return the result to the client.",
];
const cases = [
  ["Valid", 7, 201],
  ["Negative", -2, 400],
  ["Missing", undefined, 400],
  ["Wrong type", "7", 400],
  ["Duplicate", 2, 409],
  ["Minimum", 1, 201],
  ["Signed out", 3, 401],
];
function validate(id, authenticated) {
  if (!authenticated) return [401, "Sign in first"];
  if (id === undefined) return [400, "Item ID required"];
  if (!Number.isInteger(id) || id < 1) return [400, "Use a positive integer"];
  if (id === 2) return [409, "Claim already exists"];
  return [201, "Claim created"];
}
const defenses = [
  "HTTPS protects communication in transit.",
  "Rate limiting bounds repeated requests.",
  "Authentication checks identity. Store salted password hashes and expire tokens.",
  "Authorization checks access to this record.",
  "Input validation checks types and required fields.",
  "Security logs record decisions without storing tokens.",
];
const layers = [
  "Presentation → Application",
  "Infrastructure → Application",
  "Application → Domain",
  "Domain · independent rules",
];
const explain = [
  "A controller maps HTTP input to a use case.",
  "An EF Core adapter implements a repository interface defined by the application.",
  "A MediatR command handler coordinates a change. CQRS separates that change from read queries.",
  "Booking rules depend on neither SQL Server nor HTTP.",
];
export const labs = [
  [
    "Before the code,",
    "there’s logic.",
    "Programming starts with a question about order. An array keeps neighbors close, a tree organizes choices and a graph connects them. Try sorting the array one comparison at a time.",
    "Programming fundamentals · OOP · Data structures & algorithms · Problem solving · Operating systems · Computer networks",
    `<code id="line">int[] values = { 6, 2, 7, 4, 1, 5, 3 };</code><div id="bars"></div><div class="tools"><button id="step">Step</button><button id="sort">Run sort</button><button id="shuffle">Shuffle</button></div><p id="comparison" aria-live="polite"></p>`,
  ],
  [
    "Every application",
    "has a foundation.",
    "Where does a grade belong? In this simplified model of my student project, it belongs to the relationship between a student and a course. Select a table to trace the keys.",
    "SQL Server · EF Core · LINQ · Normalization",
    `<div id="erd">${Object.entries(tables)
      .map(
        ([name, cols], i) =>
          (i
            ? '<svg viewBox="0 0 42 40" aria-hidden="true"><path d="M0 20H42M' +
              (i === 1 ? "42 8L26 20 42 32" : "0 8L16 20 0 32") +
              '"/></svg>'
            : "") +
          "<button><b>" +
          name +
          "</b>" +
          cols
            .slice(0, -1)
            .map((c) => "<span>" + c + "</span>")
            .join("") +
          "</button>",
      )
      .join("")}</div><p id="relation"></p>
<select id="query" aria-label="Illustrative read-only SQL"><option>Course roster</option><option>Enrollment counts</option></select><pre id="sql"></pre>`,
  ],
  [
    "Turning data",
    "into behavior.",
    "A booking starts with an HTTP request. Follow it through my primary stack and see where a missing field or identity changes the route.",
    "C# · ASP.NET Core · MVC · REST APIs · JWT · Identity · EF Core · SQL Server · SignalR · Hangfire · Docker",
    `<div class="tools"><select id="scenario" aria-label="Request scenario">${scenarios.map(([q]) => "<option>" + q + "</option>").join("")}</select><button id="send">Send request</button></div><div class="trace"><ol id="pipeline">${pipeline.map((p) => "<li>" + p + "</li>").join("")}</ol></div><p id="status" aria-live="polite">Choose a request to trace its path.</p>`,
  ],
  [
    "Which parts",
    "should change?",
    "A small prototype can fit in a controller. As rules grow, separating them makes it easier to replace data access or test a change. Select a layer to explore its dependencies.",
    "SOLID · Separation of concerns · Dependency injection · Design patterns",
    `<div class="tools"><button id="coupled">Coupled</button><button id="modular">Modular</button></div><div id="layers"></div><p id="dependency"></p>`,
  ],
  [
    "Working once",
    "isn’t enough.",
    "During my CodeAlpha internship I checked endpoints manually. Here, each test submits an item ID to a simulated claim handler and compares the result with its expected HTTP status.",
    "Functional testing · Postman · Test cases · Debugging · Bug reporting",
    `<button id="run">Run test suite</button><table><thead><tr><th>Case</th><th>Expected</th><th>Actual</th><th>Result</th></tr></thead><tbody>${cases.map(([name, , code]) => "<tr><td>" + name + "</td><td>" + code + "</td><td>—</td><td>Ready</td></tr>").join("")}</tbody></table><p id="testStatus" aria-live="polite">POST /claims · Item 2 already has a claim.</p>`,
  ],
  [
    "Who should",
    "have access?",
    "Signing in proves identity. It doesn’t establish ownership of a booking. I’m learning to make that distinction explicit at each boundary of a backend application.",
    "Application security · Access control · Token management · Secure development",
    `<div class="tools"><button id="basic">Identity only</button><button id="guard">Layered controls</button></div><div id="defenses">${shield}${defenses.map((d, i) => "<div><b>0" + (i + 1) + "</b> " + d + "</div>").join("")}</div><p id="decision" aria-live="polite"></p>`,
  ],
];
export function initLabs($, reduced) {
  const wait = (ms) =>
    new Promise((resolve) => setTimeout(resolve, reduced() ? 0 : ms));
  let a = [6, 2, 7, 4, 1, 5, 3],
    i = 0,
    end = 6;
  function bars(msg = "Bubble sort · Compare adjacent values.", pair = -1) {
    $("#line").textContent = "int[] values = { " + a.join(", ") + " };";
    $("#bars").innerHTML = a
      .map(
        (v, k) =>
          `<div style="height:${v * 12}%" class="${k === pair || (k === pair + 1 && pair >= 0) ? "on" : ""}">${v}</div>`,
      )
      .join("");
    $("#comparison").textContent = end
      ? msg
      : "Sorted · Each pass moved the largest remaining value to the right.";
    $("#step").disabled = $("#sort").disabled = !end || running;
  }
  let running = false;
  function next() {
    const x = a[i],
      y = a[i + 1],
      k = i;
    if (x > y) [a[i], a[i + 1]] = [y, x];
    if (++i === end) {
      i = 0;
      end--;
    }
    bars(x + " and " + y + (x > y ? " · Swap" : " · Keep order"), k);
  }
  $("#step").onclick = next;
  $("#sort").onclick = async () => {
    running = true;
    $("#shuffle").disabled = true;
    while (end) {
      next();
      await wait(230);
    }
    running = false;
    $("#shuffle").disabled = false;
  };
  $("#shuffle").onclick = () => {
    for (let j = 6; j > 0; j--) {
      let k = Math.floor(Math.random() * (j + 1));
      [a[j], a[k]] = [a[k], a[j]];
    }
    i = 0;
    end = 6;
    bars();
  };
  bars();
  const all = (s) => Array.from(document.querySelectorAll(s));
  const choose = (buttons, i) =>
    buttons.forEach((b, k) => b.setAttribute("aria-pressed", i === k));
  const entities = all("#erd button");
  entities.forEach(
    (b, i) =>
      (b.onclick = () => {
        choose(entities, i);
        $("#relation").textContent = Object.values(tables)[i].at(-1);
        all("#erd svg").forEach((line, k) =>
          line.classList.toggle("on", i === 1 || i === k * 2),
        );
      }),
  );
  entities[1].click();
  $("#query").onchange = () =>
    ($("#sql").textContent = $("#query").selectedIndex
      ? "SELECT CourseId, COUNT(*) AS Total\nFROM Enrollments GROUP BY CourseId\n\nExample result   12  |  2"
      : "SELECT s.Name FROM Students s\nJOIN Enrollments e ON s.StudentId = e.StudentId\nWHERE e.CourseId = 12\n\nExample rows   Noor  ·  Ali");
  $("#query").onchange();
  $("#send").onclick = async () => {
    const [q, code, status, last] = scenarios[$("#scenario").selectedIndex];
    $("#send").disabled = $("#scenario").disabled = true;
    const nodes = all("#pipeline li");
    nodes.forEach((n) => (n.className = ""));
    for (const k of [...Array(last + 1).keys(), 9]) {
      nodes.forEach((n) => n.classList.remove("moving"));
      nodes[k].className = "on moving";
      $("#status").textContent =
        k === 9 ? code + " " + status + " · " + q : tips[k];
      if (k !== 9) await wait(690);
    }
    $("#send").disabled = $("#scenario").disabled = false;
  };
  let manual = false;
  function architecture(split) {
    choose([$("#coupled"), $("#modular")], +split);
    $("#layers").innerHTML = split
      ? layers.map((l) => "<button>" + l + "</button>").join("")
      : '<strong>Controller</strong><svg viewBox="0 0 300 60"><path d="M50 0L250 60M150 0L50 60M250 0L150 60M50 0L150 60M250 0L50 60"/></svg>HTTP ↔ Rules ↔ SQL';
    const buttons = all("#layers button");
    buttons.forEach(
      (b, i) =>
        (b.onclick = () => {
          manual = true;
          choose(buttons, i);
          $("#dependency").textContent = explain[i];
        }),
    );
    $("#dependency").textContent = split
      ? "Arrows show source dependencies. Dependency injection supplies the implementation at runtime."
      : "Changing storage touches the same controller that validates HTTP input and decides booking rules.";
  }
  architecture(false);
  for (const [i, b] of [$("#coupled"), $("#modular")].entries())
    b.onclick = () => {
      manual = true;
      architecture(i);
    };
  const observer = new IntersectionObserver(
    (entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.classList.add("draw");
          if (e.target.id === "layers" && !manual) architecture(true);
          observer.unobserve(e.target);
        }
    },
    { threshold: 0.6 },
  );
  observer.observe($("#layers"));
  observer.observe($("#erd"));
  $("#run").onclick = async () => {
    $("#run").disabled = true;
    const rows = all("tbody tr");
    for (const row of rows) {
      row.cells[2].textContent = "—";
      row.cells[3].textContent = "Ready";
      row.className = "";
    }
    let passes = 0;
    for (const [i, [name, id, expected]] of cases.entries()) {
      await wait(260);
      const [code, msg] = validate(id, name !== "Signed out"),
        ok = code === expected;
      passes += +ok;
      rows[i].cells[2].textContent = code;
      rows[i].cells[3].textContent = (ok ? "Pass" : "Fail") + " · " + msg;
      rows[i].className = "on";
    }
    $("#testStatus").textContent =
      passes + " of " + cases.length + " passed · Simulated responses";
    $("#run").disabled = false;
  };
  const controls = [$("#basic"), $("#guard")];
  controls.forEach(
    (b, i) =>
      (b.onclick = () => {
        choose(controls, i);
        $("#defenses").classList.toggle("guarded", !!i);
        $("#decision").textContent = i
          ? "403 Forbidden · The signed-in user doesn’t own this booking."
          : "200 OK · Identity alone lets a signed-in user read someone else’s booking.";
      }),
  );
  controls[1].click();
}
export {
  tables,
  scenarios,
  pipeline,
  tips,
  cases,
  validate,
  defenses,
  layers,
  explain,
};
