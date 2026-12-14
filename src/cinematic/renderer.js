import * as T from "three";
import { Kit, CameraRig } from "./kit.js";
import { Byte } from "./byte.js";
import { room } from "./room.js";
import { brain } from "./brain.js";
import { world } from "./worlds.js";

export function create(canvas, context) {
  const r = new T.WebGLRenderer({
    canvas,
    context,
    antialias: false,
    alpha: true,
    powerPreference: "low-power",
  });
  r.autoClear = false;
  r.setClearColor(0, 0);
  const robot = new Byte(),
    rig = new CameraRig(),
    picker = new T.Raycaster();
  let k,
    draw,
    last = "",
    view,
    quality = 1,
    elapsed = 0,
    frames = 0,
    slow = 0,
    auto = innerWidth < 760 ? 0 : 1;
  function render(f) {
    const { scene, width: w, height: h, dt, channel } = f;
    const mobile = w < 760 || w / h < 1;
    const full = scene !== "world";
    const q =
      f.quality === "Auto"
        ? auto
        : ["Low", "Medium", "High"].indexOf(f.quality);
    if (q !== quality) {
      quality = q;
      elapsed = frames = 0;
    }
    const ratio = Math.min(
      devicePixelRatio,
      [0.72, 1.15, 1.65][q],
      Math.sqrt([760000, 1650000, 3100000][q] / (w * h)),
    );
    if (
      canvas.width !== Math.floor(w * ratio) ||
      canvas.height !== Math.floor(h * ratio)
    ) {
      r.setPixelRatio(ratio);
      r.setSize(w, h, false);
    }
    f.low = q === 0;
    f.dpr = ratio;
    f.aspect = w / h;
    const key = scene + (full ? "" : channel) + f.low;
    if (key !== last) {
      k?.dispose();
      k = new Kit();
      rig.fresh = true;
      draw =
        scene === "room"
          ? room(k, rig)
          : scene === "world"
            ? world(k, rig, channel)
            : brain(k, rig, scene === "ending", f.low);
      last = key;
    }
    view = full
      ? [0, 0, w, h]
      : mobile
        ? [0, h * 0.49, w, h * 0.39]
        : [0, h * 0.115, w * 0.603, h * 0.785];
    f.ratio = rig.camera.aspect = view[2] / view[3];
    draw(f);
    r.setViewport(0, 0, w, h);
    r.clear();
    r.setViewport(...view);
    r.render(k.scene, rig.camera);
    r.setViewport(0, 0, w, h);
    if (f.byte) {
      robot.act(f.action);
      robot.render(r, f, f.byte.x, f.byte.y, f.byte.scale);
    }
    frames++;
    elapsed += dt;
    if (elapsed >= 2.2) {
      const fps = frames / elapsed;
      if (f.quality === "Auto" && !f.reduced) {
        if (fps < 25 && auto > 0) auto--;
        else if (fps < 12 && auto === 0) slow++;
        else slow = 0;
      }
      canvas.dataset.fps = fps.toFixed(1);
      canvas.dataset.level = ["Low", "Medium", "High"][q];
      elapsed = frames = 0;
    }
    return slow < 3;
  }
  return {
    render,
    pick(x, y) {
      if (!k || !view) return;
      const [a, b, w, h] = view,
        ndc = new T.Vector2(
          (2 * (x - a)) / w - 1,
          (2 * (innerHeight - y - b)) / h - 1,
        );
      if (Math.abs(ndc.x) > 1 || Math.abs(ndc.y) > 1) return;
      picker.setFromCamera(ndc, rig.camera);
      return picker.intersectObjects(k.hits, false)[0]?.object.userData.id;
    },
    dispose(lose = true) {
      k?.dispose();
      // Three shares one sprite quad across scenes. Release its WebGL
      // listeners once, when the last scene using this renderer is gone.
      robot.jet.geometry.dispose();
      robot.dispose();
      r.dispose();
      if (lose) r.forceContextLoss();
    },
  };
}
