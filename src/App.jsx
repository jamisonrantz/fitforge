import { useState, useEffect } from "react";

const T = {
  bg: "#0A0A0C", surface: "#141418", surfaceAlt: "#1C1C22", border: "#2A2A33",
  text: "#EEEEF0", textMuted: "#9898A4", textDim: "#5C5C6A",
  accent: "#C8FF2E", accentDim: "rgba(200,255,46,0.12)", accentMed: "rgba(200,255,46,0.25)",
  coral: "#FF6B5E", blue: "#5EA8FF", teal: "#2ED8A3", amber: "#FFB845",
};
const font = "'DM Sans', sans-serif";
const mono = "'Space Mono', monospace";

function estimateBodyFat(sex, hIn, wLbs) {
  const h = parseFloat(hIn) || 0, w = parseFloat(wLbs) || 0;
  if (!h || !w) return null;
  const bmi = (w / (h * h)) * 703;
  return sex === "Female"
    ? Math.max(10, Math.min(45, Math.round(1.2 * bmi + 0.23 * 28 - 5.4)))
    : Math.max(5, Math.min(40, Math.round(1.2 * bmi + 0.23 * 28 - 16.2)));
}

const cardS = { background: T.surface, borderRadius: 16, border: `1px solid ${T.border}`, padding: 20 };
const inpS = { width: "100%", padding: "14px 16px", borderRadius: 12, background: T.surfaceAlt, border: `1px solid ${T.border}`, color: T.text, fontSize: 16, fontFamily: font, outline: "none", boxSizing: "border-box", WebkitAppearance: "none" };
const selS = { ...inpS, appearance: "none", cursor: "pointer", backgroundImage: `url("data:image/svg+xml,%3Csvg width='12' height='8' viewBox='0 0 12 8' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1.5L6 6.5L11 1.5' stroke='%239898A4' stroke-width='1.5' stroke-linecap='round' stroke-linejoin='round'/%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 14px center", paddingRight: 40 };
const btnP = { padding: "16px 32px", borderRadius: 14, border: "none", background: T.accent, color: T.bg, fontSize: 16, fontWeight: 600, fontFamily: font, cursor: "pointer", display: "inline-flex", alignItems: "center", justifyContent: "center", gap: 8, WebkitTapHighlightColor: "transparent", minHeight: 52 };
const btnSec = { ...btnP, background: "transparent", color: T.text, border: `1px solid ${T.border}` };
const lblS = { display: "block", fontSize: 12, fontWeight: 600, color: T.textMuted, marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.8 };
const pillS = { display: "inline-flex", padding: "4px 10px", borderRadius: 99, fontSize: 11, fontWeight: 500, background: T.accentDim, color: T.accent };

const weightData = [{ w: "W1", v: 185 }, { w: "W2", v: 184.2 }, { w: "W3", v: 183.5 }, { w: "W4", v: 183.8 }, { w: "W5", v: 182.6 }, { w: "W6", v: 181.9 }, { w: "W7", v: 181.2 }, { w: "W8", v: 180.5 }];
const prData = [{ m: "Oct", b: 185 }, { m: "Nov", b: 195 }, { m: "Dec", b: 200 }, { m: "Jan", b: 205 }, { m: "Feb", b: 215 }, { m: "Mar", b: 225 }];
const sampleExercises = [
  { name: "Barbell bench press", sets: 4, reps: "6-8", weight: 185, rest: 180 },
  { name: "Incline dumbbell press", sets: 3, reps: "8-10", weight: 70, rest: 120 },
  { name: "Overhead press", sets: 4, reps: "6-8", weight: 115, rest: 150 },
  { name: "Cable lateral raises", sets: 3, reps: "12-15", weight: 20, rest: 60 },
  { name: "Tricep pushdowns", sets: 3, reps: "10-12", weight: 50, rest: 60 },
  { name: "Pec deck flyes", sets: 3, reps: "12-15", weight: 130, rest: 60 },
];
const sampleMeals = [
  { type: "Breakfast", time: "7:30 AM", cal: 620, items: ["4 eggs scrambled", "Oatmeal w/ berries", "Coffee"] },
  { type: "Lunch", time: "12:00 PM", cal: 710, items: ["8oz chicken breast", "Brown rice", "Mixed greens"] },
  { type: "Snack", time: "3:30 PM", cal: 380, items: ["Protein shake", "Banana + PB"] },
  { type: "Dinner", time: "7:00 PM", cal: 690, items: ["8oz salmon", "Sweet potato", "Broccoli"] },
];
const weekPlan = [{ d: "Mon", t: "Push", c: T.accent }, { d: "Tue", t: "Pull", c: T.blue }, { d: "Wed", t: "Legs", c: T.coral }, { d: "Thu", t: "Rest", c: T.textDim }, { d: "Fri", t: "Push", c: T.accent }, { d: "Sat", t: "Pull", c: T.blue }, { d: "Sun", t: "Rest", c: T.textDim }];
const qSteps = [
  { title: "The basics", sub: "We'll calculate your caloric needs from this." },
  { title: "What's the goal?", sub: "This drives your program, nutrition, and tracking." },
  { title: "Training background", sub: "Helps us set the right volume and intensity." },
  { title: "Current PRs", sub: "Your best recent lifts. Leave blank if untested." },
  { title: "Nutrition preferences", sub: "We'll build meals around your lifestyle." },
];

function FadeIn({ children, delay = 0, style = {} }) {
  const [v, sv] = useState(false);
  useEffect(() => { const t = setTimeout(() => sv(true), delay); return () => clearTimeout(t); }, [delay]);
  return <div style={{ opacity: v ? 1 : 0, transform: v ? "translateY(0)" : "translateY(12px)", transition: "all 0.4s cubic-bezier(0.16,1,0.3,1)", ...style }}>{children}</div>;
}

function Logo({ size = 28 }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
      <div style={{ width: size, height: size, borderRadius: 7, background: `linear-gradient(135deg, ${T.accent}, ${T.teal})`, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: mono, fontWeight: 700, fontSize: size * 0.5, color: T.bg }}>F</div>
      <span style={{ fontFamily: font, fontWeight: 700, fontSize: size * 0.65, color: T.text, letterSpacing: -0.5 }}>FitForge</span>
    </div>
  );
}

function Chart({ data, getVal, color, h = 80 }) {
  const w = 300, pad = 6, vals = data.map(getVal), mn = Math.min(...vals), mx = Math.max(...vals), rng = mx - mn || 1;
  const pts = vals.map((v, i) => ({ x: pad + (i / (vals.length - 1)) * (w - pad * 2), y: pad + (1 - (v - mn) / rng) * (h - pad * 2) }));
  const line = pts.map(p => `${p.x},${p.y}`).join(" ");
  const gid = `g${Math.random().toString(36).slice(2, 8)}`;
  return (
    <svg width="100%" viewBox={`0 0 ${w} ${h}`} style={{ display: "block" }}>
      <defs><linearGradient id={gid} x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor={color} stopOpacity="0.2" /><stop offset="100%" stopColor={color} stopOpacity="0" /></linearGradient></defs>
      <path d={`M${pts[0].x},${pts[0].y} ${line} L${pts[pts.length - 1].x},${h} L${pts[0].x},${h} Z`} fill={`url(#${gid})`} />
      <polyline points={line} fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      {pts.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="3" fill={color} />)}
    </svg>
  );
}

