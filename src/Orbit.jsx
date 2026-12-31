import { useEffect, useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

// Cache the faint dust and long exposures. Only the nearest stars move each frame.
function backdrop(ctx) {
  let seed = 329;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  function glow(x, y, r, color) {
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, r);
    gradient.addColorStop(0, color);
    gradient.addColorStop(1, "transparent");
    ctx.fillStyle = gradient;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.globalCompositeOperation = "lighter";
  glow(-86, 0, 355, "#7f32617a");
  glow(100, -45, 365, "#6731e778");
  for (let i = 0; i < 1350; i++) {
    const x = random() * 900 - 450,
      y = random() * 800 - 400,
      s = random() ** 6 * 1.7 + 0.3;
    ctx.fillStyle = "rgba(232,212,255," + random() * 0.7 + ")";
    ctx.fillRect(x, y, s, s);
    if (s > 1.96) glow(x, y, 6, "#dacfff88");
  }
  ctx.rotate(-0.52);
  for (let i = 0; i < 1200; i++) {
    const radius = 136 + random() ** 2 * 206;
    const start = random() * Math.PI * 2;
    ctx.lineWidth = random() * 0.95;
    ctx.strokeStyle = Math.cos(start) < 0 ? "#ff905f19" : "#a384ff18";
    ctx.beginPath();
    ctx.ellipse(
      0,
      (random() - 0.5) * 16,
      radius,
      radius * 0.42,
      0,
      start,
      start + random() * 0.8,
    );
    ctx.stroke();
  }
  for (let i = 0; i < 62000; i++) {
    const a = random() * Math.PI * 2,
      r = 135 + random() ** 2 * 242;
    const spread =
      (random() + random() + random() - 1.5) * (18 + random() ** 4 * 140);
    const x = r * Math.cos(a),
      y = r * Math.sin(a) * 0.42 + spread;
    ctx.globalAlpha = random() * (1 - (r - 135) / 290);
    ctx.fillStyle = x < 0 ? "#ffad77" : "#b59aff";
    const size = 0.4 + random() ** 5 * 2;
    ctx.fillRect(x, y, size, size);
  }
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = "source-over";
  const rim = ctx.createLinearGradient(-125, 0, 125, 0);
  rim.addColorStop(0, "#ff9861");
  rim.addColorStop(0.48, "#ffefdf");
  rim.addColorStop(1, "#ad83ff");
  ctx.fillStyle = "#090712";
  ctx.strokeStyle = rim;
  ctx.beginPath();
  ctx.arc(0, 0, 121, 0, Math.PI * 2);
  ctx.fill();
  for (const width of [24, 10, 4, 1]) {
    ctx.shadowBlur = width * 2;
    ctx.shadowColor = "#ff8c69";
    ctx.globalAlpha = width > 10 ? 0.32 : 1;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  ctx.shadowBlur = 0;
  ctx.globalCompositeOperation = "lighter";
  glow(-125, 18, 102, "#ff6825");
  glow(114, 40, 92, "#8d51ff");
  for (let i = 0; i < 540; i++) {
    const r = 138 + random() ** 3 * 145;
    ctx.strokeStyle = rim;
    ctx.globalAlpha = random() * 0.16;
    ctx.lineWidth = random() * 1.2;
    ctx.beginPath();
    ctx.ellipse(0, (random() - 0.5) * 12, r, r * 0.42, 0, 0, Math.PI);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  glow(-138, 12, 32, "#fff0ca");
}

export default function Orbit() {
  const ref = useRef(null);
  const [moving, setMoving] = useState(
    () => !matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [visible, setVisible] = useState(false);
  const time = useRef(0);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) =>
      setVisible(entry.isIntersecting),
    );
    observer.observe(ref.current);
    const preference = matchMedia("(prefers-reduced-motion: reduce)");
    const change = () => setMoving(!preference.matches);
    preference.addEventListener("change", change);
    return () => {
      observer.disconnect();
      preference.removeEventListener("change", change);
    };
  }, []);
  useEffect(() => {
    const canvas = ref.current,
      ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(1.6, 1.6);
    ctx.translate(450, 400);
    backdrop(ctx);
  }, []);
  useEffect(() => {
    const ctx = ref.current.nextElementSibling.getContext("2d");
    if (!ctx) return;
    let id,
      last = 0;
    function tick(now) {
      if (moving && visible) id = requestAnimationFrame(tick);
      if (last && now - last < 32) return;
      if (last) time.current += Math.min(60, now - last) / 1000;
      last = now;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, 900, 800);
      ctx.translate(450, 400);
      ctx.rotate(-0.52);
      for (let i = 0; i < 560; i++) {
        const r = 144 + ((i * 117.3) % 218);
        const a = i * 2.4 + time.current * 0.36 * (150 / r) ** 1.5;
        const x = Math.cos(a) * r,
          y = Math.sin(a) * r * 0.42 + 12 * Math.sin(i);
        if (Math.sin(a) < 0 && Math.hypot(x, y) < 123) continue;
        ctx.fillStyle = i % 4 ? "#fff4e9bb" : "#ffac78";
        const size = i % 17 === 0 ? 2.6 : 1.3;
        ctx.fillRect(x, y, size, size);
      }
    }
    tick(0);
    return () => cancelAnimationFrame(id);
  }, [moving, visible]);
  return (
    <figure>
      <canvas aria-hidden="true" width="1440" height="1280" ref={ref} />
      <canvas aria-hidden="true" width="900" height="800" />
      <button
        aria-label={moving ? "Pause orbit" : "Play orbit"}
        onClick={() => setMoving(!moving)}
      >
        {moving ? <Pause size={15} /> : <Play size={15} />}
      </button>
    </figure>
  );
}
