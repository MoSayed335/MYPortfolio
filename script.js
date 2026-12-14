import "@fontsource-variable/geist/index.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./style.css";
import {
  projects,
  certificates,
  resumes,
  contact,
  profile,
  skills,
  journey,
  ids,
} from "./src/data.js";
import { system, rail, logo } from "./src/system.js";
import { labs, initLabs } from "./src/labs.js";
import {
  $,
  dialog,
  btn,
  link,
  num,
  open,
  api,
  study,
  viewer,
  copy,
  selector,
  projectRow,
  timeline,
  gallery,
} from "./src/library.js";
const params = new URLSearchParams(location.search),
  quick = params.get("view") === "recruiter";
let role = resumes.find((r) => r.id === params.get("role"));
const root = document.documentElement;
const media = matchMedia("(prefers-reduced-motion: reduce)");
const reduced = () => media.matches || root.classList.contains("reduce");
root.classList.toggle("light", localStorage.theme === "light");
root.classList.toggle("reduce", localStorage.motion === "reduce");
const icon = (d) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const sun = icon(
  '<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
);
const arrow = icon('<path d="M12 3v18m-7-7 7 7 7-7"/>');
const apiIcon = icon('<path d="m7 6-6 6 6 6m10-12 6 6-6 6M14 3l-4 18"/>');
const nav = ["journey", "projects", "credentials", "resumes", "contact"];
const title = (id) => id[0].toUpperCase() + id.slice(1);
const label = (i) =>
  `<small class="label">Chapter ${num(i)} <i></i> ${journey[i]}</small>`;
const chapter = (i, html, cls = "") =>
  `<section id="${ids[i]}" class="${cls}" tabindex="-1">${html}</section>`;
const contactLinks = `<div class="tools"><a class="primary" href="mailto:${contact.email}">Get in touch ↗</a>${btn("copy", "Copy email")}${link(contact.github, "GitHub")}${link(contact.linkedin, "LinkedIn")}</div>`;
const hero = () =>
  chapter(
    0,
    `<div class="heroCopy">${label(0)}
<h1><span>Beyond</span><span>the <em>Code</em><b>.</b></span></h1>
<div class="intro"><h2>${profile.name}</h2><p>${profile.headline}</p></div>
<div class="tools">${btn("logic", "Start the journey " + arrow, "primary")}${btn("projects", "Explore projects ↗")}</div>
<div class="cinemaSlot"><button id="cinemaEnter"><svg viewBox="0 0 36 24" aria-hidden="true"><ellipse cx="18" cy="12" rx="16" ry="8" transform="rotate(-22 18 12)"/><path d="M15 7L23 12 15 17Z"/></svg>Enter Cinematic Experience</button></div><div class="shortcuts"><a href="#resumes">View resumes ↗</a><a href="#contact">Contact me ↗</a></div></div><div class="art">${system()}</div>
<div class="heroFoot"><span><i></i> ${profile.location}</span><span>From curiosity to engineering.</span>${btn("api", apiIcon + " Explore my API")}</div>`,
    "hero",
  );
const chapters = () =>
  labs
    .map(([a, b, desc, stack, content], i) =>
      chapter(
        i + 1,
        `<div>${label(i + 1)}<h2>${a}<br><em>${b}</em></h2><p>${desc}</p><aside>${stack}</aside></div><div class="lab"><small>Fig. ${num(i + 1)} / ${["Array explorer", "Relational model", "Request simulation", "Dependency map", "Test simulation", "Access simulation"][i]}</small>${content}</div>`,
        "split",
      ),
    )
    .join("");
