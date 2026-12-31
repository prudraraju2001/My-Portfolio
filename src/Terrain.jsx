import { useEffect, useRef } from "react";

// Project successive rows of a rolling surface from the horizon toward the viewer.
function draw(ctx, w, h, pan, tilt) {
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = ctx.strokeStyle = "#2854df";
  const height = Math.min(h, 800);
  for (let row = 0; row < 68; row++) {
    const z = 1 + (67 - row) * 0.048;
    const scale = 1 / z;
    const spacing = 23 * scale;
    const offset = w / 2 - pan * 55 * scale;
    const points = [];
    for (
      let i = Math.floor(-offset / spacing);
      i <= Math.ceil((w - offset) / spacing);
      i++
    ) {
      const x = i * spacing + offset;
      const wave =
        Math.sin(i * 0.115 + z * 2.3) + 0.52 * Math.sin(i * 0.22 - z * 3);
      const y =
        h -
        height * 0.63 +
        scale * height * (0.72 + 0.17 * wave + tilt * 0.055);
      points.push([x, y]);
    }
    ctx.globalAlpha = 0.2 * scale;
    ctx.beginPath();
    for (const [x, y] of points) ctx.lineTo(x, y);
    ctx.stroke();
    ctx.globalAlpha = 0.68 * scale;
    ctx.beginPath();
    for (const [x, y] of points) {
      const radius = 1.85 * scale;
      ctx.moveTo(x + radius, y);
      ctx.arc(x, y, radius, 0, 2 * Math.PI);
    }
    ctx.fill();
  }
}

export default function Terrain() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const area = canvas.parentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame,
      x = 0,
      y = 0,
      targetX = 0,
      targetY = 0;
    function paint() {
      x += (targetX - x) * 0.14;
      y += (targetY - y) * 0.14;
      draw(ctx, area.clientWidth, area.clientHeight, x, y);
      frame =
        Math.abs(targetX - x) + Math.abs(targetY - y) > 0.003
          ? requestAnimationFrame(paint)
          : 0;
    }
    function move(event) {
      if (reduced.matches || event.pointerType === "touch") return;
      const bounds = area.getBoundingClientRect();
      targetX =
        event.type === "pointerleave"
          ? 0
          : (event.clientX - bounds.left) / bounds.width - 0.5;
      targetY =
        event.type === "pointerleave"
          ? 0
          : (event.clientY - bounds.top) / bounds.height - 0.5;
      if (!frame) frame = requestAnimationFrame(paint);
    }
    function resize() {
      cancelAnimationFrame(frame);
      x = y = targetX = targetY = 0;
      const ratio = Math.min(devicePixelRatio, 2);
      canvas.width = area.clientWidth * ratio;
      canvas.height = area.clientHeight * ratio;
      ctx.scale(ratio, ratio);
      paint();
    }
    function resetMotion() {
      if (reduced.matches) resize();
    }
    const observer = new ResizeObserver(resize);
    observer.observe(area);
    reduced.addEventListener("change", resetMotion);
    area.addEventListener("pointermove", move);
    area.addEventListener("pointerleave", move);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      reduced.removeEventListener("change", resetMotion);
      area.removeEventListener("pointermove", move);
      area.removeEventListener("pointerleave", move);
    };
  }, []);
  return <canvas ref={ref} aria-hidden="true" />;
}
