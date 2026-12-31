import { useEffect, useRef } from "react";

// Ridge heights measured from the bottom of the illustration.
const ridges = [
  ["#c0c9b5", [57, 67, 55, 62, 44, 35, 41, 52, 66, 58, 74]],
  ["#91b8ac", [65, 50, 59, 43, 37, 31, 34, 46, 51, 65, 56]],
  ["#659e95", [53, 57, 41, 38, 29, 26, 32, 33, 47, 43, 60]],
  ["#407e78", [47, 36, 40, 27, 24, 20, 21, 29, 32, 46, 39]],
  ["#235d59", [36, 33, 24, 21, 14, 12, 14, 19, 27, 32, 46]],
  ["#103e3c", [32, 21, 18, 10, 5, -2, 4, 12, 18, 24, 34]],
];
function paint(canvas, layer, w, h) {
  const ratio = Math.min(devicePixelRatio, 2);
  canvas.width = w * ratio;
  canvas.height = h * ratio;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(ratio, ratio);
  let seed = 834 + layer;
  const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const [color, heights] = ridges[layer];
  const line = [];
  function split(x, y, x2, y2, roughness) {
    if (x2 - x < 1.6) {
      line.push([x, y]);
      return;
    }
    const mid = (x + x2) / 2,
      peak = (y + y2) / 2 + (random() - 0.5) * roughness;
    split(x, y, mid, peak, roughness * 0.63);
    split(mid, peak, x2, y2, roughness * 0.63);
  }
  heights
    .slice(1)
    .forEach((v, i) =>
      split(
        (i * w) / 10,
        h * (1 - heights[i] / 100),
        ((i + 1) * w) / 10,
        h * (1 - v / 100),
        h * (0.14 - 0.018 * layer),
      ),
    );
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, h);
  for (const [x, y] of line) ctx.lineTo(x, y);
  ctx.lineTo(w, h);
  ctx.fill();
  if (layer < 3) return;
  for (const [x, y] of line) {
    if (random() > 0.48) continue;
    const size =
      (0.12 + random() ** 3) *
      (layer - 2) ** 2 *
      h *
      0.018 *
      (0.3 + Math.abs(x / w - 0.5) * 2);
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    for (const side of [1, -1]) {
      ctx.moveTo(x, y - size);
      for (let j = 1; j <= 9; j++) {
        const t = j / 9;
        ctx.lineTo(
          x + side * size * t * (0.09 + 0.12 * random()),
          y - size * (1 - t),
        );
        ctx.lineTo(
          x + side * size * t * 0.055,
          y - size * (1 - t) - size * 0.06,
        );
      }
      ctx.lineTo(x, y + 3);
    }
    ctx.fill();
  }
}
export default function Landscape() {
  const ref = useRef(null);
  useEffect(() => {
    const area = ref.current;
    const layers = area.querySelectorAll("canvas");
    const observer = new ResizeObserver(() =>
      layers.forEach((canvas, i) =>
        paint(canvas, i, area.clientWidth, area.clientHeight),
      ),
    );
    observer.observe(area);
    const hero = area.closest("section");
    function pan(e) {
      const offset =
        e.type === "pointerleave" || e.pointerType === "touch"
          ? 0
          : e.clientX / window.innerWidth - 0.5;
      layers.forEach(
        (canvas, i) =>
          (canvas.style.transform = "translateX(" + offset * i * 5 + "px)"),
      );
    }
    hero.addEventListener("pointermove", pan);
    hero.addEventListener("pointerleave", pan);
    return () => {
      observer.disconnect();
      hero.removeEventListener("pointermove", pan);
      hero.removeEventListener("pointerleave", pan);
    };
  }, []);
  return (
    <div ref={ref} aria-hidden="true" className="land">
      <div className="sun" />
      <svg viewBox="0 0 160 70">
        {[
          [8, 28, 1],
          [49, 40, 0.65],
          [88, 17, 0.85],
          [128, 6, 0.5],
          [88, 59, 0.5],
        ].map(([x, y, s]) => (
          <path
            key={y}
            transform={"translate(" + x + " " + y + ") scale(" + s + ")"}
            d="M0 0 Q9 -1 14 6 Q18 -3 30 -5 Q19 0 15 10Z"
          />
        ))}
      </svg>
      {ridges.map(([color]) => (
        <canvas key={color} />
      ))}
    </div>
  );
}