const head = (i, a, b) => label(i) + `<h2>${a} <em>${b}</em></h2>`;
const projectsSection = chapter(
  7,
  head(7, "Selected", "projects.") +
    '<div id="work"></div><div class="tools">' +
    link(contact.github, "All repositories") +
    btn("resumes", "View resumes →") +
    "</div>",
);
const milestones = chapter(
  8,
  head(8, "Progress leaves", "evidence.") +
    '<div id="collection"></div><h3>Education & experience</h3>' +
    timeline,
);
const identity = chapter(
  9,
  head(9, "Choose your", "perspective.") + '<div id="picker"></div>',
);
const closing = chapter(
  10,
  `<div>${head(10, "The journey is still", "being written.")}<p>I’m looking for opportunities to build backend systems, learn from a team and put my work to the test.</p><a href="mailto:${contact.email}">${contact.email}</a>${contactLinks}<div class="tools">${btn("resumes", "Choose a resume")}${btn("journey", "Back to the beginning ↑")}</div></div><div class="endMark"><svg viewBox="0 0 61 60" aria-label="System converging into MS"></svg></div>`,
  "split",
);
const recruiter = () =>
  chapter(
    0,
    `<small class="label">Recruiter view / ${profile.location}</small><h1>${profile.name}</h1><h3>${profile.headline}</h3><p>${profile.education}</p><p id="summary"></p><aside id="stack"></aside>${contactLinks}`,
  ) +
  chapter(9, '<h2>Role-specific resumes</h2><div id="picker"></div>') +
  chapter(7, '<h2>Featured work</h2><div id="work"></div>') +
  chapter(
    8,
    '<h2>Credentials & experience</h2><div id="quickCert" class="tools"></div>' +
      timeline,
  ) +
  chapter(10, "<h2>" + contact.email + "</h2>" + contactLinks);
