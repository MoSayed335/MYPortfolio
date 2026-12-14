import * as T from "three";
import { canvas, V, group, pi, mix, ease, random } from "./kit.js";
import { channels, numbers } from "./guide.js";
const { sin, cos } = Math;
export function display(i) {
  const { color, name } = channels[i];
  return canvas(640, 360, (c, w, h) => {
    const g = c.createRadialGradient(352, 146, 5, 330, 160, 335);
    g.addColorStop(0, color + "48");
    g.addColorStop(1, "#0a131e");
    c.fillStyle = "#0a1720";
    c.fillRect(0, 0, w, h);
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.strokeStyle = color;
    c.fillStyle = color;
    for (let x = 18; x < w; x += 22)
      for (let y = 15; y < 265; y += 20) c.fillRect(x, y, 1.55, 1.55);
    c.font = "bold 26px monospace";
    c.fillText("CH." + numbers(i), 26, 42);
    c.font = "bold 37px Arial";
    c.textAlign = "center";
    c.fillStyle = "#fffaf3";
    c.fillText(name.toUpperCase(), 320, 322, 603);
    c.fillStyle = color;
    c.lineWidth = 3;
    c.shadowColor = color;
    c.shadowBlur = 8;
    c.translate(320, 146);
    const line = (...pts) => {
      c.beginPath();
      pts.forEach(([x, y]) => c.lineTo(x, y));
      c.stroke();
    };
    const rect = (x, y, w, h) => c.strokeRect(x, y, w, h);
    const circle = (x, y, r, ry = r) => {
      c.beginPath();
      c.ellipse(x, y, r, ry, 0, 0, 2 * pi);
      c.stroke();
    };
    const loop = (n, fn) => {
      for (let j = 0; j < n; j++) fn(j);
    };
    if (!i) {
      loop(12, (j) => {
        c.rotate(0.13);
        circle(0, 0, 70 + j * 3, 25 + j * 4);
      });
      circle(0, 0, 10);
    }
    if (i === 1) {
      loop(3, (j) =>
        loop(2 ** j, (n) => {
          const x = (n - (2 ** j - 1) / 2) * (210 / 2 ** j) * 2,
            y = j * 74 - 75;
          circle(x, y, 13);
          if (j < 2)
            for (const a of [-1, 1])
              line([x, y + 14], [x + (a * 105) / 2 ** j, y + 60]);
        }),
      );
    }
    if (i === 2) {
      loop(4, (j) => circle(0, -72 + j * 48, 107, 27));
      for (const x of [-107, 107]) line([x, -72], [x, 72]);
    }
    if (i === 3) {
      loop(3, (j) => {
        rect(-117, j * 67 - 98, 234, 51);
        c.fillRect(-90, j * 67 - 77, 10, 10);
        loop(9, (n) => c.fillRect(0 + n * 10, j * 67 - 82, 4, 20));
      });
    }
    if (i === 4)
      loop(4, (j) => {
        const y = -48 + j * 32;
        line([-122, y], [0, y - 52], [122, y], [0, y + 52], [-122, y]);
      });
    if (i === 5) {
      circle(0, 0, 93);
      circle(0, 0, 102);
      c.lineWidth = 9;
      line([-49, -3], [-8, 40], [55, -39]);
    }
    if (i === 6)
      loop(4, (j) => {
        const r = 1 - j * 0.19;
        line(
          ...[
            [0, -105],
            [90, -67],
            [82, 20],
            [56, 67],
            [0, 107],
            [-56, 67],
            [-82, 20],
            [-90, -67],
            [0, -105],
          ].map(([x, y]) => [x * r, y * r]),
        );
      });
    if (i === 7) {
      loop(3, (j) => {
        c.rotate((2 * pi) / 3);
        line([0, 0], [0, 104], [90, 52], [90, -52], [0, 0]);
        line([0, 74], [66, 36], [66, -14]);
      });
    }
    if (i === 8) {
      rect(-123, -85, 246, 158);
      rect(-112, -74, 224, 136);
      loop(3, (j) => line([-70, j * 22 - 39], [70, j * 22 - 39]));
      circle(0, 56, 23);
      line([-14, 77], [-24, 108], [0, 92], [24, 108], [14, 77]);
    }
    if (i === 9) {
      rect(-76, -100, 152, 200);
      circle(-36, -54, 18);
      loop(4, (j) => line([-49, 22 * j - 11], [49, 22 * j - 11]));
      line([0, -54], [48, -54]);
    }
  });
}
export function room(k, rig) {
  const s = k.scene,
    fixtures = group(s),
    monitors = [],
    rng = random(),
    metal = "#263747",
    ink = "#0d161f",
    steel = "#51616b";
  const cyan = k.flat("#91dbe5"),
    warm = k.flat("#ffb77c");
  k.box(fixtures, ink, 0, -3.5, 3, 44, 0.2, 36);
  k.box(fixtures, metal, 0, 0, -2.1, 44, 18, 0.25);
  for (let n = -14; n <= 14; n++) {
    k.box(fixtures, ink, n * 1.02, 0, -1.91, 0.94, 14, 0.17);
    k.box(fixtures, steel, n * 1.02, 0, -1.79, 0.027, 14, 0.03);
    k.box(fixtures, steel, n * 1.32, -3.38, 4, 0.023, 0.03, 22);
  }
  for (let j = 0; j < 14; j++)
    k.box(fixtures, steel, 0, -3.38, j * 1.25, 38, 0.025, 0.03);
  for (let j = 0; j < 5; j++) {
    const r = 7 + j * 1.19;
    k.ring(fixtures, j % 2 ? ink : metal, 0, 4.36, 7, r, 0.42);
    k.ring(fixtures, j === 1 ? warm : cyan, 0, 3.97, 7, r, 0.038);
    k.ring(fixtures, j % 2 ? steel : metal, 0, -3.34, 7, r - 2, 0.08);
  }
  for (let x of [-1, 1]) {
    for (let n = 0; n < 5; n++) {
      k.box(
        fixtures,
        metal,
        x * (8.28 + n * 0.64),
        0,
        1 + n * 0.8,
        0.52,
        9,
        0.6,
      );
      k.box(
        fixtures,
        n === 1 ? warm : cyan,
        x * (8.28 + n * 0.64),
        0,
        1.32 + n * 0.8,
        0.064,
        6,
        0.04,
      );
    }
    k.glow(fixtures, "#4d96bf", x * 7.9, 2.3, 1.4, 6, 0.45);
  }
  for (let n = 0; n < 10; n++) {
    const col = (n % 5) - 2,
      row = n < 5 ? 1 : -1;
    const p = group(s, col * 3.14, row * 1.02, 0.35 * col * col);
    p.rotation.y = -col * 0.2;
    const shell = group(p);
    k.box(shell, ink, 0, 0, -0.23, 3.12, 2, 0.42, 0.09);
    k.box(shell, steel, 0, 0, 0.003, 3.04, 1.88, 0.071, 0.05);
    k.box(shell, ink, 0, 0, 0.043, 3, 1.83, 0.066, 0.043);
    const face = k.hit(k.screen(p, 0, 0.021, 0.08, 2.88, 1.62, display(n)), n);
    const tint = channels[n].color;
    const led = k.box(p, k.flat(tint), 0, -0.855, 0.086, 0.37, 0.024, 0.018);
    const scan = k.box(
      p,
      k.keep(
        new T.MeshBasicMaterial({
          color: tint,
          transparent: true,
          opacity: 0.1,
          depthWrite: false,
        }),
      ),
      0,
      0,
      0.085,
      2.87,
      0.028,
      0.005,
    );
    const aura = k.glow(p, tint, 0, -0.81, 0.24, 1.84, 0.25);
    for (const side of [-1, 1]) {
      k.box(shell, metal, side * 1.28, -0.856, 0.088, 0.14, 0.037, 0.008);
      k.box(shell, steel, side * 0.97, row * 1.41, -0.42, 0.087, 1.5, 0.11);
      for (let m = 0; m < 3; m++)
        k.line(
          shell,
          m === 1 ? steel : ink,
          [
            [side * (0.75 + m * 0.1), row * 0.87, -0.29],
            [side * (1.18 + m * 0.09), row * 1.37, -0.27],
            [side * (0.86 + m * 0.12), row * 1.92, -0.81],
            [side, row * 2.9, -1],
          ],
          0.036,
        );
    }
    const beacon = k.ball(p, k.flat("#fffdde"), 0, 0, 0.096, 0.023);
    k.glow(beacon, tint, 0, 0, 1, 14, 0.6);
    monitors.push({ p, face, led, scan, aura, beacon });
    fixtures.attach(shell);
    if (row < 0) {
      const desk = group(fixtures, col * 2.92, -2.61, 2.95 + 0.3 * col * col);
      desk.rotation.y = -col * 0.19;
      desk.rotation.x = -0.57;
      k.box(desk, metal, 0, 0, 0, 2.88, 0.83, 0.37, 0.06);
      k.box(desk, ink, 0, 0, 0.2, 2.61, 0.68, 0.055);
      for (let m = 0; m < 26; m++)
        for (let j = 0; j < 3; j++)
          k.box(
            desk,
            rng() < 0.14 ? warm : rng() < 0.15 ? cyan : steel,
            (m - 12.5) * 0.094,
            j * 0.151 - 0.16,
            0.263,
            0.068,
            0.091,
            0.064,
          );
      k.box(desk, ink, 0, -1, -0.54, 2.72, 1.5, 0.86);
      k.box(desk, cyan, 0, -0.42, 0.12, 2.6, 0.018, 0.025);
    }
  }
  k.batch(fixtures);
  for (const x of [-6, 0, 6]) {
    addLight(k, s, x, 3, 3, "#79c9ff", 17);
    k.glow(s, "#519ccd", x, 3.41, 1.28, 3, 0.34);
  }
  const light = addLight(k, s, 0, -1, 5, "#ffaa61", 18);
  return (f) => {
    const { time, px, py, dt, reduced, aspect, focus, entry, finale, low } = f;
    const narrow = aspect < 1.14,
      selected = monitors[focus].p;
    const zoom = ease(entry),
      back = ease(finale);
    const normal = V(0, 0, 1).applyQuaternion(selected.quaternion);
    const center = selected.position.clone();
    const along = (d) => center.clone().addScaledVector(normal, d);
    const base = narrow
      ? along(Math.max(4.5, 4.7 / aspect))
      : V(0, 0.22, Math.max(12.7, 23.85 / aspect));
    const target = narrow ? center.clone() : V(0, 0, 0.14);
    if (narrow) {
      base.y = target.y = 0;
    }
    if (!narrow) {
      base.x = px * 0.29;
      base.y -= py * 0.2;
      target.x = px * 0.12;
    }
    if (finale > 0) {
      base.lerp(V(0, 1.7, 21), back);
      target.lerp(V(0, 0, 0), back);
    }
    base.lerp(along(0.17), zoom);
    target.lerp(center, zoom);
    if (!reduced && !narrow) base.z += 1.65 * (1 - ease(time / 1.45));
    rig.frame(base, target, dt, reduced || zoom > 0, 42 - zoom * 6);
    monitors.forEach(({ p, face, led, scan, aura, beacon }, i) => {
      const t = time * (i % 2 ? 2 : 1.5) + i,
        a = (t % 4) / 4;
      const points = [
        [cos(t) * 0.44, sin(t) * 0.22],
        [
          [0, -105, -157, -105, 0, 105, 157, 105][Math.floor(a * 8)] * 0.0045,
          [75, 0, -75, 0, 75, 0, -75, 0][Math.floor(a * 8)] * 0.0045,
        ],
        [0.48 * cos(t), 0.32 + 0.12 * sin(t)],
        [0.43 * cos(t), [72, 5, -62][Math.floor(a * 3)] * 0.0045],
        [0.53 * cos(t), 0.21 * (1 - Math.abs(cos(t))) + 0.21],
        [0.46 * cos(t), 0.46 * sin(t)],
        [0.4 * sin(t), 0.42 * cos(t)],
        [0.4 * sin(t), 0.42 * cos(t)],
        [0, -0.25 + sin(t) * 0.04],
        [0.22 * sin(t), 0.048 - 0.1 * Math.floor(a * 4)],
      ];
      beacon.visible = !reduced && !low;
      beacon.position.set(points[i][0], 0.17 + points[i][1], 0.095);

      const active = i === focus || finale > 0;
      const level = active ? 1.32 : 0.68 - 0.62 * zoom;
      face.material.color.setScalar(level);
      scan.visible = !reduced;
      scan.position.y = 0.8 - ((time * 0.26 + i * 0.187) % 1) * 1.56;
      led.scale.x = active ? 1.92 : 0.35;
      aura.visible = active || !low;
      aura.material.opacity = active ? 0.44 : 0.13;
    });
    light.position.x = selected.position.x;
  };
}
function addLight(k, p, x, y, z, color, intensity) {
  const l = new T.PointLight(color, intensity, 11);
  l.position.set(x, y, z);
  p.add(l);
  return l;
}
