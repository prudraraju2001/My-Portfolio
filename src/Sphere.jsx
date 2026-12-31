import { useEffect, useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

const motionQuery = "(prefers-reduced-motion: reduce)";
const { sin, cos, sqrt, PI } = Math;

// Distribute points across the globe, then vary the density along flowing bands.
function particles(count) {
  const points = [];
  for (let i = 0; i < count; i++) {
    const y = (2 * (i + 0.5)) / count - 1;
    const angle = i * PI * (3 - sqrt(5));
    const radius = sqrt(1 - y * y);
    const phase = angle * 3 + 7 * y;
    const latitude = Math.asin(y) + 0.105 * sin(phase) * radius;
    const r = i % 19 === 0 ? 1.06 + 0.07 * sin(i) : 1 + 0.012 * sin(i * 17);
    points.push([
      r * cos(latitude) * cos(angle),
      r * sin(latitude),
      r * cos(latitude) * sin(angle),
      phase,
    ]);
  }
  return points;
}

function paint(ctx, points, t, pan, tilt) {
  const a = cos(t * 0.32 + pan),
    b = sin(t * 0.32 + pan);
  const c = cos(tilt),
    d = sin(tilt);
  ctx.clearRect(-320, -320, 640, 640);
  ctx.save();
  ctx.rotate(-0.38);
  const light = ctx.createRadialGradient(-75, -95, 5, 0, 0, 246);
  light.addColorStop(0, "#acdfff");
  light.addColorStop(0.65, "#498dff");
  light.addColorStop(0.94, "#1552f0");
  light.addColorStop(1, "#ffffff00");
  ctx.fillStyle = light;
  ctx.fillRect(-250, -250, 500, 500);
  const groups = Array.from({ length: 6 }, () => new Path2D());
  for (const [x, y, z, phase] of points) {
    const wave = sin(phase + t * 1.35);
    const depth = a * z - b * x;
    const height = y + 0.043 * wave * (1 - y * y);
    const front = depth * c + height * d;
    const scale = (234 * (1 + 0.032 * wave)) / (1 - 0.16 * front);
    const px = (a * x + b * z) * scale,
      py = (height * c - depth * d) * scale;
    const size = 1.42 + front * 0.68 + 0.34 * wave;
    const group =
      groups[
        front < 0
          ? 0
          : wave > 0.88
            ? 5
            : wave > 0.64
              ? 4
              : wave < -0.5
                ? 1
                : front > 0.55
                  ? 2
                  : 3
      ];
    group.moveTo(px + size, py);
    group.arc(px, py, size, 0, 2 * PI);
  }
  const colors = [
    "#074bdb80",
    "#052db5",
    "#0050ef",
    "#146fff",
    "#72dfff",
    "#f3ffff",
  ];
  groups.forEach((path, i) => {
    ctx.fillStyle = colors[i];
    ctx.fill(path);
  });
  ctx.restore();
}

export default function Sphere() {
  const ref = useRef(null);
  const [playing, setPlaying] = useState(
    () => !matchMedia(motionQuery).matches,
  );
  const clock = useRef(0);
  useEffect(() => {
    const preference = matchMedia(motionQuery);
    const change = () => setPlaying(!preference.matches);
    preference.addEventListener("change", change);
    return () => preference.removeEventListener("change", change);
  }, []);
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    const points = particles(canvas.clientWidth < 440 ? 8000 : 15000);
    let frame,
      last = 0,
      pan = 0,
      tilt = 0,
      targetX = 0,
      targetY = 0;
    ctx.setTransform(2, 0, 0, 2, 640, 640);
    function tick(now) {
      frame = requestAnimationFrame(tick);
      if (now - last < 33) return;
      if (last) clock.current += Math.min(60, now - last) / 1000;
      last = now;
      pan += (targetX - pan) * 0.08;
      tilt += (targetY - tilt) * 0.08;
      paint(ctx, points, clock.current, pan, tilt);
    }
    function point(e) {
      const box = canvas.getBoundingClientRect();
      targetX =
        e.type === "pointerleave"
          ? 0
          : (e.clientX - box.left) / box.width - 0.5;
      targetY =
        e.type === "pointerleave"
          ? 0
          : (e.clientY - box.top) / box.height - 0.5;
    }
    function setVisible([entry]) {
      cancelAnimationFrame(frame);
      last = 0;
      if (playing && entry.isIntersecting) frame = requestAnimationFrame(tick);
    }
    if (!playing) {
      if (clock.current === 0) paint(ctx, points, 0, 0, 0);
      return;
    }
    const observer = new IntersectionObserver(setVisible);
    observer.observe(canvas);
    canvas.addEventListener("pointermove", point);
    canvas.addEventListener("pointerleave", point);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointermove", point);
      canvas.removeEventListener("pointerleave", point);
    };
  }, [playing]);
  return (
    <figure>
      <canvas width="1280" height="1280" ref={ref} aria-hidden="true" />
      <button
        aria-label={playing ? "Pause sphere" : "Play sphere"}
        onClick={() => setPlaying(!playing)}
      >
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
    </figure>
  );
}
