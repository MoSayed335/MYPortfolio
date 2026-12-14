import * as T from "three";
import { group, pi, V, ease, mix, random, canvas } from "./kit.js";
import { models, channels, story, tables, pipeline, cases } from "./guide.js";
import { display } from "./room.js";
import assets from "../assets.json";
const campus = new URL("../../Education/images (1).jpg", import.meta.url).href;
const cohort = new URL(
  "../../MYImages/WhatsApp Image 2026-09-27 at 12.50.12 AM (2).jpeg",
  import.meta.url,
).href;
const ceremony = new URL(
  "../../MYImages/WhatsApp Image 2026-09-27 at 12.50.13 AM (1).jpeg",
  import.meta.url,
).href;
const { sin, cos } = Math;
const steel = "#324252",
  black = "#0f1926";
function memory(k, s, i) {
  const items = models[i],
    positions = [];
  const wall = group(s);
  items.forEach((item, j) => {
    const x = 4.8 * j,
      z = -1.1 * j;
    const frame = group(s, x, 0, z);
    positions.push(frame.position);
    const img =
      i === 0
        ? [campus, null, ceremony, null, cohort][j]
        : i === 7
          ? null
          : assets[item.id].thumb;
    const name = i === 0 ? item[0] : item.title;
    const tone = i === 9 ? item.color : channels[i].color;
    const map = img
      ? k.photo(img)
      : i === 7
        ? displayProject(item, j)
        : display(j === 1 ? 5 : 3);
    if (!img) k.keep(map);
    const w = i === 9 ? 2.34 : i === 0 && j === 2 ? 2 : 4.08,
      h =
        i === 9
          ? 3.18
          : i === 7
            ? 2.29
            : i === 0 && j === 2
              ? 3
              : i === 0 && j === 0
                ? 2.3
                : i === 0 && j === 4
                  ? 3.06
                  : 2.83;
    const back = k.box(
      frame,
      black,
      0,
      0,
      -0.13,
      w + 0.3,
      h + 0.3,
      0.18,
      0.069,
    );
    const face = k.hit(k.screen(frame, 0, 0, 0.002, w, h, map), j);
    if (img) {
      const fit = () => {
        const a = map.image.width / map.image.height;
        face.scale.set(Math.min(w, h * a), Math.min(h, w / a), 1);
      };
      if (map.image) fit();
      else
        map.onUpdate = () => {
          if (map.image) fit();
        };
    }
    k.box(frame, k.flat(tone), 0, h / 2 + 0.095, 0, w + 0.15, 0.025, 0.04);
    k.label(frame, name, 0, -h / 2 - 0.4, 0.04, 4, tone);
    k.glow(frame, tone, 0, 0, -0.32, 7, 0.52);
    k.box(wall, steel, x, -2.53, z, 4.5, 0.18, 1.8, 0.06);
    k.box(wall, k.flat(tone), x, -2.44, z + 0.78, 3.9, 0.025, 0.04);
    for (const dir of [-1, 1]) {
      k.box(wall, steel, x + dir * 2.24, 0, z - 0.34, 0.04, 8, 0.06);
      k.box(wall, k.flat(tone), x + dir * 2.24, 0, z - 0.28, 0.016, 5.8, 0.02);
    }
  });
  k.batch(wall);
  return (f) => {
    const a = positions[f.item];
    return [
      V(
        a.x + 0.4 + f.px * 0.34,
        a.y + 0.26,
        a.z + Math.max(6.5, 6.24 / f.ratio),
      ),
      a.clone(),
    ];
  };
}
function displayProject(item, j) {
  return canvas(768, 432, (c, w, h) => {
    c.fillStyle = "#0c1722";
    c.fillRect(0, 0, w, h);
    c.strokeStyle = "#364757";
    for (let x = 0; x < w; x += 24)
      for (let y = 0; y < h; y += 24) c.strokeRect(x, y, 24, 24);
    c.fillStyle = "#ffc089";
    c.font = "bold 24px monospace";
    c.fillText("PROJECT  /  0" + (j + 1), 48, 64);
    c.fillStyle = "#fdf8eb";
    c.font = "bold 56px Arial";
    c.fillText(item.title, 48, 140, 665);
    c.font = "28px Arial";
    c.fillText(item.subtitle, 48, 190);
    c.font = "bold 21px monospace";
    c.strokeStyle = "#ffc089";
    c.lineWidth = 3;
    c.beginPath();
    c.moveTo(140, 304);
    c.lineTo(627, 304);
    c.stroke();
    item.flow.forEach((name, n) => {
      const x = 45 + n * 238;
      c.fillStyle = "#0d1925";
      c.fillRect(x, 257, 194, 94);
      c.strokeRect(x, 257, 194, 94);
      c.textAlign = "center";
      c.fillStyle = "#ffcf9c";
      c.fillText(name, x + 97, 312, 178);
    });
  });
}
function math(k, s, i) {
  const g = group(s),
    nodes = [],
    edges = group(s),
    bars = [];
  const paths = [];
  for (let j = 0; j < 7; j++) {
    const tier = j === 0 ? 0 : j < 3 ? 1 : 2;
    const p = V(
      ((j + 1 - 2 ** tier - (2 ** tier - 1) / 2) * 5.8) / 2 ** tier,
      1.45 - tier * 1.52,
      0,
    );
    const q = V(
      2.23 * cos((j * 2 * pi) / 7),
      1.82 * sin((j * 2 * pi) / 7),
      sin((j * 4 * pi) / 7),
    );
    paths.push([p, q]);
    const b = group(g, j * 0.79 - 2.37, -1.6, 0);
    const col = k.hit(k.box(b, "#429898", 0, 0, 0, 0.66, 1, 0.6, 0.055), j);
    const cap = k.box(b, k.flat("#96fff0"), 0, 0, 0, 0.64, 0.032, 0.59);
    const num = k.screen(
      b,
      0,
      0,
      0.32,
      0.44,
      0.44,
      canvas(80, 80, (ctx) => {
        ctx.font = "bold 60px monospace";
        ctx.fillStyle = "#dafff9";
        ctx.fillText(j + 1, 23, 62);
      }),
    );
    bars.push({ b, col, cap, num });
  }
  for (let mode = 0; mode < 2; mode++) {
    const tree = group(edges);
    nodes.push(tree);
    paths.forEach(([p, q], j) => {
      const a = mode ? q : p;
      k.ball(tree, "#55bdb4", ...a.toArray(), 0.23);
      k.glow(tree, "#78ffef", ...a.toArray(), 0.97);
      if (mode || j)
        k.line(tree, "#91ded2", [
          a,
          paths[mode ? (j + 1) % 7 : Math.floor((j - 1) / 2)][mode],
        ]);
      if (mode) k.line(tree, "#55898b", [a, paths[(j + 3) % 7][mode]]);
    });
  }
  return (f) => {
    g.visible = f.item === 0;
    nodes.forEach((o, j) => (o.visible = f.item === j + 1));
    edges.rotation.y = 0.17 * sin(f.clock);
    bars.forEach(({ b, col, cap, num }, j) => {
      const h = (j + 1) * 0.49;
      b.position.x = mix(
        b.position.x,
        (f.array.indexOf(j + 1) - 3) * 0.79,
        f.reduced ? 1 : 1 - Math.exp(-f.dt * 16),
      );
      col.scale.y = h;
      col.position.y = h / 2;
      cap.position.y = h;
      num.position.y = h + 0.29;
    });
  };
}
function database(k, s) {
  const panels = [];
  for (const [j, [name, columns]] of Object.entries(tables).entries()) {
    const x = (j - 1) * 2.52,
      g = group(s, x, j === 1 ? -0.56 : 0.52, 0);
    const map = canvas(448, 436, (c, w, h) => {
      c.fillStyle = "#102031";
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#a5ccff";
      c.fillRect(0, 0, w, 89);
      c.fillStyle = "#0c1829";
      c.font = "bold 52px Arial";
      c.fillText(name, 20, 63, 409);
      columns.slice(0, -1).forEach((field, n) => {
        c.fillStyle = "#ebf5ff";
        c.font = "36px monospace";
        c.fillText(field, 23, 170 + n * 98, 390);
        c.fillStyle = "#4f6a87";
        c.fillRect(18, 193 + n * 98, 412, 2);
      });
    });
    k.box(g, steel, 0, 0, -0.12, 2.25, 2.19, 0.22, 0.066);
    k.hit(k.screen(g, 0, 0, 0.005, 2.18, 2.12, map), j);
    panels.push([g, k.glow(g, "#5ea9ff", 0, 0, -0.25, 4.5)]);
    if (j !== 1) {
      const a = Math.sign(x);
      k.line(
        s,
        k.flat("#b5dbff"),
        [
          [x, -0.4, 0],
          [x, -1.83, 0],
          [a * 1.5, -1.83, 0],
          [a * 0.67, -1.61, 0],
        ],
        0.024,
      );
      k.label(s, "1 : N", a * 2, -2.08, 0, 1.63);
    }
  }
  return (f) => {
    panels.forEach(([g, halo], j) => {
      const active = j === f.item;
      g.position.z = mix(
        g.position.z,
        active ? 0.46 : 0,
        f.reduced ? 1 : f.dt * 6,
      );
      halo.material.opacity = active ? 0.94 : 0.2;
    });
    return [
      V((f.item - 1) * 0.9, 0.48, Math.max(6.9, 10.25 / f.ratio)),
      V(0, -0.1, 0),
    ];
  };
}
function engine(k, s, rig) {
  const rng = random(331),
    racks = group(s),
    points = [],
    lights = [],
    tags = [];
  const blue = k.flat("#83d5eb"),
    amber = k.flat("#ffc078");
  for (let j = 0; j < 10; j++) {
    const z = 3 - j * 2.86,
      x = (j % 2 ? 1 : -1) * 1.88;
    const node = V(x, 0.21, z);
    points.push(node);
    for (const side of [-1, 1]) {
      const server = group(racks, side * 3.71, 0, z);
      server.rotation.y = -side * 1.18;
      k.box(server, steel, 0, 0, 0, 2.51, 5.55, 1.06);
      for (let m = 0; m < 12; m++) {
        const y = 2.37 - m * 0.43;
        k.box(server, black, 0, y, 0.55, 2.23, 0.382, 0.13);
        k.box(server, steel, -0.35, y, 0.637, 1.18, 0.132, 0.033);
        for (let n = 0; n < 4; n++)
          k.box(
            server,
            rng() < 0.22 ? amber : blue,
            0.42 + n * 0.16,
            y,
            0.638,
            0.082,
            0.053,
            0.04,
          );
      }
    }
    k.box(racks, blue, 0, 3.13, z, 6.8, 0.052, 0.055);
    k.box(racks, steel, 0, 3.22, z, 7.5, 0.12, 0.24);
    k.box(racks, steel, 0, -2.79, z, 8, 0.13, 2.81);
    k.box(racks, amber, x, -2.718, z, 0.037, 0.02, 2.86);
    k.ball(racks, steel, x, 0.2, z, 0.208);
    const screen = k.label(s, pipeline[j], x, 0.97, z, 2.9, "#ffd1a4");
    k.hit(screen, j);
    tags.push(screen);
    lights.push(k.glow(s, "#ff8933", x, 0.2, z + 0.2, 1.55));
  }
  k.batch(racks);
  const curve = rig.path(points.map((p) => p.toArray()));
  k.mesh(s, k.keep(new T.TubeGeometry(curve, 146, 0.022, 6)), amber);
  const packet = group(s);
  k.ball(packet, k.flat("#fff4ce"), 0, 0, 0, 0.235);
  k.glow(packet, "#ff883a", 0, 0, 0.15, 2.45, 0.97);
  const lamp = new T.PointLight(0xffa453, 12, 5);
  packet.add(lamp);
  return (f) => {
    const t = f.progress;
    const v = curve.getPoint(t / 9);
    packet.position.copy(v);
    tags.forEach(
      (o, j) => (o.visible = j === Math.round(t) || j === Math.round(t) + 1),
    );
    lights.forEach(
      (o, j) => (o.material.opacity = j <= Math.round(t) ? 0.92 : 0.09),
    );
    return [
      V(v.x * 0.36 + f.px * 0.32, 1.5, v.z + Math.max(5.7, 8 / f.ratio)),
      V(v.x * 0.57, 0.13, v.z - 0.5),
    ];
  };
}
function structures(k, s, i) {
  const groups = [],
    lamps = [];
  const count = i === 4 ? 4 : i === 5 ? 7 : 6;
  for (let j = 0; j < count; j++) {
    const g = group(s);
    groups.push(g);
    const color = channels[i].color;
    if (i === 4) {
      k.hit(k.box(g, "#52426c", 0, 0, 0, 4.95, 0.44, 2.52, 0.1), j);
      k.box(g, k.flat(color), 0, -0.13, 1.27, 4.68, 0.025, 0.03);
      k.label(
        g,
        ["Presentation", "Infrastructure", "Application", "Domain"][j],
        0,
        0.06,
        1.29,
        2.81,
        color,
      );
      for (const x of [-2, 2]) k.box(g, steel, x, 0.28, 0, 0.13, 0.14, 1.74);
    } else if (i === 5) {
      g.position.set(
        ((j % 4) - 1.5) * 1.64 + (j > 3 ? 0.82 : 0),
        j < 4 ? 1 : -1,
        0,
      );
      k.hit(k.box(g, steel, 0, 0, 0, 1.51, 1.44, 0.64, 0.091), j);
      k.label(g, cases[j][0], 0, 0.45, 0.331, 1.45);
      const m = k.keep(new T.MeshBasicMaterial({ color: "#8cacc5" }));
      k.ring(g, m, 0, -0.14, 0.332, 0.32, 0.045, false);
      lamps.push(m);
    } else {
      const shield = [
        [0, 1.58],
        [1.49, 0.97],
        [1.24, -0.49],
        [0.72, -1.14],
        [0, -1.63],
        [-0.72, -1.14],
        [-1.24, -0.49],
        [-1.49, 0.97],
        [0, 1.58],
      ];
      const m = k.keep(new T.MeshBasicMaterial({ color }));
      lamps.push(m);
      k.hit(
        k.line(
          g,
          m,
          shield.map(([x, y]) => [x, y, 0]),
          0.044,
        ),
        j,
      );
      g.position.z = (j - 2.5) * 0.6;
    }
  }
  if (i === 6) {
    k.ball(s, k.flat("#f3fdff"), 0, 0, 0, 0.19);
    k.glow(s, "#6edaff", 0, 0, 0, 2);
  }
  return (f) => {
    groups.forEach((g, j) => {
      const active = j === f.item,
        t = f.reduced ? 1 : 1 - Math.exp(-f.dt * 6);
      if (i === 4) {
        g.position.y = mix(
          g.position.y,
          (1.5 - j) * (f.toggle ? 1.24 : 0.52),
          t,
        );
        g.position.x = mix(
          g.position.x,
          f.toggle && j < 2 ? (j ? 1 : -1) * 0.49 : 0,
          t,
        );
      }
      if (i === 5)
        lamps[j].color.set(
          f.results[j] === undefined
            ? "#607184"
            : f.results[j]
              ? "#79ffae"
              : "#ff6852",
        );
      if (i === 6)
        lamps[j].color.set(
          !f.toggle && j !== 2 ? "#21374a" : active ? "#fff2ab" : "#6bd2ff",
        );
      g.scale.setScalar(mix(g.scale.x, active ? 1.09 : 1, t));
    });
    if (i === 6) return [V(4.3 + f.px, 0.43, 6.4), V()];
    if (i === 4) return [V(2.74 + f.px, 3, Math.max(7.9, 8 / f.ratio)), V()];
  };
}
export function world(k, rig, i) {
  const s = k.scene,
    c = channels[i].color;
  if (i !== 3) {
    const stage = group(s);
    for (let j = 0; j < 6; j++)
      k.ring(
        stage,
        j === 1 ? k.flat(c) : steel,
        0,
        -2.78,
        0,
        2.26 + j * 0.46,
        0.014,
      );
    k.box(stage, black, 0, -2.93, 0, 120, 0.17, 80);
    k.batch(stage);
    k.glow(s, c, 0, 1, -4, 14, 0.19);
  }
  const fn =
    i === 0 || i >= 7
      ? memory(k, s, i)
      : i === 1
        ? math(k, s, i)
        : i === 2
          ? database(k, s)
          : i === 3
            ? engine(k, s, rig)
            : structures(k, s, i);
  return (f) => {
    const [pos, target] = fn(f) || [
      V(1.07 + f.px * 0.5, 1.18 - f.py * 0.55, Math.max(7.5, 9 / f.ratio)),
      V(),
    ];
    if (!f.reduced) {
      pos.z += 1.6 * (1 - ease(f.time / 1.45));
      pos.x += 0.28 * sin(f.clock * 0.52);
    }
    rig.frame(pos, target, f.dt, f.reduced);
  };
}
