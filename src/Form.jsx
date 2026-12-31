import { useRef, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
const { sin, cos, PI, hypot } = Math;
const labels = ["Trefoil knot", "Toroidal coil", "Figure eight"];
function curve(t, n) {
  if (n === 1)
    return [2.3 * cos(t), 1.6 * sin(t) + 0.55 * sin(5 * t), 1.2 * cos(5 * t)];
  if (n === 2) return [2.55 * cos(t), 1.55 * sin(2 * t), sin(t)];
  return [sin(t) + 2 * sin(2 * t), cos(t) - 2 * cos(2 * t), -sin(3 * t)];
}
// Sweep a circle along the curve in a plane perpendicular to its tangent.
function render(canvas, n) {
  const ctx = canvas.getContext("2d");
  const rings = [],
    faces = [];
  const count = 280,
    sides = 40;
  for (let i = 0; i < count; i++) {
    const t = (i * 2 * PI) / count;
    const p = curve(t, n);
    const [a, b, c] = curve(t + 0.0001, n).map((v, j) => v - p[j]);
    const len = hypot(a, b, c),
      flat = hypot(a, b);
    const u = [b / flat, -a / flat, 0],
      v = [(a * c) / flat / len, (b * c) / flat / len, -flat / len];
    rings.push(
      Array.from({ length: sides }, (_, j) => {
        const theta = (2 * PI * j) / sides;
        const [x, y, z] = p.map(
          (val, k) => val + 0.79 * (cos(theta) * u[k] + sin(theta) * v[k]),
        );
        const angle = n === 0 ? -0.38 : -0.22;
        return [
          x * cos(angle) - y * sin(angle),
          x * sin(angle) + y * cos(angle),
          z,
        ];
      }),
    );
  }
  const points = rings.flat();
  const bounds = [0, 1].map((k) => {
    const values = points.map((p) => p[k]);
    return [Math.min(...values), Math.max(...values)];
  });
  const scale = Math.min(
    ...bounds.map(([min, max], i) => (i ? 1020 : 1180) / (max - min)),
  );
  ctx.resetTransform();
  ctx.clearRect(0, 0, 1240, 1080);
  ctx.translate(620, 540);
  ctx.scale(scale, scale);
  ctx.translate(...bounds.map(([min, max]) => -(min + max) / 2));
  rings.forEach((ring, i) =>
    ring.forEach((p, j) => {
      const next = rings[(i + 1) % count],
        k = (j + 1) % sides;
      const vertices = [p, next[j], next[k], ring[k]];
      faces.push({
        vertices,
        depth: vertices.reduce((sum, q) => sum + q[2], 0) / 4,
      });
    }),
  );
  ctx.strokeStyle = "#1846df";
  ctx.lineWidth = 2 / scale;
  ctx.lineJoin = "round";
  for (const { vertices, depth } of faces.sort((a, b) => a.depth - b.depth)) {
    ctx.fillStyle = "hsl(225 100% " + (90 + depth * 5) + "%)";
    ctx.beginPath();
    for (const [x, y] of vertices) ctx.lineTo(x, y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  }
}
export default function Form() {
  const ref = useRef(null);
  const [n, set] = useState(0);
  useEffect(() => render(ref.current, n), [n]);
  return (
    <figure>
      <canvas aria-hidden="true" width="1240" height="1080" ref={ref} />
      <figcaption className="flex items-center justify-center gap-5">
        <button aria-label="Previous graphic" onClick={() => set((n + 2) % 3)}>
          <ArrowLeft size={16} />
        </button>
        <span aria-live="polite">
          Fig. 0{n + 1} &nbsp; / &nbsp; {labels[n]}
        </span>
        <button aria-label="Next graphic" onClick={() => set((n + 1) % 3)}>
          <ArrowRight size={16} />
        </button>
      </figcaption>
    </figure>
  );
}