function Stat({ label, value, sub, color = T.accent }) {
  return (
    <div style={{ ...cardS, flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 10, color: T.textMuted, fontWeight: 600, textTransform: "uppercase", letterSpacing: 1, marginBottom: 6 }}>{label}</div>
      <div style={{ fontSize: 22, fontWeight: 700, fontFamily: mono, color, lineHeight: 1.1 }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: T.textMuted, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}

function Opt({ selected, label, desc, onClick }) {
  return (
    <button onClick={onClick} style={{ width: "100%", textAlign: "left", padding: "16px 18px", borderRadius: 14, background: selected ? T.accentDim : T.surfaceAlt, border: `1.5px solid ${selected ? T.accent : T.border}`, color: T.text, cursor: "pointer", fontFamily: font, WebkitTapHighlightColor: "transparent", transition: "all .15s" }}>
      <div style={{ fontSize: 15, fontWeight: 600, color: selected ? T.accent : T.text }}>{label}</div>
      {desc && <div style={{ fontSize: 13, color: T.textMuted, marginTop: 3 }}>{desc}</div>}
    </button>
  );
}

function BottomNav({ tab, setTab }) {
  const items = [
    { id: "dashboard", label: "Home", d: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-4 0h4" },
    { id: "workout", label: "Train", d: "M6 5v14M18 5v14M6 12h12M2 8h4M18 8h4M2 16h4M18 16h4" },
    { id: "nutrition", label: "Eat", d: "M12 3v18m0-18c-4 0-8 3-8 8h8m0-8c4 0 8 3 8 8h-8" },
    { id: "progress", label: "Stats", d: "M3 20h18M5 17v-7M9 17V6M13 17v-4M17 17V8M21 17v-6" },
  ];
  return (
    <div style={{ position: "fixed", bottom: 0, left: 0, right: 0, zIndex: 50, background: T.bg, borderTop: `1px solid ${T.border}`, paddingBottom: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-around", padding: "8px 0 4px" }}>
        {items.map(it => (
          <button key={it.id} onClick={() => setTab(it.id)} style={{ background: "none", border: "none", cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", gap: 2, padding: "6px 16px", WebkitTapHighlightColor: "transparent" }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={tab === it.id ? T.accent : T.textDim} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d={it.d} /></svg>
            <span style={{ fontSize: 10, fontWeight: 600, color: tab === it.id ? T.accent : T.textDim }}>{it.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ── Login ── */
function LoginScreen({ onLogin }) {
  return (
    <div style={{ minHeight: "100vh", background: T.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: font, position: "relative", overflow: "hidden", padding: "24px 20px" }}>
      <div style={{ position: "absolute", inset: 0, opacity: 0.03, backgroundImage: `linear-gradient(${T.text} 1px, transparent 1px), linear-gradient(90deg, ${T.text} 1px, transparent 1px)`, backgroundSize: "60px 60px" }} />
      <div style={{ position: "absolute", top: "-30%", left: "50%", transform: "translateX(-50%)", width: 500, height: 500, borderRadius: "50%", background: `radial-gradient(circle, ${T.accentDim} 0%, transparent 70%)`, filter: "blur(60px)", pointerEvents: "none" }} />
      <FadeIn style={{ textAlign: "center", maxWidth: 400, width: "100%", position: "relative", zIndex: 1 }}>
        <div style={{ display: "flex", justifyContent: "center", marginBottom: 32 }}><Logo size={34} /></div>
        <h1 style={{ fontSize: "clamp(32px, 8vw, 42px)", fontWeight: 700, color: T.text, lineHeight: 1.12, margin: 0, letterSpacing: -1.5 }}>
          Your AI-powered<br /><span style={{ color: T.accent }}>fitness engine</span>
        </h1>
        <p style={{ color: T.textMuted, fontSize: 16, lineHeight: 1.6, marginTop: 16, marginBottom: 0 }}>Personalized workouts, nutrition, and adaptive coaching that evolves with you.</p>
        <button onClick={onLogin} style={{ ...btnP, width: "100%", padding: "16px 32px", background: T.text, color: T.bg, borderRadius: 14, fontSize: 16, marginTop: 40 }}>
          <svg width="20" height="20" viewBox="0 0 48 48"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z" /><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z" /><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z" /><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z" /></svg>
          Continue with Google
        </button>
        <div style={{ display: "flex", gap: 20, justifyContent: "center", marginTop: 44, flexWrap: "wrap" }}>
          {["AI workouts", "Smart nutrition", "Progress tracking"].map((t, i) => (
            <FadeIn key={t} delay={300 + i * 150}><span style={{ fontSize: 12, color: T.textDim, fontWeight: 500 }}><span style={{ color: T.accent, marginRight: 6 }}>{"\u25CF"}</span>{t}</span></FadeIn>
          ))}
        </div>
      </FadeIn>
    </div>
  );
}

/* ── Questionnaire ── */
function Questionnaire({ onComplete }) {
  const [step, setStep] = useState(0);
  const [d, setD] = useState({ bf_mode: "unknown" });
  const [anim, setAnim] = useState(false);
  const s = (k, v) => setD(p => ({ ...p, [k]: v }));
  const go = dir => { setAnim(true); setTimeout(() => { setStep(n => n + dir); setAnim(false); }, 250); };
  const hIn = (parseInt(d.height_ft) || 0) * 12 + (parseInt(d.height_in) || 0);
  const est = estimateBodyFat(d.sex, hIn, d.weight);
  const cur = qSteps[step];
  const prog = ((step + 1) / qSteps.length) * 100;

  const renderBasics = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
        <div><label style={lblS}>Age</label><input type="number" inputMode="numeric" placeholder="28" value={d.age || ""} onChange={e => s("age", e.target.value)} style={inpS} /></div>
        <div><label style={lblS}>Sex</label><select value={d.sex || ""} onChange={e => s("sex", e.target.value)} style={selS}><option value="">Select</option><option value="Male">Male</option><option value="Female">Female</option><option value="Other">Other</option></select></div>
      </div>
      <div>
        <label style={lblS}>Height</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div style={{ position: "relative" }}><input type="number" inputMode="numeric" placeholder="5" value={d.height_ft || ""} onChange={e => s("height_ft", e.target.value)} style={inpS} /><span style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: T.textDim, pointerEvents: "none" }}>ft</span></div>
          <div style={{ position: "relative" }}><input type="number" inputMode="numeric" placeholder="10" value={d.height_in || ""} onChange={e => s("height_in", e.target.value)} style={inpS} /><span style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: T.textDim, pointerEvents: "none" }}>in</span></div>
        </div>
      </div>
      <div><label style={lblS}>Weight (lbs)</label><input type="number" inputMode="numeric" placeholder="185" value={d.weight || ""} onChange={e => s("weight", e.target.value)} style={inpS} /></div>
      <div>
        <label style={lblS}>Body fat %</label>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 10 }}>
          <button onClick={() => s("bf_mode", "known")} style={{ padding: 14, borderRadius: 12, background: d.bf_mode === "known" ? T.accentDim : T.surfaceAlt, border: `1.5px solid ${d.bf_mode === "known" ? T.accent : T.border}`, color: d.bf_mode === "known" ? T.accent : T.textMuted, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: font, WebkitTapHighlightColor: "transparent", minHeight: 48 }}>I know it</button>
          <button onClick={() => s("bf_mode", "unknown")} style={{ padding: 14, borderRadius: 12, background: d.bf_mode === "unknown" ? T.accentDim : T.surfaceAlt, border: `1.5px solid ${d.bf_mode === "unknown" ? T.accent : T.border}`, color: d.bf_mode === "unknown" ? T.accent : T.textMuted, fontSize: 14, fontWeight: 600, cursor: "pointer", fontFamily: font, WebkitTapHighlightColor: "transparent", minHeight: 48 }}>Estimate for me</button>
        </div>
        {d.bf_mode === "known" && <div style={{ position: "relative" }}><input type="number" inputMode="decimal" placeholder="18" value={d.body_fat || ""} onChange={e => s("body_fat", e.target.value)} style={inpS} /><span style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", fontSize: 14, color: T.textDim, pointerEvents: "none" }}>%</span></div>}
        {d.bf_mode === "unknown" && hIn > 0 && d.weight && <div style={{ padding: "16px 18px", borderRadius: 14, background: T.accentDim, border: "1px solid rgba(200,255,46,0.2)" }}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><span style={{ fontSize: 14, color: T.textMuted }}>Estimated body fat</span><span style={{ fontSize: 22, fontWeight: 700, fontFamily: mono, color: T.accent }}>~{est}%</span></div><p style={{ fontSize: 12, color: T.textDim, marginTop: 8, lineHeight: 1.5, marginBottom: 0 }}>BMI-based estimate. AI will refine as you log progress.</p></div>}
        {d.bf_mode === "unknown" && (hIn === 0 || !d.weight) && <p style={{ fontSize: 13, color: T.textDim, padding: "8px 0" }}>Fill in height and weight above to get an estimate.</p>}
      </div>
    </div>
  );

  const renderGoals = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {[{ v: "Bulk up", d: "Caloric surplus + progressive overload" }, { v: "Lean down", d: "Caloric deficit + maintain strength" }, { v: "Recomp", d: "Lose fat & build muscle simultaneously" }, { v: "Maintain", d: "Stay where you are, refine performance" }, { v: "Strength", d: "Maximize 1RM on compound lifts" }, { v: "General fitness", d: "Health, mobility, endurance" }].map(g => <Opt key={g.v} label={g.v} desc={g.d} selected={d.goal === g.v} onClick={() => s("goal", g.v)} />)}
      {(d.goal === "Bulk up" || d.goal === "Lean down") && <div style={{ marginTop: 8 }}><label style={lblS}>Target weight (lbs)</label><input type="number" inputMode="numeric" placeholder="175" value={d.target_weight || ""} onChange={e => s("target_weight", e.target.value)} style={inpS} /></div>}
      <div style={{ marginTop: 8 }}><label style={lblS}>Timeline</label><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>{["3 mo", "6 mo", "12 mo", "No rush"].map(t => <button key={t} onClick={() => s("timeline", t)} style={{ padding: "14px 4px", borderRadius: 12, background: d.timeline === t ? T.accentDim : T.surfaceAlt, border: `1.5px solid ${d.timeline === t ? T.accent : T.border}`, color: d.timeline === t ? T.accent : T.textMuted, fontSize: 12, fontWeight: 600, cursor: "pointer", fontFamily: font, WebkitTapHighlightColor: "transparent", minHeight: 48 }}>{t}</button>)}</div></div>
    </div>
  );

  const renderExp = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
      <div><label style={lblS}>Experience</label><div style={{ display: "flex", flexDirection: "column", gap: 8 }}>{[{ v: "Beginner", d: "< 1 year" }, { v: "Intermediate", d: "1-3 years" }, { v: "Advanced", d: "3+ years" }, { v: "Returning", d: "After a break" }].map(e => <Opt key={e.v} label={e.v} desc={e.d} selected={d.experience === e.v} onClick={() => s("experience", e.v)} />)}</div></div>
      <div><label style={lblS}>Days per week</label><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr 1fr", gap: 8 }}>{["3", "4", "5", "6"].map(n => <button key={n} onClick={() => s("days", n)} style={{ padding: 14, borderRadius: 12, fontSize: 20, fontWeight: 700, background: d.days === n ? T.accentDim : T.surfaceAlt, border: `1.5px solid ${d.days === n ? T.accent : T.border}`, color: d.days === n ? T.accent : T.textMuted, cursor: "pointer", fontFamily: mono, minHeight: 52, WebkitTapHighlightColor: "transparent" }}>{n}</button>)}</div></div>
      <div><label style={lblS}>Equipment</label><select value={d.equipment || ""} onChange={e => s("equipment", e.target.value)} style={selS}><option value="">Select...</option><option>Full gym</option><option>Home gym</option><option>Dumbbells only</option><option>Bodyweight</option></select></div>
      <div><label style={lblS}>Injuries (optional)</label><textarea placeholder="e.g. Bad shoulder, lower back..." value={d.injuries || ""} onChange={e => s("injuries", e.target.value)} style={{ ...inpS, minHeight: 80, resize: "vertical" }} /></div>
    </div>
  );

  const renderPRs = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
      {[{ k: "pr_bench", l: "Bench press" }, { k: "pr_squat", l: "Squat" }, { k: "pr_deadlift", l: "Deadlift" }, { k: "pr_ohp", l: "OHP" }, { k: "pr_row", l: "Barbell row" }].map(pr => (
        <div key={pr.k} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: T.surfaceAlt, borderRadius: 14, border: `1px solid ${T.border}` }}>
          <span style={{ fontSize: 14, flex: 1, fontWeight: 500, color: T.text }}>{pr.l}</span>
          <div style={{ position: "relative", width: 110 }}><input type="number" inputMode="numeric" placeholder="\u2014" value={d[pr.k] || ""} onChange={e => s(pr.k, e.target.value)} style={{ ...inpS, textAlign: "center", padding: "12px 36px 12px 12px", fontFamily: mono, fontWeight: 600 }} /><span style={{ position: "absolute", right: 12, top: "50%", transform: "translateY(-50%)", fontSize: 12, color: T.textDim, pointerEvents: "none" }}>lbs</span></div>
        </div>
      ))}
      <p style={{ fontSize: 13, color: T.textDim, lineHeight: 1.5, marginTop: 4 }}>Leave blank if untested.</p>
    </div>
  );

  const renderNut = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <div><label style={lblS}>Diet</label><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>{["No restrictions", "Vegetarian", "Vegan", "Keto", "Paleo", "Mediterranean"].map(x => <Opt key={x} label={x} selected={d.diet === x} onClick={() => s("diet", x)} />)}</div></div>
      <div><label style={lblS}>Allergies</label><input type="text" placeholder="e.g. Dairy, shellfish..." value={d.allergies || ""} onChange={e => s("allergies", e.target.value)} style={inpS} /></div>
      <div><label style={lblS}>Meals per day</label><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 8 }}>{["3", "4", "5"].map(m => <button key={m} onClick={() => s("mealCount", m)} style={{ padding: 14, borderRadius: 12, fontSize: 20, fontWeight: 700, background: d.mealCount === m ? T.accentDim : T.surfaceAlt, border: `1.5px solid ${d.mealCount === m ? T.accent : T.border}`, color: d.mealCount === m ? T.accent : T.textMuted, cursor: "pointer", fontFamily: mono, minHeight: 52, WebkitTapHighlightColor: "transparent" }}>{m}</button>)}</div></div>
    </div>
  );

  const renderers = [renderBasics, renderGoals, renderExp, renderPRs, renderNut];

  return (
    <div style={{ minHeight: "100vh", background: T.bg, fontFamily: font }}>
      <div style={{ padding: "16px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${T.border}` }}><Logo size={22} /><span style={{ fontSize: 13, color: T.textMuted, fontFamily: mono }}>{step + 1}/{qSteps.length}</span></div>
      <div style={{ height: 3, background: T.surfaceAlt }}><div style={{ height: "100%", width: `${prog}%`, background: T.accent, transition: "width .5s cubic-bezier(.16,1,.3,1)" }} /></div>
      <div style={{ maxWidth: 540, margin: "0 auto", padding: "28px 20px 140px" }}>
        <div style={{ opacity: anim ? 0 : 1, transform: anim ? "translateX(24px)" : "translateX(0)", transition: "all .25s cubic-bezier(.16,1,.3,1)" }}>
          <div style={{ marginBottom: 24 }}><h2 style={{ fontSize: "clamp(24px, 6vw, 28px)", fontWeight: 700, color: T.text, margin: 0 }}>{cur.title}</h2><p style={{ color: T.textMuted, fontSize: 15, lineHeight: 1.5, marginTop: 6, marginBottom: 0 }}>{cur.sub}</p></div>
          {renderers[step]()}
        </div>
        <div style={{ display: "flex", gap: 12, marginTop: 32 }}>
          {step > 0 && <button onClick={() => go(-1)} style={{ ...btnSec, flex: 1 }}>Back</button>}
          <button onClick={() => step < qSteps.length - 1 ? go(1) : onComplete(d)} style={{ ...btnP, flex: 1 }}>{step === qSteps.length - 1 ? "Generate my plan" : "Continue"}</button>
        </div>
      </div>
    </div>
  );
}

/* ── Loading ── */
function Loading({ onDone }) {
  const [p, setP] = useState(0);
  const msgs = ["Analyzing profile...", "Calculating targets...", "Designing split...", "Building meals...", "Finalizing..."];
  useEffect(() => { const iv = setInterval(() => { setP(v => { if (v >= 100) { clearInterval(iv); setTimeout(onDone, 400); return 100; } return v + 1.2; }); }, 40); return () => clearInterval(iv); }, []);
  return (
    <div style={{ minHeight: "100vh", background: T.bg, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: font, padding: 24 }}>
      <div style={{ textAlign: "center", maxWidth: 320, width: "100%" }}>
        <div style={{ width: 64, height: 64, margin: "0 auto 32px", borderRadius: "50%", border: `3px solid ${T.surfaceAlt}`, borderTopColor: T.accent, animation: "spin 1s linear infinite" }} />
        <div style={{ fontSize: 20, fontWeight: 700, color: T.text, marginBottom: 10 }}>Building your program</div>
        <div style={{ fontSize: 14, color: T.accent, marginBottom: 28, fontFamily: mono, minHeight: 22 }}>{msgs[Math.min(Math.floor(p / 22), 4)]}</div>
        <div style={{ height: 4, background: T.surfaceAlt, borderRadius: 4, overflow: "hidden" }}><div style={{ height: "100%", width: `${Math.min(p, 100)}%`, background: `linear-gradient(90deg, ${T.accent}, ${T.teal})`, transition: "width .1s linear", borderRadius: 4 }} /></div>
      </div>
    </div>
  );
}

/* ── Dashboard ── */
function Dashboard() {
  const [tab, setTab] = useState("dashboard");
  const [logged, setLogged] = useState({});
  const [openEx, setOpenEx] = useState(null);

  const renderHome = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
      <FadeIn><h2 style={{ fontSize: "clamp(22px, 6vw, 26px)", fontWeight: 700, color: T.text, margin: 0 }}>Good morning</h2><p style={{ color: T.textMuted, fontSize: 14, margin: "4px 0 0" }}>Week 8 · Push day today</p></FadeIn>
      <FadeIn delay={100}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}><Stat label="Weight" value="180.5" sub={"\u2193 4.5 lbs"} color={T.teal} /><Stat label="Streak" value="12" sub="days" color={T.amber} /><Stat label="This week" value="4/5" sub="workouts" color={T.accent} /><Stat label="Bench PR" value="225" sub={"\u2191 15 lbs"} color={T.coral} /></div></FadeIn>
      <FadeIn delay={200}><div style={cardS}><div style={{ fontSize: 13, fontWeight: 600, color: T.text, marginBottom: 12 }}>This week</div><div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: 6 }}>{weekPlan.map((w, i) => <button key={w.d} onClick={() => setTab("workout")} style={{ padding: "10px 2px", borderRadius: 10, textAlign: "center", background: i === 0 ? T.accentDim : T.surfaceAlt, border: i === 0 ? `1px solid ${T.accent}` : "1px solid transparent", cursor: "pointer", WebkitTapHighlightColor: "transparent" }}><div style={{ fontSize: 9, color: T.textDim, fontWeight: 600 }}>{w.d}</div><div style={{ fontSize: 10, fontWeight: 700, color: w.c, marginTop: 3 }}>{w.t}</div></button>)}</div></div></FadeIn>
      <FadeIn delay={300}><div style={cardS}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}><span style={{ fontSize: 13, fontWeight: 600, color: T.text }}>Weight trend</span><span style={pillS}>{"\u2193 4.5 lbs"}</span></div><Chart data={weightData} getVal={x => x.v} color={T.teal} h={90} /><div style={{ display: "flex", justifyContent: "space-between", marginTop: 6, padding: "0 4px" }}>{weightData.map(x => <span key={x.w} style={{ fontSize: 9, color: T.textDim }}>{x.w}</span>)}</div></div></FadeIn>
      <FadeIn delay={400}><div style={{ ...cardS, background: `linear-gradient(135deg, rgba(200,255,46,.05), rgba(46,216,163,.05))`, borderColor: T.accent }}><div style={{ fontSize: 13, fontWeight: 600, color: T.accent, marginBottom: 8 }}>AI insight</div><p style={{ fontSize: 14, color: T.textMuted, lineHeight: 1.7, margin: 0 }}>Bench progressing well but squat stalling. Consider adding a second leg day. Weekend calorie spikes suggest meal prepping Saturday.</p><button style={{ ...btnP, marginTop: 14, fontSize: 14, padding: "14px 20px", width: "100%" }}>Apply recommendations</button></div></FadeIn>
    </div>
  );

  const renderWorkout = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <FadeIn><h2 style={{ fontSize: "clamp(22px, 6vw, 26px)", fontWeight: 700, color: T.text, margin: 0 }}>Push day</h2><p style={{ color: T.textMuted, fontSize: 14, margin: "4px 0 0" }}>Chest & shoulders · 6 exercises · ~55 min</p></FadeIn>
      {sampleExercises.map((ex, eI) => {
        const cnt = Object.keys(logged).filter(k => k.startsWith(`${eI}-`) && logged[k]).length;
        const all = cnt === ex.sets;
        const open = openEx === eI;
        return (
          <FadeIn key={ex.name} delay={60 + eI * 50}>
            <div style={{ ...cardS, padding: 0, overflow: "hidden", borderColor: all ? T.accent : T.border }}>
              <button onClick={() => setOpenEx(open ? null : eI)} style={{ width: "100%", padding: "16px 18px", border: "none", background: "transparent", display: "flex", justifyContent: "space-between", alignItems: "center", cursor: "pointer", WebkitTapHighlightColor: "transparent", minHeight: 64 }}>
                <div style={{ textAlign: "left" }}><div style={{ fontSize: 15, fontWeight: 600, color: all ? T.accent : T.text }}>{ex.name}</div><div style={{ fontSize: 13, color: T.textMuted, marginTop: 2 }}>{ex.sets} x {ex.reps} @ {ex.weight} lbs</div></div>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}><span style={{ fontFamily: mono, fontSize: 13, color: all ? T.accent : T.textDim }}>{cnt}/{ex.sets}</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={T.textDim} strokeWidth="2" strokeLinecap="round" style={{ transform: open ? "rotate(180deg)" : "none", transition: "transform .2s" }}><path d="M6 9l6 6 6-6" /></svg></div>
              </button>
              {open && <div style={{ borderTop: `1px solid ${T.border}` }}><div style={{ padding: "10px 18px 6px", fontSize: 12, color: T.textDim }}>Rest: {ex.rest}s between sets</div><div style={{ display: "grid", gridTemplateColumns: `repeat(${ex.sets}, 1fr)` }}>{Array.from({ length: ex.sets }, (_, sI) => { const ck = logged[`${eI}-${sI}`]; return <button key={sI} onClick={() => setLogged(p => ({ ...p, [`${eI}-${sI}`]: !p[`${eI}-${sI}`] }))} style={{ padding: "16px 0", border: "none", borderRight: sI < ex.sets - 1 ? `1px solid ${T.border}` : "none", background: ck ? T.accentDim : "transparent", color: ck ? T.accent : T.textDim, fontSize: 14, fontWeight: 700, fontFamily: mono, cursor: "pointer", WebkitTapHighlightColor: "transparent", minHeight: 56 }}>{ck ? "\u2713" : `Set ${sI + 1}`}</button>; })}</div></div>}
            </div>
          </FadeIn>
        );
      })}
      <FadeIn delay={500}><button style={{ ...btnP, width: "100%" }} onClick={() => setTab("dashboard")}>Complete workout {"\u2713"}</button></FadeIn>
    </div>
  );

  const renderNutrition = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <FadeIn><h2 style={{ fontSize: "clamp(22px, 6vw, 26px)", fontWeight: 700, color: T.text, margin: 0 }}>Today{"'"}s nutrition</h2><p style={{ color: T.textMuted, fontSize: 14, margin: "4px 0 0" }}>2,500 cal target</p></FadeIn>
      <FadeIn delay={100}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>{[{ l: "Calories", v: "2,400", t: "2,500", p: 96, c: T.accent }, { l: "Protein", v: "192g", t: "200g", p: 96, c: T.coral }, { l: "Carbs", v: "268g", t: "280g", p: 96, c: T.blue }, { l: "Fat", v: "74g", t: "80g", p: 93, c: T.amber }].map(m => <div key={m.l} style={{ ...cardS, textAlign: "center" }}><div style={{ fontSize: 10, color: T.textMuted, textTransform: "uppercase", letterSpacing: 1, fontWeight: 600, marginBottom: 6 }}>{m.l}</div><div style={{ fontSize: 20, fontWeight: 700, fontFamily: mono, color: m.c }}>{m.v}</div><div style={{ fontSize: 11, color: T.textDim, marginTop: 2 }}>of {m.t}</div><div style={{ height: 3, background: T.surfaceAlt, borderRadius: 2, marginTop: 8, overflow: "hidden" }}><div style={{ height: "100%", width: `${m.p}%`, background: m.c, borderRadius: 2 }} /></div></div>)}</div></FadeIn>
      {sampleMeals.map((meal, i) => <FadeIn key={meal.type} delay={200 + i * 70}><div style={cardS}><div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}><div><span style={{ fontSize: 15, fontWeight: 600, color: T.text }}>{meal.type}</span><span style={{ fontSize: 12, color: T.textDim, marginLeft: 10 }}>{meal.time}</span></div><span style={{ fontFamily: mono, fontSize: 13, color: T.accent }}>{meal.cal}</span></div>{meal.items.map((item, j) => <div key={j} style={{ fontSize: 14, color: T.textMuted, padding: "6px 0 6px 12px", borderLeft: `2px solid ${T.border}` }}>{item}</div>)}</div></FadeIn>)}
    </div>
  );

  const renderProgress = () => (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      <FadeIn><h2 style={{ fontSize: "clamp(22px, 6vw, 26px)", fontWeight: 700, color: T.text, margin: 0 }}>Progress</h2><p style={{ color: T.textMuted, fontSize: 14, margin: "4px 0 0" }}>8 weeks in</p></FadeIn>
      <FadeIn delay={100}><div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}><Stat label="Lost" value="4.5" sub="lbs" color={T.teal} /><Stat label="Strength" value="+18%" sub="avg gain" color={T.accent} /><Stat label="Workouts" value="38" sub="of 40" color={T.amber} /><Stat label="Avg cals" value="2,480" sub="target 2,500" color={T.blue} /></div></FadeIn>
      <FadeIn delay={200}><div style={cardS}><div style={{ fontSize: 13, fontWeight: 600, color: T.text, marginBottom: 12 }}>Measurements</div>{[{ l: "Weight", s: "185", c: "180.5", d: -4.5, cl: T.teal }, { l: "Waist", s: "34.5", c: "33.0", d: -1.5, cl: T.teal }, { l: "Chest", s: "42", c: "42.5", d: 0.5, cl: T.accent }, { l: "Arms", s: "15", c: "15.5", d: 0.5, cl: T.accent }, { l: "BF%", s: "18", c: "15.5", d: -2.5, cl: T.teal }].map((m, i) => <div key={m.l} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "12px 14px", background: T.surfaceAlt, borderRadius: 10, marginTop: i ? 6 : 0, gap: 8 }}><span style={{ fontSize: 13, fontWeight: 500, color: T.text, minWidth: 48 }}>{m.l}</span><span style={{ fontSize: 12, color: T.textDim, fontFamily: mono }}>{m.s}</span><span style={{ fontSize: 11, color: T.textDim }}>{"\u2192"}</span><span style={{ fontSize: 13, fontWeight: 600, color: T.text, fontFamily: mono }}>{m.c}</span><span style={{ fontSize: 12, fontWeight: 700, fontFamily: mono, color: m.cl, minWidth: 40, textAlign: "right" }}>{m.d > 0 ? "+" : ""}{m.d}</span></div>)}</div></FadeIn>
      <FadeIn delay={300}><div style={cardS}><div style={{ fontSize: 13, fontWeight: 600, color: T.text, marginBottom: 12 }}>Weight trend</div><Chart data={weightData} getVal={x => x.v} color={T.teal} h={90} /></div></FadeIn>
    </div>
  );

  return (
    <div style={{ minHeight: "100vh", background: T.bg, fontFamily: font }}>
      <div style={{ padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${T.border}`, background: T.bg, position: "sticky", top: 0, zIndex: 10 }}><Logo size={22} /><div style={{ display: "flex", alignItems: "center", gap: 10 }}><span style={{ fontSize: 12, color: T.textMuted, fontFamily: mono }}>Week 8</span><div style={{ width: 30, height: 30, borderRadius: 8, background: T.accentDim, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, color: T.accent }}>J</div></div></div>
      <div style={{ maxWidth: 540, margin: "0 auto", padding: "20px 16px 100px" }}>
        {tab === "dashboard" && renderHome()}
        {tab === "workout" && renderWorkout()}
        {tab === "nutrition" && renderNutrition()}
        {tab === "progress" && renderProgress()}
      </div>
      <BottomNav tab={tab} setTab={setTab} />
    </div>
  );
}

/* ── App ── */
export default function App() {
  const [screen, setScreen] = useState("login");
  const [profile, setProfile] = useState(null);
  return (
    <div>

      <style>{`
        *{box-sizing:border-box;margin:0;padding:0;-webkit-font-smoothing:antialiased}
        body{background:${T.bg};overscroll-behavior:none}
        ::selection{background:${T.accentMed};color:${T.bg}}
        input[type="number"]::-webkit-inner-spin-button,input[type="number"]::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}
        input[type="number"]{-moz-appearance:textfield}
        select option{background:${T.surface};color:${T.text}}
        input:focus,select:focus,textarea:focus{border-color:${T.accent}!important;outline:none}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:${T.border};border-radius:2px}
        @keyframes spin{to{transform:rotate(360deg)}}
      `}</style>
      {screen === "login" && <LoginScreen onLogin={() => setScreen("questionnaire")} />}
      {screen === "questionnaire" && <Questionnaire onComplete={d => { setProfile(d); setScreen("loading"); }} />}
      {screen === "loading" && <Loading onDone={() => setScreen("dashboard")} />}
      {screen === "dashboard" && <Dashboard />}
    </div>
  );
}
