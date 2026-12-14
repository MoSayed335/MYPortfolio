import * as T from "three";
import { group, add, random, pi, V, ease, clamp, canvas, mix } from "./kit.js";
const { cos, sin, abs, pow } = Math;
// Two folded hemispheres with a temporal notch, posterior cerebellum and tapered stem.
function cortex(u, v, side) {
  const a = cos(u) * sin(v),
    b = cos(v),
    c = sin(u) * sin(v);
  const fold =
    sin(17 * a + 4 * sin(5 * b + 3 * c) + 1.8 * cos(9 * c)) +
    sin(16 * b + 2 * sin(9 * a - 5 * c)) +
    sin(15 * c + 3 * cos(7 * b + 4 * a));
  const sulcus = Math.exp(-fold * fold * 3);
  const fissure =
    Math.exp(-((b + 0.15 - 0.23 * a - 0.06 * sin(7 * a)) ** 2) * 135) *
    ease((a + 0.76) * 6);
  const r = 1 - 0.108 * sulcus - 0.135 * fissure + 0.034 * cos(19 * a + 10 * c);
  const notch = 0.19 * Math.exp(-((a + 0.33) ** 2 * 24 + (b + 0.62) ** 2 * 10));
  const x = 2.12 * a * r + 0.12 * b;
  const y =
    1.32 * b * r +
    0.28 +
    0.19 * a +
    0.16 * cos(a * 3) +
    notch +
    (a > 0.22 && b < 0 ? 0.61 * (a - 0.22) * -b : 0);
  return [
    x,
    y,
    side * (0.035 + 1.07 * pow(Math.max(0, c), 0.73) * r * (1 - 0.1 * a)),
    sulcus,
  ];
}
function mark() {
  const curve = [
    [-2, -0.95],
    [-2, 0.95],
    [-1.26, -0.05],
    [-0.55, 0.95],
    [-0.55, -0.95],
    [1.3, -0.95],
    [1.63, -0.8],
    [1.76, -0.5],
    [1.67, -0.2],
    [1.43, 0],
    [0.61, 0],
    [0.32, 0.12],
    [0.21, 0.42],
    [0.32, 0.79],
    [0.57, 0.95],
    [1.78, 0.95],
  ];
  return curve.slice(1).map((p, i) => [curve[i], p]);
}
export function brain(k, rig, end, low) {
  const s = k.scene,
    body = group(s),
    rand = random(),
    positions = [],
    colors = [],
    dest = [],
    lines = [],
    links = [],
    segments = mark();
  const point = (x, y, z, shade = 0) => {
    positions.push(x, y, z);
    const hot = rand() < 0.105;
    const light = (0.62 + rand() * 0.98) * (1 - shade * 0.96);
    colors.push(
      ...(hot ? [1, 0.51, 0.22] : [0.32, 0.79, 1]).map((v) => v * light),
    );
    const [a, b] = segments[Math.floor(rand() * segments.length)],
      t = rand();
    dest.push(
      mix(a[0], b[0], t) + 0.09 * (rand() - 0.5),
      mix(a[1], b[1], t) + 0.09 * (rand() - 0.5),
      0.12 * (rand() - 0.5),
    );
  };
  for (const side of [-1, 1]) {
    const n = low ? 91 : 155;
    for (let i = 0; i < n; i++)
      for (let j = 0; j < n; j++) {
        const u = ((i + rand()) / n) * pi,
          v = ((j + rand()) / n) * pi;
        point(...cortex(u, v, side));
      }
    for (let j = 0; j < 220; j++) {
      let u = rand() * pi,
        v = 0.2 + rand() * 2.7;
      const start = cortex(u, v, side).slice(0, 3);
      for (let i = 0; i < 7; i++) {
        const a = cortex(u, v, side).slice(0, 3);
        u += 0.029;
        v += 0.015 * sin(6 * u + j);
        const b = cortex(Math.min(pi, u), v, side).slice(0, 3);
        lines.push(...a, ...b);
      }
      if (j % 5 === 0) links.push(start);
    }
  }
  for (let i = 0; i < (low ? 5100 : 10200); i++) {
    const u = rand() * pi * 2,
      v = rand() * pi;
    if (i % 3) {
      const rib = 0.95 + 0.05 * cos(45 * v);
      point(
        1.05 + 0.75 * cos(u) * sin(v) * rib,
        -0.87 + 0.52 * cos(v),
        0.72 * sin(u) * sin(v) * rib,
        0.25,
      );
    } else {
      const t = rand();
      point(
        0.37 + 0.22 * t + cos(u) * (0.3 - 0.15 * t),
        -0.53 - 1.29 * t,
        sin(u) * (0.34 - 0.19 * t),
        0.3,
      );
    }
  }
  const buffer = k.keep(new T.BufferGeometry());
  for (const [name, a] of Object.entries({
    position: positions,
    tint: colors,
    goal: dest,
  }))
    buffer.setAttribute(name, new T.Float32BufferAttribute(a, 3));
  const uniforms = {
    time: { value: 0 },
    morph: { value: 0 },
    size: { value: 1 },
  };
  const mat = k.keep(
    new T.ShaderMaterial({
      uniforms,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
      vertexShader: `attribute vec3 tint,goal; uniform float time,morph,size;varying vec3 light;
 void main(){vec3 p=mix(position,goal,morph);vec4 eye=modelViewMatrix*vec4(p,1.);
 float spark=pow(max(0.,cos(position.x*2.+position.y-time*2.8)),18.);
 light=mix(tint*(.69+spark*.95),vec3(1.,.61,.27),morph);
 light*=mix(clamp(1.+position.z*.59,.25,1.4),.85,morph);
 gl_Position=projectionMatrix*eye;gl_PointSize=clamp(size*(1.63+spark)*7./max(1.,-eye.z),1.,9.);}`,
      fragmentShader: `varying vec3 light;void main(){float a=1.-smoothstep(.05,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(light,a*.82);}`,
    }),
  );
  add(body, new T.Points(buffer, mat));
  const network = group(body);
  for (const a of links) {
    const b = links[Math.floor(rand() * links.length)];
    if (V(...a).distanceTo(V(...b)) < 1.6) lines.push(...a, ...b);
  }
  const g = k.keep(new T.BufferGeometry());
  g.setAttribute("position", new T.Float32BufferAttribute(lines, 3));
  const wire = k.keep(
    new T.LineBasicMaterial({
      color: 0x92e7ff,
      transparent: true,
      opacity: 0.36,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
  add(network, new T.LineSegments(g, wire));
  const sparks = links
    .filter((_, i) => i % 4 === 0)
    .map((p) => {
      k.ball(network, k.flat("#ffe1b3"), ...p, 0.016);
      return k.glow(network, "#ff8031", ...p, 0.42);
    });
  // Contour ribbons follow the grooves on the curved cortex.
  const ridges = [];
  for (const side of [-1, 1])
    for (let row = 0; row < 64; row++) {
      let prev;
      for (let col = 0; col <= 126; col++) {
        const u = (col * pi) / 126,
          v =
            0.1 +
            row * 0.045 +
            0.062 * sin(9 * u + row * 0.34) +
            0.029 * sin(14 * u - row * 0.5);
        const sample = cortex(u, v, side);
        if (prev && sample[3] < 0.38 && prev[3] < 0.42)
          ridges.push(...prev.slice(0, 3), ...sample.slice(0, 3));
        prev = sample;
      }
    }
  const ribGeo = k.keep(new T.BufferGeometry());
  ribGeo.setAttribute("position", new T.Float32BufferAttribute(ridges, 3));
  const ribbon = k.keep(
    new T.LineBasicMaterial({
      color: 0x65cfff,
      transparent: true,
      opacity: 0.35,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
  );
  add(network, new T.LineSegments(ribGeo, ribbon));
  const halo = k.glow(s, "#235689", 0, 0.2, -1, 9, 0.55);
  const path = rig.path([
    [0, 0.2, 7.1],
    [0.1, 0.32, 4.3],
    [0.24, 0.12, 1.1],
    [-0.26, -0.08, -0.8],
    [0.48, 0.33, -3.7],
    [-0.41, -0.13, -7],
    [0, 0.4, -10],
    [0, 0, -14],
  ]);
  const tunnel = group(s),
    traces = [],
    packet = group(s);
  for (let j = 0; j < (low ? 84 : 155); j++) {
    const angle = rand() * pi * 2,
      d = 1 + rand() * 2.8;
    const p = V(cos(angle) * d, sin(angle) * d, -rand() * 15);
    traces.push(p);
    k.ball(
      tunnel,
      k.flat(j % 4 ? "#76b4c4" : "#ffb373"),
      ...p.toArray(),
      0.02 + rand() * 0.047,
    );
    if (j % 3 === 0)
      k.glow(tunnel, j % 2 ? "#32b8ff" : "#ff742b", ...p.toArray(), 0.82);
  }
  const strands = [];
  traces.forEach((p) =>
    traces.forEach((q) => {
      if (p.z > q.z && p.distanceTo(q) < 2.1)
        strands.push(...p.toArray(), ...q.toArray());
    }),
  );
  const nerves = k.keep(new T.BufferGeometry());
  nerves.setAttribute("position", new T.Float32BufferAttribute(strands, 3));
  add(
    tunnel,
    new T.LineSegments(
      nerves,
      k.keep(
        new T.LineBasicMaterial({
          color: 0x56acc5,
          transparent: true,
          opacity: 0.42,
        }),
      ),
    ),
  );
  k.batch(tunnel);
  const conduit = k.mesh(
    tunnel,
    k.keep(new T.TubeGeometry(path, 140, 0.009, 5)),
    k.flat("#ffbb74"),
  );
  k.ball(packet, k.flat("#ffeab1"), 0, 0, 0, 0.045);
  k.glow(packet, "#ff7626", 0, 0, 0, 0.72, 1);
  return ({ time, px, py, aspect, dt, reduced, dpr }) => {
    const morph = end ? ease((time - 1.7) / 2.55) : 0;
    const dive = end || reduced ? 0 : ease((time - 3.7) / 4.65);
    const dist = Math.max(1, 0.85 / aspect);
    uniforms.time.value = reduced ? 1 : time;
    uniforms.morph.value = morph;
    uniforms.size.value = dpr * (low ? 1.95 : 1.5);
    network.visible = morph < 0.96;
    wire.opacity = 0.23 * (1 - morph);
    ribbon.opacity = 0.4 * (1 - morph);
    halo.material.opacity = 0.54 * (1 - morph);
    sparks.forEach(
      (sp, i) =>
        (sp.material.opacity = (0.52 + 0.5 * sin(i + time * 3)) * (1 - morph)),
    );
    body.rotation.y =
      (reduced ? -0.43 : -0.93 + 0.135 * time + px * 0.22) *
      (1 - morph) *
      (1 - ease(dive * 5));
    body.rotation.x = (0.4 + py * 0.14) * (1 - morph);
    body.position.y = end ? 0.62 : 0.025;
    tunnel.visible = packet.visible = dive > 0;
    packet.position.copy(path.getPoint(0.31 + 0.69 * dive));
    if (dive > 0) {
      const cut =
        Math.min(140, Math.ceil((0.065 + 0.935 * dive) * 140) + 3) * 30;
      conduit.geometry.setDrawRange(cut, 4200 - cut);
      const p = path.getPoint(0.065 + 0.935 * dive);
      p.z += (dist - 1) * 6 * (1 - ease(dive * 3));
      const aim = path.getPoint(Math.min(1, 0.265 + 0.735 * dive));
      aim.z = Math.min(aim.z, p.z - 0.5);
      rig.frame(p, aim, dt, true, 46 + 9 * sin(dive * pi));
    } else
      rig.frame(
        V(0, 0.22, (end ? 7.5 : 7.1 - 0.64 * ease(time / 3.7)) * dist),
        V(0, 0, 0),
        dt,
        true,
      );
  };
}
