import * as T from "three";
import { Kit, group, V, pi, ease } from "./kit.js";
const { sin, cos } = Math;
const gestures = {
  Idle: [0, 0.18, 0.18],
  Floating: [0.02, 0.26, 0.3],
  Entering: [-0.16, 0.75, 0.7],
  Leaving: [0.2, 0.4, 0.2],
  Greeting: [-0.13, 0.3, 2.52],
  Thinking: [0.23, 1.15, 0.17],
  Explaining: [-0.09, 0.8, 1.05],
  Pointing: [-0.16, 0.19, 1.78],
  Celebrating: [0, 2.43, 2.43],
  Curious: [0.26, 0.51, 0.27],
  Scanning: [0, 0.18, 0.72],
  Sleeping: [0.14, 0.04, 0.04],
  Following: [-0.07, 0.52, 0.64],
  Navigating: [-0.15, 1.25, 1.25],
};
export class Byte {
  constructor() {
    const k = (this.k = new Kit());
    k.scene.fog = null;
    this.cam = new T.OrthographicCamera(-1, 1, 1, -1, 0.1, 1000);
    this.cam.position.z = 500;
    this.root = group(k.scene);
    this.head = group(this.root, 0, 0.51, 0);
    const white = k.keep(
        new T.MeshStandardMaterial({
          color: "#f2eee2",
          metalness: 0.16,
          roughness: 0.28,
        }),
      ),
      dark = "#22313c",
      gold = "#dc7933",
      ice = k.flat("#a6fcff");
    const h = this.head,
      r = this.root;
    k.box(h, white, 0, 0, 0, 1.73, 1.16, 1.15, 0.37);
    k.box(h, dark, 0, -0.035, 0.37, 1.6, 0.99, 0.62, 0.27);
    k.box(h, "#071016", 0, -0.036, 0.452, 1.48, 0.88, 0.53, 0.24);
    this.eyes = [];
    this.arms = [];
    for (const side of [-1, 1]) {
      const eye = group(h, side * 0.29, 0, 0.727);
      this.eyes.push(eye);
      k.box(eye, ice, 0, 0, 0, 0.141, 0.31, 0.066, 0.032);
      k.glow(eye, "#30edff", 0, 0, 0.05, 0.52, 0.52);
      k.ball(h, dark, side * 0.845, 0, 0, 0.13, 0.34, 0.34);
      k.ball(h, white, side * 0.915, 0, 0, 0.1, 0.24, 0.24);
      k.ball(h, k.flat("#ffc68b"), side * 0.999, 0, 0, 0.03, 0.105, 0.105);
      const arm = group(r, side * 0.51, -0.32, 0);
      this.arms.push(arm);
      k.ball(arm, dark, 0, 0, 0, 0.155);
      k.box(arm, white, 0, -0.23, 0, 0.226, 0.357, 0.28, 0.09);
      k.ball(arm, gold, 0, -0.412, 0, 0.113);
      k.box(arm, dark, 0, -0.54, 0.026, 0.14, 0.28, 0.162, 0.05);
      k.box(arm, white, 0, -0.7, 0.068, 0.245, 0.24, 0.26, 0.09);
      k.box(arm, dark, 0, -0.83, 0.097, 0.14, 0.1, 0.14, 0.033);
    }
    k.box(h, gold, -0.44, 0.51, 0, 0.15, 0.16, 0.6, 0.04);
    k.ball(h, dark, -0.56, 0.56, -0.08, 0.098);
    k.box(h, dark, -0.56, 0.753, -0.08, 0.048, 0.37, 0.048);
    k.ball(h, k.flat("#ffb068"), -0.56, 0.96, -0.08, 0.081);
    k.glow(h, "#ff681e", -0.56, 0.96, -0.08, 0.42);
    k.box(r, dark, 0, -0.15, 0, 0.6, 0.34, 0.5, 0.13);
    k.box(r, white, 0, -0.52, 0, 0.93, 0.71, 0.74, 0.25);
    k.box(r, dark, 0, -0.48, 0.34, 0.45, 0.27, 0.1, 0.046);
    for (let j = -1; j <= 1; j++)
      k.box(
        r,
        j === 0 ? ice : k.flat("#ffbc6a"),
        j * 0.1,
        -0.48,
        0.395,
        0.046,
        0.115,
        0.015,
      );
    k.ball(r, dark, 0, -0.88, 0, 0.33, 0.19, 0.31);
    k.ring(r, ice, 0, -0.949, 0, 0.293, 0.027);
    this.jet = k.glow(r, "#5cecff", 0, -1.15, 0, 0.79, 0.85);
    this.state = "Idle";
    this.t = 0;
    this.pos = V();
    this.first = true;
  }
  act(next) {
    if (gestures[next] && this.state !== next) {
      this.state = next;
      this.t = 0;
    }
  }
  render(renderer, frame, x, y, scale) {
    const { width: w, height: h, dt, reduced, px, py } = frame;
    const cam = this.cam;
    cam.left = -w / 2;
    cam.right = w / 2;
    cam.top = h / 2;
    cam.bottom = -h / 2;
    cam.updateProjectionMatrix();
    const s = this.state,
      t = (this.t += dt),
      l = reduced ? 1 : 1 - Math.exp(-dt * 7);
    const [tilt, left, right] = gestures[s],
      idle = s === "Sleeping";
    const a = reduced ? 0 : sin(frame.clock * 2.6);
    this.pos.lerp(V(x - w / 2, h / 2 - y, 0), this.first || reduced ? 1 : l);
    this.first = false;
    this.root.position.copy(this.pos);
    this.root.position.y += a * scale * 0.09;
    const appear = reduced
      ? 1
      : s === "Entering"
        ? ease(t * 1.6)
        : s === "Leaving"
          ? 1 - ease(t * 3)
          : 1;
    this.root.scale.setScalar(scale * appear);
    this.root.rotation.y = 0.26 + px * 0.28;
    this.root.rotation.z = 0.04 * a;
    this.head.rotation.z += (tilt - this.head.rotation.z) * l;
    this.head.rotation.y +=
      ((s === "Scanning" ? sin(t * 3) * 0.6 : px * 0.22) -
        this.head.rotation.y) *
      l;
    this.head.rotation.x = (idle ? 0.35 : py * 0.15) - 0.05 * a;
    const blink = !reduced && frame.clock % 4.25 < 0.13;
    this.eyes.forEach((eye, i) => {
      eye.scale.y =
        idle || blink
          ? 0.11
          : s === "Curious" && i === 0
            ? 0.65
            : s === "Celebrating"
              ? 0.46
              : 1;
      eye.rotation.z = s === "Celebrating" ? (i ? -0.3 : 0.3) : 0;
    });
    this.arms.forEach((arm, i) => {
      const wave =
        s === "Greeting" && i
          ? sin(t * 12) * 0.36
          : s === "Explaining"
            ? sin(t * 4 + i) * 0.26
            : 0.062 * a;
      const pre = reduced ? 0 : Math.max(0, 0.14 - t);
      arm.rotation.z +=
        ((i ? 1 : -1) * ((i ? right : left) + wave - pre) - arm.rotation.z) * l;
      arm.rotation.x = -0.26 - a * 0.06;
    });
    this.jet.scale.y = 0.77 + 0.18 * a;
    renderer.clearDepth();
    renderer.render(this.k.scene, this.cam);
  }
  dispose() {
    this.k.dispose();
  }
}
