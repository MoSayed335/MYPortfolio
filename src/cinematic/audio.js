export function audio() {
  let ctx,
    voice = false,
    enabled = false;
  const synth = window.speechSynthesis;
  function tone(key) {
    if (!enabled || !ctx) return;
    const hz =
      {
        entry: 130,
        pulse: 635,
        activate: 245,
        move: 164,
        byte: 625,
        success: 785,
        channel: 348,
      }[key] || 280;
    const o = ctx.createOscillator(),
      v = ctx.createGain(),
      t = ctx.currentTime;
    o.frequency.setValueAtTime(hz, t);
    o.frequency.exponentialRampToValueAtTime(
      hz * (key === "move" ? 0.42 : 1.5),
      t + 0.19,
    );
    v.gain.setValueAtTime(0.0001, t);
    v.gain.exponentialRampToValueAtTime(0.035, t + 0.018);
    v.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    o.connect(v).connect(ctx.destination);
    o.start();
    o.stop(t + 0.38);
  }
  function toggle() {
    enabled = !enabled;
    if (!ctx && window.AudioContext) {
      ctx = new AudioContext();
      for (const hz of [55, 82.41, 110.14]) {
        const osc = ctx.createOscillator(),
          g = ctx.createGain();
        osc.frequency.value = hz;
        g.gain.value = 0.009;
        osc.connect(g).connect(ctx.destination);
        osc.start();
      }
    }
    if (enabled) {
      ctx?.resume();
      tone("entry");
    } else {
      ctx?.suspend();
      synth?.cancel();
    }
    return enabled;
  }
  return {
    tone,
    toggle,
    get enabled() {
      return enabled;
    },
    get voice() {
      return voice;
    },
    toggleVoice() {
      voice = !voice;
      if (voice && !enabled) toggle();
      if (!voice) synth?.cancel();
    },
    speak(text) {
      if (!voice || !enabled || !synth) return;
      synth.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = "en-US";
      utter.rate = 1.04;
      synth.speak(utter);
    },
    pause(on) {
      if (on) {
        ctx?.suspend();
        if (voice) synth?.pause();
      } else if (enabled) {
        ctx?.resume();
        if (voice) synth?.resume();
      }
    },
    dispose() {
      if (voice) synth?.cancel();
      ctx?.close();
    },
  };
}