$("#app").innerHTML =
  `<a class="skip" href="#journey">Skip navigation</a><header><div class="bar"><a class="brand" href="#journey" aria-label="Mohamed Sayed, beginning">${logo}<span>Mohamed Sayed</span></a><nav>${nav.map((id) => '<a href="#' + id + '">' + title(id) + "</a>").join("")}</nav>
<div class="actions"><button data-do="theme" aria-label="Toggle theme" title="Toggle theme">${sun}</button><button data-do="palette" aria-label="Command palette" title="Ctrl + K">⌘ K</button>${btn("switch", quick ? "Journey ↗" : "Recruiter view ↗", "switch")}<button class="mobile" data-do="palette" aria-label="Menu">☰</button></div></div></header>
<main class="${quick ? "quick" : ""}">${quick ? recruiter() : hero() + chapters() + projectsSection + milestones + identity + closing}</main>
<footer>${btn("motion", "Reduce motion")}${btn("api", "Explore my API")}${btn("palette", "Commands　Ctrl K")}</footer>
${quick ? "" : `<div class="progress"><button data-do="palette" id="current"></button><div class="ticks">${ids.map((id, i) => `<a href="#${id}" title="${journey[i]}" aria-label="${journey[i]}"></a>`).join("")}</div><svg viewBox="0 0 100 60" aria-hidden="true"></svg>${btn("motion", "Reduce motion")}</div>`}`;
function update() {
  const active = role || resumes[0];
  $("#picker").innerHTML = selector(role);
  $("#picker .selected").setAttribute("aria-pressed", "true");
  $("#picker").style.setProperty("--role", active.color);
  const featured = role
    ? role.projects.map((id) => projects.find((p) => p.id === id))
    : projects;
  $("#work").innerHTML = (quick ? featured.slice(0, 4) : projects)
    .map(projectRow)
    .join("");
  if (role)
    document
      .querySelectorAll(".project")
      .forEach((b) =>
        b.classList.toggle(
          "match",
          role.projects.includes(b.dataset.do.split(":")[1]),
        ),
      );
  if (quick) {
    $("#summary").textContent = role?.description || profile.summary;
    $("#stack").textContent =
      role?.skills ||
      skills.backend + " · " + skills.data + " · " + skills.mobile;
    $("#quickCert").innerHTML = certificates
      .filter((c) => (role ? role.certificates.includes(c.id) : c.featured))
      .map((c) => btn("doc:" + c.id, c.title + " ↗"))
      .join("");
  }
}
update();
const commands = () => [
  ...ids.map((id, i) => [id, num(i) + " / " + title(id) + " · " + journey[i]]),
  ["cinema", "Enter Cinematic Experience"],
  ["api", "Explore my API"],
  ["switch", quick ? "Switch to journey" : "Recruiter view"],
  ["theme", "Toggle theme"],
  ["motion", "Reduce motion"],
  ["copy", "Copy email"],
  ["github", "GitHub"],
  ["linkedin", "LinkedIn"],
  ...resumes.map((r) => ["doc:" + r.id, "Resume / " + r.title]),
  ...projects.map((p) => ["case:" + p.id, "Project / " + p.title, p.role]),
];
function palette() {
  open(
    "Navigate",
    '<input type="search" placeholder="Find a chapter, resume or action" aria-label="Search commands"><div id="commands"></div>',
  );
  const input = $("dialog input");
  input.oninput = () =>
    ($("#commands").innerHTML =
      commands()
        .filter(([, t, tags = ""]) =>
          (t + " " + tags).toLowerCase().includes(input.value.toLowerCase()),
        )
        .map(([a, t]) => btn(a, t))
        .join("") || "No matches");
  input.oninput();
  input.focus();
  dialog.onkeydown = (e) => {
    const items = [input, ...document.querySelectorAll("#commands button")];
    let i = items.indexOf(document.activeElement);
    if (e.key === "Enter" && !i) {
      e.preventDefault();
      items[1]?.click();
    }
    if (["ArrowUp", "ArrowDown"].includes(e.key)) {
      e.preventDefault();
      items[
        (items.length + i + (e.key === "ArrowUp" ? -1 : 1)) % items.length
      ].focus();
    }
  };
}
function preferences() {
  document.querySelectorAll("[data-do=motion]").forEach((b) => {
    b.textContent = media.matches
      ? "Reduced motion · OS"
      : reduced()
        ? "Enable motion"
        : "Reduce motion";
    b.disabled = media.matches;
  });
}
preferences();
media.addEventListener("change", preferences);
document.addEventListener("keydown", (e) => {
  if (film) return;
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    dialog.onkeydown = null;
    palette();
  }
});
document.addEventListener("click", (e) => {
  const action = e.target.closest("[data-do]")?.dataset.do;
  if (!action || ["prev", "next"].includes(action)) return;
  const [key, id] = action.split(":");
  dialog.onkeydown = null;
  if (key === "doc")
    return viewer([...resumes, ...certificates].find((d) => d.id === id));
  if (key === "case") return study(projects.find((p) => p.id === id));
  if (key === "api") return api();
  if (key === "palette") return palette();
  dialog.close();
  if (key === "cinema") return enterFilm();
  if (key === "role" || key === "overview") {
    role = resumes.find((r) => r.id === id);
    const url = new URL(location.href);
    role ? url.searchParams.set("role", id) : url.searchParams.delete("role");
    history.replaceState(null, "", url);
    update();
    $("#picker " + (role ? ".selected" : "[data-do=overview]")).focus({
      preventScroll: true,
    });
    return;
  }
  if (key === "switch") {
    const url = new URL(location.href);
    url.hash = "";
    if (quick) url.searchParams.delete("view");
    else url.searchParams.set("view", "recruiter");
    location.href = url.href;
  }
  if (key === "theme")
    localStorage.theme = root.classList.toggle("light") ? "light" : "dark";
  if (key === "motion") {
    localStorage.motion = root.classList.toggle("reduce") ? "reduce" : "auto";
    preferences();
  }
  if (key === "copy") copy(contact.email);
  if (["github", "linkedin"].includes(key))
    window.open(contact[key], "_blank", "noopener");
  if (ids.includes(key)) {
    const target = $("#" + key);
    if (!target) location.href = "./#" + key;
    else {
      location.hash = key;
      target.focus({ preventScroll: true });
      target.scrollIntoView();
    }
  }
});
if (!quick) {
  initLabs($, reduced);
  gallery();
  const finalMorph = rail($(".endMark svg")),
    morph = rail($(".progress svg")),
    sections = [...document.querySelectorAll("section")];
  const ticks = [...document.querySelectorAll(".ticks a")];
  let queued = false,
    last = -1;
  function paint() {
    queued = false;
    const y = scrollY + innerHeight * 0.4;
    const index =
      scrollY + innerHeight >= document.documentElement.scrollHeight - 2
        ? 10
        : Math.max(
            0,
            sections.findLastIndex((s) => s.offsetTop <= y),
          );
    const here = sections[index];
    const fraction =
      index === 10
        ? 0
        : Math.min(1, Math.max(0, (y - here.offsetTop) / here.offsetHeight));
    morph(index + (reduced() ? 0 : fraction));
    const endProgress = Math.min(
      1,
      Math.max(
        0,
        (scrollY + innerHeight - sections[10].offsetTop) /
          Math.min(innerHeight * 0.65, sections[10].offsetHeight * 0.7),
      ),
    );
    if (endProgress > 0) finalMorph(reduced() ? 10 : 7 + endProgress * 3);
    if (scrollY < innerHeight * 1.3 && !reduced())
      $(".art").style.setProperty(
        "--explode",
        Math.min(1, scrollY / innerHeight),
      );
    $(".progress").classList.toggle("visible", scrollY > innerHeight * 0.68);
    if (index !== last) {
      last = index;
      $("#current").textContent = num(index) + " / 10 — " + journey[index];
      ticks.forEach((a, i) => a.classList.toggle("past", i <= index));
      document
        .querySelectorAll("nav a")
        .forEach((a) =>
          a.classList.toggle(
            "active",
            a.hash === "#" + ids[index] || (index < 7 && a.hash === "#journey"),
          ),
        );
      $(".endMark").classList.toggle("arrive", index === 10);
    }
  }
  const schedule = () => {
    if (!queued) {
      queued = true;
      requestAnimationFrame(paint);
    }
  };
  addEventListener("scroll", schedule, { passive: true });
  addEventListener("resize", schedule);
  new ResizeObserver(schedule).observe($("main"));
  paint();
  $(".art").onpointermove = (e) => {
    if (reduced() || e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty(
      "--tilt",
      ((e.clientX - r.left) / r.width - 0.5) * 12 + "deg",
    );
  };
}
if (ids.includes(location.hash.slice(1)))
  requestAnimationFrame(() =>
    ($(location.hash) || $("#journey")).scrollIntoView({ behavior: "instant" }),
  );
let film;
async function enterFilm() {
  if (film) return;
  const original = document.activeElement;
  const host = document.createElement("div");
  film = host;
  host.id = "film";
  host.innerHTML = '<button class="filmCancel">Exit cinematic mode ×</button>';
  document.body.append(host);
  $("#app").inert = true;
  const url = new URL(location.href);
  url.searchParams.set("mode", "cinematic");
  history.replaceState(null, "", url);
  let dispose;
  function exit(dest) {
    if (!film) return;
    dispose?.();
    dialog.close();
    film.remove();
    film = null;
    $("#app").inert = false;
    url.searchParams.delete("mode");
    if (dest === "recruiter" || quick) {
      url.hash = "";
      if (dest === "recruiter") url.searchParams.set("view", "recruiter");
      else url.searchParams.delete("view");
      location.href = url.href;
    } else {
      history.replaceState(null, "", url);
      original?.focus({ preventScroll: true });
    }
  }
  host.querySelector("button").onclick = () => exit();
  host.querySelector("button").focus();
  try {
    const { start } = await import("./src/cinematic/index.js");
    if (host === film) dispose = start(host, exit, reduced);
  } catch (error) {
    console.error(error);
    host.innerHTML =
      "<p>Scene unavailable. Check your connection and try again.</p><button>Return to Classic</button>";
    host.querySelector("button").onclick = () => exit();
  }
}
$("#cinemaEnter")?.addEventListener("click", enterFilm);
if (params.get("mode") === "cinematic") enterFilm();
