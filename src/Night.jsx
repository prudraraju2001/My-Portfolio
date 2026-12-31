import { useRef, useState, useEffect } from "react";
import { Pause, Play } from "lucide-react";
const query = "(prefers-reduced-motion: reduce)";
const { sin, cos, PI } = Math;

function render(ctx, w, h, t) {
  ctx.clearRect(0, 0, w, h);
  ctx.save();
  ctx.translate(w * (w < 760 ? 0.5 : 0.72), h * (w < 760 ? 0.74 : 0.5));
  ctx.rotate(-0.42);
  ctx.globalCompositeOperation = "lighter";
  const size = Math.min(w, h);
  for (let i = 1; i <= 6300; i++) {
    const r = size * (0.29 + ((i * 0.618034) % 1) ** 2 * 1.22);
    const a = i * 2.39996 + t;
    const z = sin(a) * r;
    const scale = 1 / (1 + z / (3 * size));
    const x = r * cos(a) * scale;
    const y =
      (z * 0.45 +
        size *
          (0.065 * sin(3 * a + r * 0.019 - t) +
            0.09 * sin(i * 32) * cos(i * 0.13))) *
      scale;
    const s = (i % 83 === 0 ? 3 : 1.35) * scale;
    ctx.globalAlpha = 0.58 + 0.39 * sin(i + t * 2);
    ctx.fillStyle = i % 4 ? "#ff843a" : "#fff4ac";
    ctx.fillRect(x, y, s, s);
  }
  for (let i = 0; i < 32; i++) {
    ctx.strokeStyle = "#ffac54";
    ctx.globalAlpha = 0.09;
    ctx.beginPath();
    ctx.ellipse(
      0,
      0,
      size * (0.48 + 0.011 * i),
      size * (0.24 + 0.006 * i),
      0.09 * cos(t + i * 0.1),
      0,
      2 * PI,
    );
    ctx.stroke();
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
