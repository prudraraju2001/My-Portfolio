import { useEffect, useState } from "react";
import { Pause, Play, ChevronRight } from "lucide-react";
import { jobs } from "./data";

const roles = [...new Set(jobs.map(([, title]) => title))];
const motion = "(prefers-reduced-motion: reduce)";

export default function RoleDisplay() {
  const [step, setStep] = useState(0);
  const [playing, setPlaying] = useState(() => !matchMedia(motion).matches);
  useEffect(() => {
    const preference = matchMedia(motion);
    const update = () => setPlaying(!preference.matches);
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => setStep((s) => s + 1), 3200);
    return () => clearInterval(timer);
  }, [playing]);
  return (
    <div className="label roles">
      <span className="sr-only">Professional roles: {roles.join(", ")}</span>
      <div className="role-window" key={step} aria-hidden="true">
        {step > 0 && (
          <span className="leaving">{roles[(step - 1) % roles.length]}</span>
        )}
        <span className={step ? "arriving" : ""}>
          {roles[step % roles.length]}
        </span>
      </div>
      <button
        aria-label={playing ? "Pause roles" : "Play roles"}
        onClick={() => setPlaying(!playing)}
      >
        {playing ? <Pause size={14} /> : <Play size={14} />}
      </button>
      <button
        aria-label="Next role"
        onClick={() => {
          setPlaying(false);
          setStep((s) => s + 1);
        }}
      >
        <ChevronRight size={17} />
      </button>
    </div>
  );
}
