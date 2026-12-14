import { symbol } from "./diagrams.js";
import {
  projects,
  certificates,
  resumes,
  contact,
  experience,
  profile,
  skills,
  journey,
} from "./data.js";
import assets from "./assets.json";
export const $ = (s) => document.querySelector(s),
  dialog = $("dialog");
export const link = (url, title) =>
  `<a href="${url}" target="_blank" rel="noopener">${title} ↗</a>`;
export const num = (i) => String(i).padStart(2, "0");
export const btn = (action, text, cls = "") =>
  `<button class="${cls}" data-do="${action}">${text}</button>`;
export function open(title, content, cls = "") {
  dialog.className = cls;
  dialog.innerHTML = `<div class="modalHead"><h2 id="dialogTitle">${title}</h2>${btn("close", "×", "close")}</div>${content}`;
  dialog.setAttribute("aria-labelledby", "dialogTitle");
  $(".close").setAttribute("aria-label", "Close dialog");
  dialog.showModal();
  dialog.scrollTop = 0;
  $(".close").focus();
}
let timer;
export async function copy(value) {
  try {
    await navigator.clipboard.writeText(value);
    $("#toast").textContent = "Copied";
    clearTimeout(timer);
    timer = setTimeout(() => ($("#toast").textContent = ""), 2200);
  } catch {
    open("Copy text", "<textarea readonly></textarea>");
    $("textarea").value = value;
    $("textarea").select();
  }
}
export const projectRow = (p, i) =>
  btn(
    "case:" + p.id,
    `<small>${num(i + 1)}</small><strong>${p.title}</strong>${symbol(p.id)}<span>${p.subtitle}</span>↗`,
    "project",
  );
export function study(p) {
  open(
    p.title,
    `<small>${p.subtitle} / ${p.role}</small>
 <svg class="flow" viewBox="0 0 480 110" role="img" aria-label="${p.flow.join(" to ")}"><path d="M80 55H400" stroke="currentColor" stroke-dasharray="4 4"/>${p.flow.map((label, i) => `<g transform="translate(${80 + 160 * i} 55)"><path d="M-68 -24H52L68 -8V24H-68Z"/><text text-anchor="middle" y="5">${label}</text></g>`).join("")}</svg>
 <h3>The problem</h3><p>${p.problem}</p><h3>My approach</h3><p>${p.solution}</p>
 <div class="tools" id="views">${Object.keys(p.views)
   .map((k) => "<button>" + k + "</button>")
   .join("")}</div><p id="viewText" aria-live="polite"></p>
 <h3>Design takeaway</h3><p>${p.lesson}</p><div class="tools">${link(p.url, "GitHub repository")}${btn("resumes", "Choose a resume →")}</div>`,
    "study",
  );
  const buttons = [...document.querySelectorAll("#views button")];
  buttons.forEach(
    (b, i) =>
      (b.onclick = () => {
        buttons.forEach((el) => el.setAttribute("aria-pressed", b === el));
        $("#viewText").textContent = Object.values(p.views)[i];
      }),
  );
  buttons[0].click();
}
const download = (d) =>
  `<a download href="${assets[d.id].path}">Download ${d.file.toLowerCase().endsWith(".pdf") ? "PDF" : "original"} ↓</a>`;
let filtered = certificates;
export function viewer(d) {
  const list = resumes.includes(d)
    ? resumes
    : filtered.includes(d)
      ? filtered
      : certificates;
  const { pages, path } = assets[d.id];
  const change = (delta) =>
    viewer(list[(list.indexOf(d) + delta + list.length) % list.length]);
  open(
    d.title,
    `<div class="tools">${btn("prev", "← Previous")}${btn("next", "Next →")}<button aria-label="Zoom out" id="out">−</button><button aria-label="Zoom in" id="in">+</button>${download(d)}${link(path, "Open original")}${d.verificationUrl ? link(d.verificationUrl, "Verify") : ""}</div>
 <p>${d.issuer ? [d.issuer, d.date, d.recipient, d.skills, d.credentialId, d.expires && "Expires " + d.expires].filter(Boolean).join(" · ") : d.description}</p>
 <div class="paper" tabindex="0">${pages.map((page, i) => `<img src="${page}" alt="${d.title} page ${i + 1}">`).join("")}</div>`,
    "viewer",
  );
  const paper = $(".paper");
  let zoom = 1,
    start;
  const scale = (n) => {
    zoom = Math.min(4, Math.max(0.5, n));
    paper.style.setProperty("--zoom", zoom);
  };
  $("#in").onclick = () => scale(zoom + 0.25);
  $("#out").onclick = () => scale(zoom - 0.25);
  $("[data-do=prev]").onclick = () => change(-1);
  $("[data-do=next]").onclick = () => change(1);
  dialog.onkeydown = (e) => {
    if (e.key === "ArrowLeft") change(-1);
    if (e.key === "ArrowRight") change(1);
    if (e.key === "+") scale(zoom + 0.25);
    if (e.key === "-") scale(zoom - 0.25);
  };
  paper.ontouchstart = (e) =>
    (start = e.touches.length === 1 ? e.touches[0] : null);
  paper.ontouchend = (e) => {
    if (!start || zoom > 1) return;
    let dx = e.changedTouches[0].clientX - start.clientX;
    if (
      Math.abs(dx) > 70 &&
      Math.abs(dx) > Math.abs(e.changedTouches[0].clientY - start.clientY)
    )
      change(dx < 0 ? 1 : -1);
  };
}
dialog.addEventListener("close", () => {
  if (!dialog.open) {
    dialog.onkeydown = null;
    dialog.innerHTML = "";
  }
});
export function gallery() {
  const filters = ["category", "issuer", "date"];
  const value = (c, k) => (k === "date" ? c.date.slice(0, 4) : c[k]);
  $("#collection").innerHTML =
    `<div class="tools"><input aria-label="Search certificates" placeholder="Search certificates" type="search">${filters
      .map(
        (k, i) =>
          `<select aria-label="Filter by ${k}"><option value="">All ${["categories", "issuers", "years"][i]}</option>${Array.from(
            new Set(certificates.map((c) => value(c, k))),
          )
            .map((v) => "<option>" + v + "</option>")
            .join("")}</select>`,
      )
      .join(
        "",
      )}<button id="layout">Timeline view</button></div><div id="results"></div>`;
  const results = $("#results");
  const update = () => {
    filtered = certificates.filter(
      (c) =>
        c.title
          .toLowerCase()
          .includes($("#collection input").value.toLowerCase()) &&
        Array.from(document.querySelectorAll("#collection select")).every(
          (s, i) => !s.value || s.value === value(c, filters[i]),
        ),
    );
    results.innerHTML =
      filtered
        .map((c) =>
          btn(
            "doc:" + c.id,
            `<img loading="lazy" src="${assets[c.id].thumb}" alt=""><span><small>${c.date}${c.featured ? " / Featured" : ""}</small><strong>${c.title}</strong>${c.issuer}<br>${c.skills}</span>`,
          ),
        )
        .join("") || "<p>No matching credentials. Try clearing a filter.</p>";
  };
  $("#collection").oninput = update;
  $("#layout").onclick = () =>
    ($("#layout").textContent = results.classList.toggle("list")
      ? "Gallery view"
      : "Timeline view");
  update();
}
export const timeline = experience
  .map(
    ([date, kind, title, desc]) =>
      `<article><small>${date} / ${kind}</small><div><h3>${title}</h3><p>${desc}</p></div></article>`,
  )
  .join("");
