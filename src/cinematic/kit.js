import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
export const V = (...a) => new T.Vector3(...a);
export const pi = Math.PI,
  clamp = (x) => Math.max(0, Math.min(1, x)),
  ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
export const mix = (a, b, t) => a + (b - a) * t;
export function random(seed = 73) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
export function add(parent, object, x = 0, y = 0, z = 0) {
  parent.add(object);
  object.position.set(x, y, z);
  return object;
}
export function group(p, ...pos) {
  return add(p, new T.Group(), ...pos);
}
export function canvas(w, h, paint) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  paint(c.getContext("2d"), w, h);
  const map = new T.CanvasTexture(c);
  map.colorSpace = T.SRGBColorSpace;
  return map;
}
export function lighting(scene) {
  scene.add(new T.HemisphereLight(0xe3f5ff, 0x767290, 1.36));
  add(scene, new T.DirectionalLight(0xffe4c4, 2.1), 4, 7, 5);
  add(scene, new T.DirectionalLight(0x82dcff, 2.6), -6, 3, -4);
}
export class Kit {
  constructor() {
    this.cache = new Map();
    this.resources = new Set();
    this.dead = false;
    this.scene = new T.Scene();
    lighting(this.scene);
    this.scene.fog = new T.FogExp2(0x07121c, 0.028);
    this.hits = [];
    this.loader = new T.TextureLoader();
  }
  keep(res) {
    this.resources.add(res);
    return res;
  }
  cached(key, make) {
    if (!this.cache.has(key)) this.cache.set(key, this.keep(make()));
    return this.cache.get(key);
  }
  mat(color, lit = true) {
    if (color.isMaterial) return color;
    return this.cached("mat" + color + lit, () =>
      lit
        ? new T.MeshStandardMaterial({
            color,
            roughness: 0.39,
            metalness: 0.48,
          })
        : new T.MeshBasicMaterial({ color }),
    );
  }
  flat(c) {
    return this.mat(c, false);
  }
  mesh(p, geo, c, x, y, z) {
    return add(p, new T.Mesh(geo, this.mat(c)), x, y, z);
  }
  box(p, c, x, y, z, w, h, d, r = 0) {
    const geo = r
      ? this.cached(
          [w, h, d, r].join(":"),
          () => new RoundedBoxGeometry(w, h, d, 2, r),
        )
      : this.cached("cube", () => new T.BoxGeometry());
    const m = this.mesh(p, geo, c, x, y, z);
    if (!r) m.scale.set(w, h, d);
    return m;
  }
  ball(p, c, x, y, z, r, sy = r, sz = r) {
    const obj = this.mesh(
      p,
      this.cached("ball", () => new T.SphereGeometry(1, 20, 14)),
      c,
      x,
      y,
      z,
    );
    obj.scale.set(r, sy, sz);
    return obj;
  }
  ring(p, c, x, y, z, r, t = 0.02, flat = true) {
    const obj = this.mesh(
      p,
      this.cached("ring" + r + ":" + t, () => new T.TorusGeometry(r, t, 6, 64)),
      c,
      x,
      y,
      z,
    );
    if (flat) obj.rotation.x = pi / 2;
    return obj;
  }
  line(p, c, coords, thickness = 0) {
    const points = coords.map((a) => (Array.isArray(a) ? V(...a) : a));
    if (thickness)
      return this.mesh(
        p,
        this.keep(
          new T.TubeGeometry(new T.CatmullRomCurve3(points), 24, thickness, 5),
        ),
        c,
      );
    const geo = this.keep(new T.BufferGeometry().setFromPoints(points));
    return add(
      p,
      new T.Line(
        geo,
        this.cached("line" + c, () => new T.LineBasicMaterial({ color: c })),
      ),
    );
  }
  glow(p, color, x, y, z, size, opacity = 0.6) {
    const map = this.cached("soft", () =>
      canvas(96, 96, (ctx) => {
        const g = ctx.createRadialGradient(48, 48, 0, 48, 48, 48);
        for (const [k, v] of [
          [0, 1],
          [0.12, 0.65],
          [0.4, 0.18],
          [1, 0],
        ])
          g.addColorStop(k, "rgba(255,255,255," + v + ")");
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 96, 96);
      }),
    );
    const s = add(
      p,
      new T.Sprite(
        this.keep(
          new T.SpriteMaterial({
            map,
            color,
            opacity,
            depthWrite: false,
            blending: T.AdditiveBlending,
          }),
        ),
      ),
      x,
      y,
      z,
    );
    s.scale.set(size, size, 1);
    return s;
  }
  screen(p, x, y, z, w, h, map) {
    const m = this.mesh(
      p,
      this.cached("plane", () => new T.PlaneGeometry()),
      this.keep(new T.MeshBasicMaterial({ map: this.keep(map) })),
      x,
      y,
      z,
    );
    m.scale.set(w, h, 1);
    return m;
  }
  photo(path) {
    return this.cached(path, () => {
      const t = this.loader.load(path, (img) => {
        if (this.dead) img.dispose();
      });
      t.colorSpace = T.SRGBColorSpace;
      return t;
    });
  }
  label(p, text, x, y, z, w, color = "#ffc08a") {
    const map = this.cached("label" + text + color, () =>
      canvas(512, 80, (ctx, W, H) => {
        ctx.fillStyle = "#07121a";
        ctx.fillRect(0, 0, W, H);
        ctx.fillStyle = color;
        ctx.textAlign = "center";
        ctx.font = "bold 38px monospace";
        ctx.fillText(text, 256, 54, 488);
      }),
    );
    return this.screen(p, x, y, z, w, w / 6.4, map);
  }
  hit(obj, id) {
    obj.userData.id = id;
    this.hits.push(obj);
    return obj;
  }
  // Batch static details by shared material and geometry. Animated children stay independent.
  batch(root) {
    root.updateWorldMatrix(true, true);
    const groups = new Map(),
      inverse = root.matrixWorld.clone().invert();
    root.traverse((m) => {
      if (m.isMesh && !this.hits.includes(m)) {
        const key = m.geometry.uuid + m.material.uuid;
        if (!groups.has(key)) groups.set(key, []);
        groups.get(key).push(m);
      }
    });
    for (const list of groups.values())
      if (list.length >= 3) {
        const m = this.keep(
          new T.InstancedMesh(list[0].geometry, list[0].material, list.length),
        );
        list.forEach((o, i) => {
          m.setMatrixAt(
            i,
            new T.Matrix4().multiplyMatrices(inverse, o.matrixWorld),
          );
          o.removeFromParent();
        });
        root.add(m);
      }
  }
  dispose() {
    this.dead = true;
    for (const r of this.resources) r.dispose();
    this.resources.clear();
    this.cache.clear();
    this.scene.clear();
    this.hits = [];
  }
}
export class CameraRig {
  constructor() {
    this.camera = new T.PerspectiveCamera(46, 1, 0.045, 115);
    this.target = V();
    this.fresh = true;
  }
  path(points) {
    return new T.CatmullRomCurve3(
      points.map((p) => V(...p)),
      false,
      "centripetal",
    );
  }
  frame(pos, look, dt, instant = false, fov = 46) {
    const t = instant || this.fresh ? 1 : 1 - Math.exp(-dt * 5.6);
    this.fresh = false;
    this.camera.position.lerp(pos, t);
    this.target.lerp(look, t);
    this.camera.lookAt(this.target);
    this.camera.fov = mix(this.camera.fov, fov, t);
    this.camera.updateProjectionMatrix();
  }
}
