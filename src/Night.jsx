import { useRef, useState, useEffect } from "react";
import { Pause, Play } from "lucide-react";
const query = "(prefers-reduced-motion: reduce)";
const { sin, cos, PI } = Math;

function render(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = "#c3ebff";
  for (let i = 1; i < 680; i++) {
    const z = 1 + (i % 7);
    const x = ((i * 0.618034 + (0.013 * sin(t)) / z) % 1) * w;
    const y = ((i * i * 0.41421) % 1) * h + (8 * cos(t + i)) / z;
    ctx.globalAlpha = 0.5 + 0.4 * sin(t + i);
    const r = 2.1 / z;
    ctx.fillRect(x, y, r, r);
    if (i % 47 === 0) {
      ctx.fillRect(x - 4, y, 9, 0.7);
      ctx.fillRect(x, y - 4, 0.7, 9);
    }
  }
  // Sweep translucent vertical rays along two folding curtains of light.
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const mobile = w < 760;
  const height = Math.min(h, w * 1.1);
  for (let layer = 0; layer < 2; layer++) {
    const glow = ctx.createLinearGradient(0, -height * 0.65, 0, height * 0.1);
    const color = layer ? "#8844ff" : "#18aaff";
    glow.addColorStop(0, color + "00");
    glow.addColorStop(0.6, color + "30");
    glow.addColorStop(0.82, color + "91");
    glow.addColorStop(0.86, layer ? "#c69aff" : "#61eeff");
    glow.addColorStop(0.89, color + "51");
    glow.addColorStop(1, color + "00");
    ctx.fillStyle = glow;
    const count = Math.min(360, Math.ceil(w));
    for (let i = 0; i < count; i++) {
      const u = i / count;
      const phase = u * 12 + t + layer * 3;
      const fold = 0.042 * sin(phase) + 0.016 * sin(phase * 2 - t);
      const x = w * (u * 1.4 - 0.2 + fold);
      const y =
        h * (mobile ? 0.82 : 0.83) -
        height *
          (0.68 * u +
            0.11 * sin(phase * 0.5 + t * 0.5) +
            fold +
            0.13 * layer -
            0.17);
      const beam =
        0.64 +
        0.15 * sin(i * 0.81 + t) +
        0.11 * cos(i * 0.19 - t) +
        0.09 * sin(i * 2.3);
      ctx.globalAlpha = beam * (mobile ? 0.46 : 0.62);
      ctx.save();
      ctx.translate(x, y);
      ctx.transform(1, 0, 0.32 - u * 0.46, 1 + 0.15 * cos(phase), 0, 0);
      ctx.fillRect(0, -height * 0.65, (2.2 * w) / count, height * 0.75);
      ctx.restore();
    }
  }
  ctx.restore();
}
export default function Night() {
  const ref = useRef(null);
  const [active, set] = useState(() => !matchMedia(query).matches);
  const phase = useRef(0);
  useEffect(() => {
    const pref = matchMedia(query);
    const change = () => set(!pref.matches);
    pref.addEventListener("change", change);
    return () => pref.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    let frame,
      last = 0;
    function draw() {
      render(ctx, canvas.clientWidth, canvas.clientHeight, phase.current);
    }
    function tick(now) {
      frame = requestAnimationFrame(tick);
      if (now - last < 40) return;
      if (last) phase.current += (Math.min(80, now - last) * PI) / 6000;
      last = now;
      draw();
    }
    const resize = new ResizeObserver(() => {
      const ratio = Math.min(1, 960 / canvas.clientWidth);
      canvas.width = canvas.clientWidth * ratio;
      canvas.height = canvas.clientHeight * ratio;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      draw();
    });
    const view = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      last = 0;
      if (active && entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    resize.observe(canvas);
    view.observe(canvas);
    return () => {
      cancelAnimationFrame(frame);
      view.disconnect();
      resize.disconnect();
    };
  }, [active]);
  return (
    <>
      <canvas ref={ref} aria-hidden="true" />
      <button
        aria-label={active ? "Pause background" : "Play background"}
        onClick={() => set(!active)}
      >
        {active ? <Pause size={16} /> : <Play size={16} />}
      </button>
    </>
  );
}
