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
  const gradient = ctx.createLinearGradient(0, 0, w, 0);
  gradient.addColorStop(0, "#497bff");
  gradient.addColorStop(0.5, "#65eaff");
  gradient.addColorStop(1, "#ac70ff");
  ctx.strokeStyle = ctx.fillStyle = gradient;
  const height = Math.min(h, w * 0.75, 800);
  // Project successive rows of a rolling surface toward a vanishing point.
  for (let row = 0; row < 75; row++) {
    const depth = 1 + (74 - row) * 0.045,
      scale = 1 / depth;
    const spacing = 21 * scale;
    const start = w * 0.55 + 30 * sin(t) * scale;
    const dots = new Path2D();
    ctx.beginPath();
    for (
      let i = Math.floor(-start / spacing);
      i <= Math.ceil((w - start) / spacing);
      i++
    ) {
      const x = start + i * spacing;
      const wave =
        sin(i * 0.115 + depth * 2.6 + t) + 0.54 * cos(i * 0.21 - depth * 3 - t);
      const y =
        h -
        height * 0.47 +
        height * scale * (0.54 + 0.142 * wave) -
        height * 0.21 * ((2 * x) / w - 1) ** 4;
      ctx.lineTo(x, y);
      dots.rect(x - 1, y - 1, 2.8 * scale, 2.8 * scale);
    }
    ctx.globalAlpha = 0.12 + 0.32 * scale;
    ctx.stroke();
    ctx.globalAlpha = 0.95;
    ctx.fill(dots);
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
