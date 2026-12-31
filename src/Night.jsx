import { useRef, useState, useEffect } from "react";
import { Pause, Play } from "lucide-react";
const query = "(prefers-reduced-motion: reduce)";
const { sin, cos, PI } = Math;

function render(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  const points = [];
  for (let i = 0; i < 145; i++) {
    const angle = i * 2.39996 + t;
    const depth = 2 + sin(angle) * 0.85;
    const x = w * 0.56 + ((((i * 0.61803) % 1) - 0.5) * w * 2.6) / depth;
    const y = h * 0.5 + ((((i * i * 0.41421) % 1) - 0.5) * h * 2.6) / depth;
    points.push({ x: x + 50 * cos(angle), y, z: depth });
  }
  const reach = Math.min(180, Math.sqrt(w * h) / 6);
  for (const [i, p] of points.entries()) {
    for (let j = 0; j < i; j++) {
      const q = points[j];
      const d = Math.hypot(q.x - p.x, q.y - p.y, 65 * (q.z - p.z));
      if (d > reach) continue;
      ctx.strokeStyle = "rgba(60,255,203," + 0.58 * (1 - d / reach) + ")";
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(q.x, q.y);
      ctx.stroke();
    }
    const r = (5 + 2 * cos(i + t * 3)) / p.z;
    const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * 5);
    glow.addColorStop(0, "#fff");
    glow.addColorStop(0.12, "#67ffdb");
    glow.addColorStop(0.24, "#00ecaa60");
    glow.addColorStop(1, "#00efa000");
    ctx.fillStyle = glow;
    ctx.fillRect(p.x - r * 5, p.y - r * 5, r * 10, r * 10);
  }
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
      const ratio = Math.min(devicePixelRatio, 1.5);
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