export function selector(role) {
  const r = role || resumes[0];
  const related = (type, items, keys) =>
    keys
      .map((id) =>
        btn(type + ":" + id, items.find((x) => x.id === id).title + " ↗"),
      )
      .join("");
  return `<div class="selector"><div>${resumes.map((d, i) => '<div class="roleRow">' + btn("role:" + d.id, num(i + 1) + "　" + d.title, r === d ? "selected" : "") + '<a href="' + assets[d.id].path + '" download aria-label="Download ' + d.title + ' PDF" title="Download PDF">↓</a></div>').join("")}${btn("overview", "All perspectives ↺")}</div>
 <div class="recommend"><small>Recommended / PDF · ${assets[r.id].kb} KB</small><h3>${r.title}</h3><p>${r.description}</p><strong>${r.skills}</strong><div class="tools">${btn("doc:" + r.id, "View resume", "primary")}${download(r)}</div>
 <small>Related work</small><div class="related">${related("case", projects, r.projects)}</div><small>Related credentials</small><div class="related">${related("doc", certificates, r.certificates)}</div></div>
 ${btn("doc:" + r.id, `<img loading="lazy" src="${assets[r.id].thumb}" alt="Preview ${r.title} resume">`, "preview")}</div>`;
}
const publicDocs = (items) =>
  items.map(({ file, ...d }) => ({
    ...d,
    file: assets[d.id].path,
    preview: assets[d.id].thumb,
  }));
const endpoints = {
  profile,
  journey,
  skills,
  projects,
  ...Object.fromEntries(projects.map((p) => ["projects/" + p.id, p])),
  certificates: publicDocs(certificates),
  experience,
  resumes: publicDocs(resumes),
  contact,
};
function json(v, depth = 0) {
  if (typeof v !== "object" || !v)
    return (
      "<span>" +
      JSON.stringify(v).replaceAll("&", "&amp;").replaceAll("<", "&lt;") +
      "</span>"
    );
  const arr = Array.isArray(v),
    entries = Object.entries(v).filter(([, x]) => x !== undefined);
  return `<details ${depth < 1 ? "open" : ""}><summary>${arr ? "[" : "{"}</summary>${entries.map(([k, x], i) => "<div>" + (arr ? "" : '<b>"' + k + '"</b>: ') + json(x, depth + 1) + (i === entries.length - 1 ? "" : ",") + "</div>").join("")}</details>${arr ? "]" : "}"}`;
}
export function api() {
  open(
    "Explore my API",
    `<small>Client-side simulation · Read only</small><div class="tools"><select aria-label="Endpoint">${Object.keys(
      endpoints,
    )
      .map((k) => '<option value="' + k + '">GET /api/' + k + "</option>")
      .join(
        "",
      )}</select><button id="execute">Execute →</button><button id="copyJson">Copy JSON</button></div><div id="response"></div>`,
  );
  $("#execute").onclick = () => {
    const k = $("dialog select").value,
      v = endpoints[k],
      dest =
        {
          profile: "journey",
          skills: "engine",
          experience: "credentials",
          certificates: "credentials",
        }[k] || k;
    $("#response").innerHTML =
      "<small>200 OK · application/json</small>　" +
      (k.includes("/")
        ? btn("case:" + v.id, "Open project ↗")
        : btn(dest, "Go to " + dest + " →")) +
      '<div class="json">' +
      json(v) +
      "</div>" +
      (k === "resumes"
        ? resumes.map((d) => btn("doc:" + d.id, d.title + " ↗")).join(" ")
        : "");
    $("#copyJson").onclick = () => copy(JSON.stringify(v, null, 2));
  };
  $("#execute").click();
}
