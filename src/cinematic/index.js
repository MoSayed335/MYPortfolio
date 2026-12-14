import "./film.css";
import {
  attendanceGuide,
  channels,
  numbers,
  description,
  models,
  profile,
  story,
  projects,
  resumes,
  certificates,
  scenarios,
  cases,
  validate,
  pipeline,
  tips,
} from "./guide.js";
import { viewer, study, dialog, link, copy } from "../library.js";
import { contact } from "../data.js";
import { audio } from "./audio.js";
import assets from "../assets.json";
const B = (id, title, cls = "") =>
  `<button data-film="${id}" class="${cls}">${title}</button>`;
const options = (list, index) =>
  list
    .map(
      (x, i) =>
        `<option value="${i}" ${index === i ? "selected" : ""}>${x}</option>`,
    )
    .join("");
const channelOptions = (i) =>
  options(
    channels.map((c, n) => numbers(n) + " · " + c.name),
    i,
  );
const curve = (x) => x * x * (3 - 2 * x);
export function start(host, exit, reduced) {
  const $ = (q) => host.querySelector(q),
    music = audio(),
    abort = new AbortController(),
    signal = abort.signal;
  const on = (el, key, fn, opts) =>
    el.addEventListener(key, fn, { ...opts, signal });
  const pref = (key, fallback) =>
    localStorage.getItem("mind-" + key) ?? fallback;
  const save = (key, v) => localStorage.setItem("mind-" + key, v);
  let scene = "intro",
    chapter = 0,
    choice = 0,
    clock = 0,
    time = 0,
    paused = false,
    tour = false,
    finished = false,
    travel = 0;
  let quality = pref("quality", "Auto"),
    visible = pref("byte", "1") === "1",
    sub = pref("sub", "1") === "1",
    automatic = pref("auto", "1") === "1";
  let state = "Entering",
    lastAct = 0,
    lastLine = "",
    hideTime = -9,
    remote = false,
    chat = false,
    subtitle = "",
    fallback = false,
    gpu,
    raf,
    last = 0,
    stopped = false;
  let mx = 0,
    my = 0,
    swipe,
    actionTime = 0,
    sim = "",
    progress = 0,
    steps = [],
    array = [],
    toggle = true,
    results = [],
    status = "",
    statusIndex = -1;
  const onAttendance = () =>
    chapter === 7 && projects[choice]?.id === attendanceGuide.project;
  const focus = () =>
    onAttendance()
      ? { ...channels[chapter], ...attendanceGuide }
      : channels[chapter];
  const goto = (i) => (i + 10) % 10;
  const introSkip = () => pref("skip", "0") === "1";
  host.innerHTML = `<canvas aria-hidden="true"></canvas><div id="flat"></div><div class="lens"></div><div id="filmScene"></div>
 <div class="filmTop"><div class="titleFilm"><span>◉</span> INSIDE MY MIND</div><div>${B("audio", "Sound off")}${B("remote", "Remote")}${B("exit", "Exit ×")}</div></div>
 <div id="director"></div><div id="guide"><button id="robot" data-film="chat" aria-label="Talk to BYTE"></button><div id="caption" aria-live="polite"></div></div>
 <div id="dock"></div><div id="signal"></div><span class="sr" role="status" id="announce"></span>`;
  const canvas = $("canvas"),
    flat = $("#flat"),
    content = $("#filmScene"),
    robot = $("#robot"),
    dock = $("#dock");
  function act(a) {
    state = a;
    lastAct = clock;
  }
  function speak(line, gesture = "Explaining", explicit = false) {
    act(gesture);
    lastLine = line;
    if ((automatic || explicit) && visible) {
      subtitle = line;
      music.speak(line);
      $("#caption").textContent = line;
      if ($("#reply")) $("#reply").textContent = line;
    } else {
      subtitle = "";
      $("#caption").textContent = "";
    }
  }
  function showCompanion() {
    const show =
      visible && scene !== "intro" && !(scene === "ending" && time > 2.6);
    $("#guide").hidden =
      !show && !(clock - hideTime < 0.35 && scene !== "intro");
    $("#caption").hidden = !visible || !sub || !subtitle || chat || remote;
  }
  function stage() {
    host.dataset.scene = scene;
    host.style.setProperty("--hue", focus().color);
    $("#announce").textContent = scene === "world" ? focus().name : scene;
    content.innerHTML = "";
    if (scene === "intro") {
      content.innerHTML = `<div class="introMark"><small>A journey through the mind of a Computer Science student.</small></div><div class="quote"><h1>Every engineer starts with curiosity.</h1><div>${B("skip", "Skip intro →", "hot")}${B("tour", tour ? "Restart tour" : "Guided tour")}<label><input type="checkbox" id="skipPref" ${introSkip() ? "checked" : ""}> Skip next time</label></div></div>`;
    } else if (scene === "room") {
      content.innerHTML = `<div class="roomTitle"><small>${finished ? "All ten channels connected" : "Inside my mind  /  10 channels"}</small><h1>${finished ? "One engineering mindset." : "Control room"}</h1></div>
 <div class="channelBar">${B("prev", "←")}<div><select aria-label="Choose channel" class="filmSelect">${channelOptions(chapter)}</select>${B("open", "Enter channel ↗", "hot")}</div>${B("next", "→")}</div>`;
    } else if (scene === "world") {
      const items = models[chapter];
      content.innerHTML = `<div class="worldCopy"><small>CH.${numbers(chapter)}  /  ${chapter === 3 ? "Primary specialization" : "Inside my mind"}</small><h1>${focus().name}</h1>
 <select id="object" aria-label="Select chapter item">${options(
   items.map((_, j) => description(chapter, j)[0]),
   choice,
 )}</select>
 <p id="detail"></p><div class="filmTools" id="tools"></div>
 <div id="simulation" role="status"></div></div>
 <div class="channelBar">${B("prev", "←")}${B("hub", "Control room")}${B("next", "→")}</div>`;
      itemUI();
    } else {
      content.innerHTML =
        '<div class="ending"><small>Different disciplines.</small><h1>One engineering mindset.</h1><p>' +
        profile.name +
        " · Still learning. Still building.</p><div>" +
        B("again", "Explore again") +
        B("jump:7", "View projects") +
        B("jump:9", "Choose a resume") +
        '<a href="mailto:' +
        contact.email +
        '">Contact me</a>' +
        B("exit", "Return to Classic") +
        "</div></div>";
    }
    drawFlat();
    director();
    showCompanion();
  }
  function director() {
    $("#director").innerHTML = tour
      ? `<div class="playback">${B("previous", "|‹")}${B("pause", paused ? "Resume" : "Pause")}${B("advance", "Skip ›")}${B("tour", "Replay")}${B("stop", "End tour")}</div>`
      : scene !== "intro"
        ? B("tour", "▶ Guided tour")
        : "";
    for (const [key, title] of Object.entries({
      prev: "Previous channel",
      next: "Next channel",
      previous: "Previous chapter",
    }))
      $('[data-film="' + key + '"]')?.setAttribute("aria-label", title);
  }
  function itemUI() {
    const [name, text] = description(chapter, choice),
      d = models[chapter][choice];
    $("#object").selectedIndex = choice;
    $("#detail").textContent = text;
    $("#tools").innerHTML = [
      B("item:" + ((choice + 1) % story.length), "Next memory →") +
        B("jump:8", "View credentials"),
      B("sort", "Run bubble sort", "hot") +
        B("item:1", "Tree") +
        B("item:2", "Graph"),
      B("item:" + ((choice + 1) % 3), "Follow relationship →") +
        B("case:booking", "Case study"),
      B("send", "Send request →", "hot") +
        B("case:booking", "Booking platform"),
      B("toggle", toggle ? "Stack layers" : "Separate layers") +
        B("case:shop", "E-Commerce API"),
      B("run", "Run tests", "hot") + B("bug", "Simulate a defect"),
      B("toggle", toggle ? "Identity only" : "Enable all controls"),
      chapter === 7
        ? B("case:" + d.id, "Open case study", "hot") + link(d.url, "GitHub")
        : "",
      chapter === 8
        ? B("doc:" + d.id, "View original", "hot") +
          B("timeline", "Experience") +
          (d.verificationUrl ? link(d.verificationUrl, "Verify") : "")
        : "",
      chapter === 9
        ? B("doc:" + d.id, "Preview resume", "hot") +
          '<a href="' +
          assets[d.id].path +
          '" download>Download PDF ↓</a><a href="mailto:' +
          contact.email +
          '">Email</a>' +
          link(contact.linkedin, "LinkedIn") +
          B("copy", "Copy email")
        : "",
    ][chapter];
    if (chapter === 6)
      status = toggle
        ? "403 · Ownership check denied access."
        : "200 · Identity alone exposed another user’s record.";
    if (chapter === 0) status = story[choice][0] + " · " + story[choice][1];
    if (chapter === 7) status = d.role;
    if (chapter === 9) status = d.skills;
    $("#simulation").textContent = status;
  }
  function drawFlat() {
    if (!fallback) return;
    flat.innerHTML =
      scene === "room"
        ? '<div class="flatGrid">' +
          channels
            .map((c, i) =>
              B(
                "jump:" + i,
                numbers(i) + " " + c.name,
                chapter === i ? "hot" : "",
              ),
            )
            .join("") +
          "</div>"
        : scene === "intro" || scene === "ending"
          ? '<div class="mind2">' + (scene === "intro" ? "◉" : "MS") + "</div>"
          : '<div class="flatStory"></div>';
    if (scene === "world") flatStory();
  }
  function flatStory() {
    if (!fallback || scene !== "world") return;
    const el = $(".flatStory");
    const item = models[chapter][choice];
    el.innerHTML =
      chapter >= 8
        ? '<img src="' + assets[item.id].thumb + '" alt="">'
        : chapter === 3
          ? "<b>" + pipeline[Math.round(progress)] + "</b>"
          : chapter === 1 && !choice
            ? array
                .map((a) => '<i style="height:' + a * 11 + '%">' + a + "</i>")
                .join("")
            : models[chapter]
                .map((_, j) =>
                  B(
                    "item:" + j,
                    description(chapter, j)[0],
                    choice === j ? "hot" : "",
                  ),
                )
                .join("");
  }
  function go(next) {
    const from = scene;
    scene = next;
    time = 0;
    travel = 0;
    finished = false;
    sim = "";
    status = "";
    statusIndex = -1;
    choice = 0;
    toggle = true;
    progress = 0;
    array = [6, 2, 7, 4, 1, 5, 3];
    results = [];
    chat = remote = false;
    dock.innerHTML = "";
    if (next === "room" && (!tour || from === "intro")) {
      speak(
        tour
          ? "Follow me through the ten channels."
          : "Hey, I’m BYTE. Choose a screen or start the guided tour.",
        "Entering",
      );
      music.tone("activate");
    }
    if (next === "world") {
      speak(
        tour ? focus().narration : focus().welcome + " " + focus().hint,
        "Explaining",
      );
      music.tone("channel");
    }
    if (next === "ending") {
      speak(
        "That’s the journey so far. Maybe you’ll be part of the next chapter.",
        "Celebrating",
      );
      music.tone("success");
    }
    stage();
  }
  function select(i) {
    chapter = goto(i);
    host.style.setProperty("--hue", focus().color);
    if ($(".filmSelect")) $(".filmSelect").selectedIndex = chapter;
    speak(focus().welcome, "Curious");
    drawFlat();
    music.tone("channel");
  }
  function enter(i) {
    if (scene !== "room") go("room");
    if (tour) {
      chapter = goto(i);
      host.style.setProperty("--hue", focus().color);
      $(".filmSelect").selectedIndex = chapter;
    } else select(i);
    travel = 0.001;
    act("Navigating");
    music.tone("move");
    if (reduced() || fallback) go("world");
  }
  function startTour() {
    tour = true;
    paused = false;
    chapter = 0;
    music.pause(false);
    go("intro");
    music.tone("entry");
  }
  function change(delta, open = false) {
    if (scene === "intro") {
      if (paused) pause(false);
      go("room");
      if (open) enter(delta > 0 ? 0 : 9);
      return;
    }
    if (paused) pause(false);
    const n = goto(chapter + delta);
    if (tour && delta > 0 && chapter === 9 && scene === "world") {
      finish();
      return;
    }
    if (scene === "room" && !open && !tour) {
      select(n);
      return;
    }
    enter(n);
  }
  function finish() {
    go("room");
    finished = true;
    stage();
    speak("All ten channels, connected.", "Celebrating");
  }
  function choose(j, announce = true) {
    choice = j;
    status = "";
    sim = "";
    statusIndex = -1;
    progress = 0;
    itemUI();
    flatStory();
    if (onAttendance()) speak(attendanceGuide.summary, "Pointing");
    else if (announce) speak(description(chapter, j)[1], "Pointing");
  }
  function startDemo(which) {
    if (which === "sort") {
      choose(0, false);
      array = [6, 2, 7, 4, 1, 5, 3];
      steps = [];
      const temp = array.slice();
      for (let i = 6; i > 0; i--)
        for (let j = 0; j < i; j++)
          if (temp[j] > temp[j + 1]) {
            [temp[j], temp[j + 1]] = [temp[j + 1], temp[j]];
            steps.push(temp.slice());
          }
    }
    sim = which;
    actionTime = clock;
    results = [];
    statusIndex = -1;
    act(which === "send" ? "Following" : "Scanning");
    music.tone("activate");
  }
  function demo() {
    if (!sim) return;
    const elapsed = clock - actionTime;
    let idx,
      done = false;
    if (sim === "sort") {
      idx = Math.min(steps.length - 1, Math.floor(elapsed / 0.31));
      array = steps[idx];
      done = idx === steps.length - 1;
      status = done
        ? "Sorted · " + array.join("  ")
        : "Swap " + (idx + 1) + " · " + array.join("  ");
    } else if (sim === "send") {
      const [, code, msg, end] = scenarios[choice],
        p = Math.min(elapsed / 0.66, end + 1),
        base = Math.floor(p);
      idx = base > end ? 9 : base;
      progress = reduced()
        ? idx
        : Math.min(end, base) + curve(p - base) * (base >= end ? 9 - end : 1);
      done = idx === 9;
      if (done) progress = 9;
      status = pipeline[idx] + " · " + (done ? code + " " + msg : tips[idx]);
    } else {
      idx = Math.min(cases.length - 1, Math.floor(elapsed / 0.62));
      const [label, id, expected] = cases[idx],
        actual = sim === "bug" && idx === 4 ? 201 : validate(id, idx !== 6)[0];
      results[idx] = actual === expected;
      status =
        label +
        " · Expected " +
        expected +
        " / actual " +
        actual +
        " · " +
        (results[idx] ? "Pass" : "Fail");
      done = idx === 6;
      if (done)
        status = results.includes(false)
          ? "6/7 passed · Duplicate expected 409, received 201."
          : "7/7 passed · Invalid claims were rejected.";
    }
    if (statusIndex !== idx) {
      statusIndex = idx;
      $("#simulation").textContent = status;
      flatStory();
      if (automatic && visible && !tour) {
        subtitle = status;
        $("#caption").textContent = status;
      }
    }
    if (done) {
      sim = "";
      act(results.includes(false) ? "Thinking" : "Celebrating");
      music.tone("success");
    }
  }
  function menu() {
    if (!chat && !remote) {
      dock.innerHTML = "";
      showCompanion();
      return;
    }
    const toggles =
      B("sub", sub ? "Subtitles on" : "Subtitles off") +
      B("auto", automatic ? "Auto dialogue on" : "Auto dialogue off") +
      ("speechSynthesis" in window
        ? B("voice", music.voice ? "Voice on" : "Voice off")
        : "") +
      B("byte", visible ? "Hide BYTE" : "Restore BYTE");
    dock.innerHTML = `<div class="panel" role="region" aria-label="${chat ? "BYTE guide" : "Remote"}"><div class="panelHead"><b>${chat ? "BYTE / Local guide" : "Remote"}</b>${B("min", "Minimize ×")}</div>
 ${chat ? `<p id="reply" aria-live="polite"></p>${B("summary", "Summarize this chapter") + B("diagram", "Explain this diagram") + B("related", "Related projects") + B("tech", "Technologies") + B("recommend", "Recommend a resume") + B("jump:8", "Certificates") + B("jump:9", "Contact Mohamed") + B("repeat", "Replay explanation")}` : `<select class="direct" aria-label="Go directly to channel"><option value="">Select channel</option>${channelOptions(-1)}</select><label>Graphics <select id="filmQuality">${["Auto", "Low", "Medium", "High", "2D"].map((q) => "<option " + (quality === q ? "selected" : "") + ">" + q + "</option>").join("")}</select></label>${fallback ? "<p>Lightweight 2D mode</p>" : ""}${B("intro", "Replay intro") + B("saveSkip", introSkip() ? "Auto-skip on" : "Auto-skip off") + B("tour", "Guided tour") + B("audio", music.enabled ? "Sound on" : "Sound off") + B("recruiter", "Recruiter mode") + B("exit", "Classic mode")}`}
 ${B("previous", "Previous") + B("advance", "Next channel") + B("hub", "Back to control room") + toggles}</div>`;
    if ($("#reply")) $("#reply").textContent = lastLine || focus().summary;
    showCompanion();
  }
  function pause(value) {
    paused = value;
    music.pause(paused);
    director();
  }
  function command(key, arg) {
    const i = Number(arg);
    if (
      ![
        "audio",
        "voice",
        "sub",
        "auto",
        "saveSkip",
        "byte",
        "summary",
        "diagram",
        "tech",
        "recommend",
        "repeat",
        "chat",
        "remote",
        "min",
      ].includes(key)
    ) {
      chat = remote = false;
      menu();
    }
    switch (key) {
      case "exit":
        return exit();
      case "recruiter":
        return exit("recruiter");
      case "skip":
        go("room");
        break;
      case "tour":
        startTour();
        break;
      case "intro":
        tour = false;
        pause(false);
        go("intro");
        break;
      case "prev":
        change(-1);
        break;
      case "next":
        change(1);
        break;
      case "previous":
        change(-1, true);
        break;
      case "advance":
        change(1, true);
        break;
      case "open":
        enter(chapter);
        break;
      case "pause":
        pause(!paused);
        break;
      case "stop":
      case "again":
      case "hub":
        tour = false;
        pause(false);
        go("room");
        break;
      case "jump":
        tour = false;
        pause(false);
        enter(i);
        break;
      case "item":
        choose(i);
        break;
      case "sort":
      case "send":
      case "run":
      case "bug":
        startDemo(key);
        break;
      case "toggle":
        toggle = !toggle;
        itemUI();
        speak(
          chapter === 6
            ? status
            : toggle
              ? "Dependencies point toward application rules."
              : "The same controller now owns HTTP, rules and data access.",
          "Pointing",
        );
        break;
      case "timeline":
        $("#simulation").textContent = story
          .map((x) => x[0] + " · " + x[2])
          .join("\n");
        break;
      case "copy":
        copy(contact.email);
        $("#simulation").textContent = contact.email;
        break;
      case "audio":
        music.toggle();
        sync();
        break;
      case "voice":
        music.toggleVoice();
        if (music.voice) music.speak(lastLine);
        sync();
        break;
      case "byte":
        visible = !visible;
        save("byte", +visible);
        hideTime = clock;
        act(visible ? "Entering" : "Leaving");
        chat = false;
        remote = true;
        menu();
        break;
      case "auto":
        automatic = !automatic;
        save("auto", +automatic);
        if (!automatic) subtitle = "";
        menu();
        break;
      case "sub":
        sub = !sub;
        save("sub", +sub);
        menu();
        break;
      case "saveSkip":
        save("skip", +!introSkip());
        menu();
        break;
      case "chat":
        chat = !chat;
        remote = false;
        act("Curious");
        music.tone("byte");
        menu();
        break;
      case "remote":
        remote = !remote;
        chat = false;
        menu();
        break;
      case "min":
        chat = remote = false;
        menu();
        break;
      case "repeat":
        speak(lastLine, "Explaining", true);
        break;
      case "summary":
        speak(focus().summary + " " + focus().next, "Explaining", true);
        break;
      case "tech":
        speak(focus().tech, "Thinking", true);
        break;
      case "diagram":
        speak(
          description(chapter, choice)[1] + " " + focus().hint,
          "Pointing",
          true,
        );
        break;
      case "recommend": {
        const d = resumes.find((r) => r.id === focus().role);
        speak(d.title + " — " + d.description, "Thinking", true);
        $("#reply").insertAdjacentHTML(
          "beforeend",
          B("doc:" + d.id, "Open resume"),
        );
        break;
      }
      case "related":
      case "case":
        study(projects.find((p) => p.id === (arg || focus().project)));
        break;
      case "doc":
        viewer([...certificates, ...resumes].find((d) => d.id === arg));
        break;
    }
    showCompanion();
  }
  function sync() {
    menu();
    $(".filmTop [data-film=audio]").textContent = music.enabled
      ? "Sound on"
      : "Sound off";
  }
  function flatMode() {
    fallback = true;
    host.classList.add("flatMode");
    canvas.hidden = true;
    gpu?.dispose(false);
    gpu = null;
    drawFlat();
  }
  let generation = 0;
  async function graphics() {
    const run = ++generation;
    if (quality === "2D") {
      flatMode();
      return;
    }
    if (gpu) return;
    try {
      const context = canvas.getContext("webgl2", {
        alpha: true,
        antialias: false,
        powerPreference: "low-power",
      });
      if (!context) return flatMode();
      const { create } = await import("./renderer.js");
      if (stopped || run !== generation) return;
      gpu = create(canvas, context);
      fallback = false;
      canvas.hidden = false;
      flat.innerHTML = "";
      host.classList.remove("flatMode");
    } catch (err) {
      console.warn("Using 2D mode", err);
      flatMode();
    }
  }
  on(host, "click", (e) => {
    const b = e.target.closest("[data-film]");
    if (b) command(...b.dataset.film.split(":"));
  });
  on(host, "change", (e) => {
    const el = e.target;
    if (el.id === "skipPref") save("skip", +el.checked);
    if (el.matches(".filmSelect")) select(el.selectedIndex);
    if (el.matches(".direct") && el.value !== "") command("jump", el.value);
    if (el.id === "object") choose(el.selectedIndex);
    if (el.id === "filmQuality") {
      quality = el.value;
      save("quality", quality);
      graphics().then(menu);
    }
  });
  on(window, "keydown", (e) => {
    if (dialog.open || (e.target.matches("select,input") && e.key !== "Escape"))
      return;
    if (e.key === "Escape") {
      e.preventDefault();
      return command(
        remote || chat ? "min" : scene === "room" ? "exit" : "hub",
      );
    }
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      e.preventDefault();
      host.focus({ preventScroll: true });
      command(e.key === "ArrowLeft" ? "prev" : "next");
    }
    if (e.key === "Enter" && !e.target.matches("button,a") && scene === "room")
      command("open");
    if (e.code === "Space" && tour && !e.target.matches("button,a")) {
      e.preventDefault();
      pause(!paused);
    }
  });
  on(canvas, "pointerdown", (e) => (swipe = [e.clientX, e.clientY]));
  on(canvas, "pointerup", (e) => {
    if (!swipe) return;
    const dx = e.clientX - swipe[0],
      dy = e.clientY - swipe[1];
    swipe = null;
    if (Math.abs(dx) > 55 && Math.abs(dx) > Math.abs(dy))
      return command(dx < 0 ? "next" : "prev");
    const hit = gpu?.pick(e.clientX, e.clientY);
    if (hit === undefined || travel) return;
    if (scene === "room") enter(hit);
    else if (scene === "world") {
      if (chapter === 3) {
        progress = hit;
        sim = "";
        $("#simulation").textContent = pipeline[hit];
        speak(tips[hit], "Pointing");
      } else if (chapter === 1) startDemo("sort");
      else if (hit === choice && chapter >= 7)
        command(chapter === 7 ? "case" : "doc", models[chapter][hit].id);
      else choose(hit);
    }
  });
  on(canvas, "pointermove", (e) => {
    if (e.pointerType !== "mouse" || travel || tour || paused) return;
    mx = (e.clientX / innerWidth) * 2 - 1;
    my = (e.clientY / innerHeight) * 2 - 1;
    const hit = gpu?.pick(e.clientX, e.clientY);
    canvas.style.cursor = hit === undefined ? "" : "pointer";
    if (
      hit !== undefined &&
      scene === "room" &&
      hit !== chapter &&
      innerWidth / innerHeight >= 1.14
    )
      select(hit);
  });
  on(
    document,
    "click",
    (e) => {
      if (dialog.open && e.target.closest("[data-do=resumes]")) {
        e.preventDefault();
        e.stopPropagation();
        dialog.close();
        command("jump", 9);
      }
    },
    { capture: true, signal },
  );
  on(document, "visibilitychange", () => {
    last = 0;
    music.pause(document.hidden || paused);
  });
  on(canvas, "webglcontextlost", (e) => {
    e.preventDefault();
    if (!stopped) flatMode();
  });
  go(introSkip() || reduced() ? "room" : "intro");
  host.tabIndex = -1;
  host.focus();
  function tick(ms) {
    if (stopped) return;
    raf = requestAnimationFrame(tick);
    if (document.hidden || dialog.open) {
      last = 0;
      return;
    }
    const delta = last ? (ms - last) / 1000 : 0.016;
    if (
      last &&
      delta < (reduced() ? 1 / 18 : quality === "Low" ? 1 / 32 : 1 / 65)
    )
      return;
    last = ms;
    const dt = paused ? 0 : Math.min(tour ? 1 : 0.4, delta);
    time += dt;
    clock += dt;
    if (scene === "intro") {
      if (time > 2.75 && $(".quote h1").textContent.startsWith("Every")) {
        $(".quote h1").textContent = "Let’s explore where mine took me.";
        music.tone("pulse");
      }
      if (time > (reduced() ? 4 : 8.35)) go("room");
    } else if (scene === "room") {
      if (travel) {
        travel += dt / (tour ? 0.92 : 1.26);
        if (travel >= 1) go("world");
      } else if (finished && time > 3.1) go("ending");
      else if (tour && !finished && time > 2.4) enter(chapter);
    } else if (scene === "world") {
      if (tour && !paused) {
        if (time > 1.05 && statusIndex < 0 && !sim) {
          statusIndex = 0;
          if (chapter === 1) startDemo("sort");
          if (chapter === 3) startDemo("send");
          if (chapter === 5) startDemo("run");
          if (chapter === 4) {
            toggle = false;
            itemUI();
          }
        }
        if (chapter === 4 && time > 2.2 && !toggle) {
          toggle = true;
          itemUI();
        }
        if (chapter === 7) {
          const idx =
            time < 4
              ? Math.floor(time / 1.4)
              : projects.findIndex((p) => p.id === attendanceGuide.project);
          if (idx !== choice) choose(idx, false);
        } else if ([0, 2, 6, 8, 9].includes(chapter)) {
          const idx = Math.min(
            models[chapter].length - 1,
            Math.floor(time / (chapter === 0 ? 0.98 : 1.69)),
          );
          if (idx !== choice) choose(idx, false);
        }
        if (time > (chapter === 3 ? 7.75 : chapter === 7 ? 10 : 4.86))
          change(1, true);
      }
      if (scene === "world") demo();
    } else if (tour && time > 5.7) {
      tour = false;
      director();
    }
    const curtain = travel
      ? Math.max(0, (travel - 0.77) * 4.5)
      : scene === "world" || scene === "ending"
        ? Math.max(0, 1 - time * 2)
        : scene === "intro"
          ? Math.max(0, (time - 7.88) * 2.2)
          : finished
            ? Math.max(0, (time - 2.77) * 2)
            : 0;
    $("#signal").style.opacity = reduced() ? 0 : curtain;
    host.classList.toggle("crossing", !!travel);
    if (scene === "ending")
      $(".ending").style.opacity = reduced()
        ? 1
        : Math.min(1, Math.max(0, (time - 2.2) * 0.9));
    if (state === "Entering" && clock - lastAct > 0.66) act("Greeting");
    if (clock - lastAct > 3 && !sim && !travel)
      state =
        clock - lastAct > 33
          ? "Sleeping"
          : clock - lastAct > 11
            ? "Idle"
            : "Floating";
    showCompanion();
    const w = innerWidth,
      h = innerHeight,
      mobile = w < 760 || w / h < 1;
    const box = robot.getBoundingClientRect();
    const byte =
      !$("#guide").hidden && scene !== "intro"
        ? {
            x: robot.offsetLeft + box.width / 2,
            y: robot.offsetTop + box.height / 2,
            scale: box.width * 0.337,
          }
        : null;
    if (byte && travel) {
      byte.x += (w * 0.55 - byte.x) * travel;
      byte.y += (h * 0.5 - byte.y) * travel;
      byte.scale *= 1 - travel * 0.6;
    }
    if (byte && finished) {
      byte.x += (w / 2 - byte.x) * Math.min(1, time * 0.67);
      byte.y += (h * 0.52 - byte.y) * Math.min(1, time * 0.67);
    }
    if (byte && sim === "send" && !mobile) {
      byte.y -= h * 0.2;
      byte.x += w * 0.26;
    }
    robot.style.transform = byte
      ? "translate(" +
        (byte.x - box.width / 2 - robot.offsetLeft) +
        "px," +
        (byte.y - box.height / 2 - robot.offsetTop) +
        "px)"
      : "";

    if (gpu) {
      const f = {
        width: w,
        height: h,
        dt,
        time,
        clock,
        scene,
        channel: chapter,
        focus: chapter,
        item: choice,
        quality,
        px: reduced() ? 0 : mx,
        py: reduced() ? 0 : my,
        reduced: reduced(),
        byte,
        action: state,
        entry: travel,
        finale: finished ? time / 3 : 0,
        progress,
        toggle,
        array,
        results,
      };
      try {
        if (!gpu.render(f)) flatMode();
      } catch (error) {
        console.warn("Renderer unavailable", error);
        flatMode();
      }
    }
  }
  graphics().then(() => {
    if (!stopped) raf = requestAnimationFrame(tick);
  });
  return () => {
    stopped = true;
    abort.abort();
    cancelAnimationFrame(raf);
    gpu?.dispose();
    music.dispose();
  };
}
