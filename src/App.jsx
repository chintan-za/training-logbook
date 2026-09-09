import { useState } from "react";
import { Baby, Activity, Dumbbell, Waves, ChevronLeft, ChevronRight, Check, Sun, Moon } from "lucide-react";

// ─── THEME ────────────────────────────────────────────────────────────────────
const dark = {
  bg: "#0b0d10", panel: "#13161d", panelHover: "#1a1e27", border: "#252932",
  text: "#edf0f5", dim: "#8a93a6", faint: "#555e70",
  teal: "#5eead4", tealDim: "#0f2e2a",
  blue: "#60a5fa", blueDim: "#111f35",
  orange: "#fb923c", orangeDim: "#2e1808",
  purple: "#c084fc", purpleDim: "#1e1030",
};
const light = {
  bg: "#f5f6f8", panel: "#ffffff", panelHover: "#f0f2f5", border: "#e2e5ea",
  text: "#111318", dim: "#4b5563", faint: "#9ca3af",
  teal: "#0d9488", tealDim: "#ccfbf1",
  blue: "#2563eb", blueDim: "#dbeafe",
  orange: "#ea580c", orangeDim: "#ffedd5",
  purple: "#9333ea", purpleDim: "#f3e8ff",
};
const serif = "Georgia, 'Iowan Old Style', serif";
const mono  = "'SF Mono', Menlo, Consolas, monospace";
const sans  = "'Helvetica Neue', Arial, sans-serif";

// ─── CARRY: DYNAMIC PROFILE GENERATOR ────────────────────────────────────────
// Age → typical weight lookup (midpoint of typical range)
const AGE_TO_WEIGHT = [
  { maxMonths: 3,  kg: 5  },
  { maxMonths: 6,  kg: 7  },
  { maxMonths: 9,  kg: 8.5},
  { maxMonths: 12, kg: 10 },
  { maxMonths: 18, kg: 11.5},
  { maxMonths: 24, kg: 13 },
  { maxMonths: 36, kg: 15 },
  { maxMonths: 48, kg: 18 },
  { maxMonths: 60, kg: 20 },
  { maxMonths: 72, kg: 22 },
  { maxMonths: 84, kg: 25 },
];

function ageToWeight(months) {
  for (const row of AGE_TO_WEIGHT) {
    if (months <= row.maxMonths) return row.kg;
  }
  return 25;
}

function weightToAge(kg) {
  // Return descriptive age string for a given weight
  if (kg <= 6)  return "0–3 months";
  if (kg <= 8)  return "3–9 months";
  if (kg <= 10) return "9–12 months";
  if (kg <= 12) return "1–1.5 years";
  if (kg <= 14) return "1.5–2 years";
  if (kg <= 16) return "2–3 years";
  if (kg <= 19) return "3–4 years";
  if (kg <= 22) return "4–6 years";
  return "6–7 years";
}

// Derive all training values from a single weight
function getCarryProfile(kg) {
  // Training weights: always 20-30% above child's weight to train ahead of curve
  const farmerW   = Math.round((kg * 1.1) / 2) * 2;       // per side, rounded to nearest 2kg
  const farmerWHeavy = Math.round((kg * 1.3) / 2) * 2;
  const chestCarryW  = Math.round(kg * 1.15 / 2) * 2;
  const overheadW    = Math.round((kg * 0.8) / 2) * 2;
  const deadliftW    = Math.round((kg * 2.5) / 5) * 5;     // bodyweight x2.5, rounded to 5kg

  // Carry duration targets based on weight
  const armsMin  = kg <= 10 ? "10+" : kg <= 14 ? "8+" : kg <= 18 ? "5–8" : "3–5";
  const shoulderMin = kg <= 10 ? "20+" : kg <= 14 ? "15+" : kg <= 18 ? "10+" : "8+";
  const nextWeight = kg + 3;

  // Phase training loads (always training ahead)
  const p1load = `${farmerW}–${farmerW + 2} kg`;
  const p2load = `${farmerW + 2}–${farmerWHeavy} kg`;
  const p3load = `${farmerWHeavy}–${farmerWHeavy + 3} kg`;

  // Carry type emphasis changes with weight
  const emphasisNote = kg <= 12
    ? "At this weight, arms carry is very manageable — use this phase to build the shoulder carry too, so both feel effortless as they grow."
    : kg <= 16
    ? "Arms carry is becoming a real endurance challenge at this weight. Shoulder carry is increasingly the go-to for longer outings."
    : kg <= 20
    ? "At this weight, shoulder carry is your primary mode for anything over a few minutes. Arms carry is a short-burst skill."
    : "At this weight, shoulder carry dominates. Arms carry for short distances only — grip and back endurance are the limiting factors.";

  const milestones = [
    {
      load: `${kg} kg (now)`,
      milestone: `Arms carry: ${armsMin} min. Shoulder carry: ${shoulderMin} min walk. Picking up from floor: effortless.`
    },
    {
      load: `${kg + 3} kg (next milestone)`,
      milestone: `Training now at ${farmerWHeavy} kg farmer's carry prepares you for this. Shoulder carry remains primary mode.`
    },
    {
      load: `${kg + 6} kg (longer term)`,
      milestone: `Deadlift training at ${deadliftW} kg now means ${kg + 6} kg will feel light to pick up. Shoulder carry: 8+ min.`
    },
    {
      load: `${kg + 10} kg (future goal)`,
      milestone: `The loaded carries and pull strength built in this plan mean ${kg + 10} kg carries will feel like ${kg} kg does today.`
    },
  ];

  const phases = [
    {
      name: "Phase 1 — Carry Ready", weeks: "Weeks 1–4", load: p1load,
      goal: `Build the specific muscles, positions, and endurance that carrying a ${kg} kg child demands. Training weights are set slightly above their current weight so you're always ahead of the curve.`,
      focus: [
        `Grip and forearm endurance — the first thing to fail in a long arms carry at ${kg} kg`,
        "Trapezius and upper back for shoulder carries — the shelf your child sits on",
        "Core bracing under load — what keeps your back safe when they squirm or reach suddenly",
      ],
      days: [
        {
          day: "Tuesday — Arms Carry Strength",
          note: "These exercises directly target the muscles that fatigue first when carrying in arms.",
          exercises: [
            { name: "Farmer's carry", sets: "4×40m", note: `${farmerW} kg each side. Walk tall, brace core. The single best carry-transfer exercise — mimics holding them in both arms.` },
            { name: "Bicep curl (slow tempo)", sets: "3×12", note: "3 seconds up, 3 seconds down. Slow tempo builds the endurance you need for sustained carries, not just peak strength." },
            { name: "Hammer curl", sets: "3×12", note: "Forearm and brachialis bias — grip endurance for long holds." },
            { name: "Dead hang", sets: "3×max", note: "Hang from a pull-up bar as long as possible. Tracks grip and shoulder stability week over week. This is your grip benchmark." },
            { name: "Plank", sets: "3×45s", note: `Core bracing — what stabilises your spine when your ${kg} kg child suddenly lurches sideways.` },
            { name: "Pallof press (cable or band)", sets: "3×10/side", note: "Anti-rotation core. Trains the stability needed when they reach out unexpectedly mid-carry." },
          ],
        },
        {
          day: "Thursday — Shoulder Carry Strength",
          note: `The shelf carry (child on shoulders) is primarily a trap and upper back challenge at ${kg} kg — not just balance.`,
          exercises: [
            { name: "Barbell or dumbbell shrug", sets: "4×15", note: `The trapezius is the exact muscle group your child sits on. ${kg} kg on your shoulders for 20 minutes requires serious trap endurance.` },
            { name: "Overhead carry", sets: "3×20m/arm", note: `${overheadW} kg held overhead, one arm at a time. Trains the shoulder stability and balance needed for the shelf carry.` },
            { name: "Face pull", sets: "3×15", note: "Rear deltoid and rotator cuff — counters the forward shoulder rounding that comes from always carrying in front of you." },
            { name: "Single-arm dumbbell row", sets: "3×10/side", note: "Upper back thickness. The stronger your back, the longer and more comfortably you carry." },
            { name: "Goblet squat", sets: "3×10", note: `Getting down to their level and standing back up — you do this 20+ times a day with a ${kg} kg child. Make it effortless.` },
            { name: "Hip hinge / Romanian deadlift", sets: "3×10", note: "Picking them up from the floor safely. The most injury-prone parent movement — nail the pattern now." },
          ],
        },
      ],
    },
    {
      name: "Phase 2 — Load Up", weeks: "Weeks 5–8", load: p2load,
      goal: `Increase load and duration. Children grow fast — training at ${farmerWHeavy} kg now means carrying them at ${nextWeight} kg will feel exactly like ${kg} kg does today.`,
      focus: [
        `Extend carry duration: hold ${farmerW + 2}+ kg for 5+ minutes continuously in training`,
        "Reduce pull-up assistance — the back strength needed for shoulder carry endurance comes from here",
        "Suitcase carries introduce the hip-carry demand (one-sided load, lateral core)",
      ],
      days: [
        {
          day: "Tuesday — Arms Carry Strength",
          note: "",
          exercises: [
            { name: "Farmer's carry", sets: "4×50m", note: `${farmerW + 2} kg each side — heavier than Phase 1, closer to their next milestone weight.` },
            { name: "Suitcase carry (one side only)", sets: "3×30m/side", note: `${farmerW} kg in one hand only. Trains anti-lateral-flexion — exactly what the hip carry demands from your obliques and QL.` },
            { name: "Alternating bicep curl", sets: "3×12/side", note: "" },
            { name: "Reverse curl", sets: "3×12", note: "Forearm extensors — often neglected, crucial for grip endurance over carries longer than 5 minutes." },
            { name: "Dead hang", sets: "3×max", note: "Track seconds from Phase 1. Improvement here is direct improvement in arms carry duration." },
            { name: "Side plank", sets: "3×40s/side", note: "The hip carry position loads your lateral core heavily — this is the direct training for it." },
            { name: "Hollow body hold", sets: "3×25s", note: "Locks in the neutral spine position you need under load. Also the foundation of advanced calisthenics." },
          ],
        },
        {
          day: "Thursday — Shoulder Carry Strength",
          note: "",
          exercises: [
            { name: "Trap bar deadlift or conventional deadlift", sets: "4×6", note: `${deadliftW} kg. The king of total carry strength — works every muscle involved in picking them up and holding them.` },
            { name: "Overhead press", sets: "3×8", note: `Pressing ${overheadW} kg overhead directly trains lifting them up to the shoulder carry position. Also builds the arms and shoulders for arm carries.` },
            { name: "Assisted pull-up or lat pulldown", sets: "3×8", note: "Upper back endurance for shoulder carries. Reduce assistance each week — you're building toward unassisted." },
            { name: "Dumbbell shrug with 2s hold", sets: "3×12", note: "Shrug to top and pause 2 seconds. Trains the sustained trap contraction of a 15-minute shoulder carry." },
            { name: "Bulgarian split squat", sets: "3×8/side", note: `Walking on uneven ground with ${kg} kg on your shoulders demands single-leg balance as much as raw strength.` },
            { name: "Hanging leg raise or cable crunch", sets: "3×15", note: "Weighted core — spine integrity under heavier and longer loads." },
          ],
        },
      ],
    },
    {
      name: "Phase 3 — Built to Carry", weeks: "Weeks 9–12", load: p3load,
      goal: `Duration and resilience. The goal: ${kg + 6} kg should feel like ${kg} kg did at the start. Long-hold carries in training now simulate real-world outings.`,
      focus: [
        `Timed chest carry walks build to 10+ minutes — the real-world standard for a longer outing at ${kg + 3}+ kg`,
        "Pull-ups at minimal assistance — the back/shoulder endurance here directly extends shoulder carry duration",
        "Heavier carries, more sets — training load now exceeds their current weight",
      ],
      days: [
        {
          day: "Tuesday — Arms Carry Strength",
          note: "",
          exercises: [
            { name: "Farmer's carry", sets: "5×40m", note: `${farmerWHeavy} kg each side — at or above their current weight. More sets than Phase 1 and 2.` },
            { name: "Timed chest carry walk", sets: "2×8 min", note: `Walk continuously for 8 minutes holding ${chestCarryW} kg to your chest (dumbbell or plate). The closest gym simulation of an arms carry.` },
            { name: "Zottman curl", sets: "3×10", note: "Supinated curl up, pronated lower — trains the entire forearm and bicep in one movement. Best single curl for carry endurance." },
            { name: "Dead hang", sets: "3×max", note: "Should be significantly longer than Week 1. This is your grip endurance benchmark." },
            { name: "Ab wheel rollout or hollow hold", sets: "3×10 or 3×35s", note: "" },
            { name: "Pallof press", sets: "3×12/side", note: "Heavier band or cable than Phase 1." },
          ],
        },
        {
          day: "Thursday — Shoulder Carry Strength",
          note: "",
          exercises: [
            { name: "Deadlift", sets: "4×5", note: `${Math.round(deadliftW * 1.1 / 5) * 5} kg — heavier than Phase 2. The base of everything. A strong deadlift is a strong parent.` },
            { name: "Pull-ups (minimal/no assistance)", sets: "4×max", note: `Every rep builds the back and shoulder endurance needed as they grow heavier. Aim for 3–5 unassisted by end of this phase.` },
            { name: "Overhead press", sets: "3×8", note: "" },
            { name: "Heavy overhead carry", sets: "3×20m", note: `Both dumbbells overhead (${overheadW} kg each), walk 20m. Awkward and unstable — exactly what it feels like to have them on your shoulders on uneven ground.` },
            { name: "Nordic hamstring curl or single-leg RDL", sets: "3×8", note: "Backs hold out longer when hamstrings and glutes are strong. Don't skip posterior chain work." },
            { name: "Weighted plank", sets: "3×50s", note: "Plate on back. Core stability under load — what keeps your spine neutral during a long shoulder carry." },
          ],
        },
      ],
    },
  ];

  const principles = [
    `At ${kg} kg now, they'll likely hit ${kg + 4} kg within the next year and ${kg + 8} kg within 2–3 years. Training at ${farmerWHeavy} kg now means future weight increases feel like maintenance, not a struggle to catch up with.`,
    emphasisNote,
    "The hip carry (on your hip/side, one arm hooked under their bottom) is hardest on the lateral core and obliques — the suitcase carry in this plan trains that directly.",
    `Grip is almost always the first thing to fail in a long arms carry. The dead hang progression and farmer's carries at ${farmerW}–${farmerWHeavy} kg target this more effectively than any grip isolation exercise.`,
    `Picking them up from the floor 20+ times a day is repeated low-load deadlifting. The goblet squat and hip hinge in this plan mean that movement never becomes an injury — it stays effortless.`,
  ];

  return { milestones, phases, principles, farmerW, farmerWHeavy, armsMin, shoulderMin };
}

// ─── DATA: HALF MARATHON ─────────────────────────────────────────────────────
const paceBands = [
  {
    label: "30–32 min parkrun", halfFinish: "~2:05–2:15", trainingPace: "5:30–6:00/km", longRunPace: "6:00–6:30/km",
    racePacing: [
      { segment: "0–5 km",     approach: "Settle in, resist going faster",                   pace: "5:50–6:10/km" },
      { segment: "5–15 km",    approach: "Your target band — hold steady",                    pace: "5:40–5:55/km" },
      { segment: "15–18 km",   approach: "Stay patient, walk hills if needed",                pace: "5:40–5:55/km" },
      { segment: "18–21.1 km", approach: "Finish strong if you paced the first 15 km right",  pace: "5:20–5:40/km" },
    ],
  },
  {
    label: "32–35 min parkrun", halfFinish: "~2:15–2:30", trainingPace: "6:00–6:30/km", longRunPace: "6:30–7:00/km",
    racePacing: [
      { segment: "0–5 km",     approach: "Settle in, resist going faster",                   pace: "6:20–6:40/km" },
      { segment: "5–15 km",    approach: "Your target band — hold steady",                    pace: "6:10–6:25/km" },
      { segment: "15–18 km",   approach: "Stay patient, walk hills if needed",                pace: "6:10–6:25/km" },
      { segment: "18–21.1 km", approach: "Finish strong if you paced the first 15 km right",  pace: "5:50–6:10/km" },
    ],
  },
  {
    label: "35–37 min parkrun", halfFinish: "~2:30–2:45", trainingPace: "6:30–7:00/km", longRunPace: "7:00–7:30/km",
    racePacing: [
      { segment: "0–5 km",     approach: "Settle in, resist going faster",                   pace: "6:50–7:10/km" },
      { segment: "5–15 km",    approach: "Your target band — hold steady",                    pace: "6:40–6:55/km" },
      { segment: "15–18 km",   approach: "Stay patient, walk hills if needed",                pace: "6:40–6:55/km" },
      { segment: "18–21.1 km", approach: "Finish strong if you paced the first 15 km right",  pace: "6:20–6:40/km" },
    ],
  },
  {
    label: "37–40 min parkrun", halfFinish: "~2:45–3:05", trainingPace: "7:00–7:30/km", longRunPace: "7:30–8:00/km",
    racePacing: [
      { segment: "0–5 km",     approach: "Settle in, resist going faster",                   pace: "7:20–7:45/km" },
      { segment: "5–15 km",    approach: "Your target band — hold steady",                    pace: "7:10–7:30/km" },
      { segment: "15–18 km",   approach: "Stay patient, walk hills if needed",                pace: "7:10–7:30/km" },
      { segment: "18–21.1 km", approach: "Finish strong if you paced the first 15 km right",  pace: "6:50–7:10/km" },
    ],
  },
];
const weekSchedule = [
  { day: "Mon", activity: "Rest",             note: "Full recovery day" },
  { day: "Tue", activity: "Gym + Treadmill",  note: "17 min @ easy pace → 2 min walk → 17 min, then strength block" },
  { day: "Wed", activity: "Easy run",         note: "30–45 min at comfortable conversational pace" },
  { day: "Thu", activity: "Gym + Treadmill",  note: "Same treadmill structure, then strength block" },
  { day: "Fri", activity: "Easy run",         note: "30–45 min at comfortable conversational pace" },
  { day: "Sat", activity: "Parkrun",          note: "Run or volunteer — treat as light effort either way" },
  { day: "Sun", activity: "Long run",         note: "Start at 10 km, build by ~1 km/week to 17–18 km peak" },
];
const runNotes = [
  "Run at RPE 5–6 throughout training — comfortable enough to hold a conversation. If you can't, slow down. The aerobic base built here is what carries you through the half.",
  "The long run on Sunday is the week's most important session. Everything else is support. If something has to give, protect the long run first.",
  "Walk breaks are strategy, not failure. A 60-second walk every 8–10 minutes keeps the effort truly aerobic and dramatically reduces injury risk for runners returning to volume.",
  "Your parkrun time is a useful guide, not a ceiling. Many runners find their half marathon feels easier than expected if they resist going out too fast in the first 5 km.",
  "Treadmill runs during the week use the 17-min/break/17-min structure — this is preserved and built upon, not replaced.",
];
const trainingWeeks = [
  { week: "Weeks 1–3",   longRun: "10–12 km", focus: "Reestablish easy running rhythm. No pace pressure." },
  { week: "Weeks 4–6",   longRun: "12–14 km", focus: "Add 1–2 km to the long run each week. Keep it easy." },
  { week: "Weeks 7–9",   longRun: "14–16 km", focus: "Start to feel comfortable at longer distances." },
  { week: "Weeks 10–11", longRun: "16–18 km", focus: "Peak long run. This is as far as you need to go before race day." },
  { week: "Week 12",     longRun: "10–12 km", focus: "Taper. Reduce volume, keep intensity. Trust your training." },
];

// ─── DATA: STRENGTH ───────────────────────────────────────────────────────────
const strengthPhases = [
  {
    name: "Phase 1 — Foundation", weeks: "Weeks 1–4",
    goal: "Rebuild baseline pushing and pulling strength. Learn the calisthenics positions. Core every session.",
    focus: ["Strict form over rep count — full range of motion every rep", "Machines to support what you can't yet do unassisted — reduce assistance every 2 weeks", "Push-up count as your weekly benchmark — track it"],
    days: [
      { day: "Tuesday — Push + Core", exercises: [
        { name: "Incline dumbbell press", sets: "3×10", note: "Chest size, shoulder-friendly angle" },
        { name: "Assisted dips", sets: "3×6–8", note: "Your dip progression — reduce assistance every 2 weeks" },
        { name: "Overhead shoulder press", sets: "3×10", note: "" },
        { name: "Tricep rope pushdown", sets: "3×12", note: "Keep elbows pinned" },
        { name: "Push-ups to failure", sets: "2×AMRAP", note: "Track this number every week" },
        { name: "Hanging knee raise", sets: "3×12", note: "Lower abs" },
        { name: "Plank", sets: "3×40s", note: "" },
      ]},
      { day: "Thursday — Pull + Core", exercises: [
        { name: "Lat pulldown", sets: "3×10", note: "Back width — builds toward pull-ups" },
        { name: "Assisted pull-ups", sets: "3×6–8", note: "The key lift — reduce assistance every 2 weeks" },
        { name: "Seated cable row", sets: "3×10", note: "Back thickness" },
        { name: "Bicep curl", sets: "3×12", note: "Slow on the way down — 3 seconds" },
        { name: "Cable crunch", sets: "3×15", note: "Weighted upper abs" },
        { name: "Russian twist", sets: "3×20 total", note: "Obliques" },
      ]},
    ],
  },
  {
    name: "Phase 2 — Build", weeks: "Weeks 5–8",
    goal: "Add load. Reduce assistance. Introduce harder bodyweight variations and L-sit attempts.",
    focus: ["Negative pull-ups (slow 3–5s lowering) — the fastest path to unassisted pull-ups", "L-sit hold attempts — even 5 seconds is a genuine Frank Medrano-style milestone", "Weighted carries now double as carry strength and calisthenics grip work"],
    days: [
      { day: "Tuesday — Push + Core", exercises: [
        { name: "Flat bench press", sets: "4×8", note: "Chest mass" },
        { name: "Dips (less assistance)", sets: "4×6–8", note: "" },
        { name: "Arnold press", sets: "3×10", note: "More shoulder range than standard press" },
        { name: "Skull crusher", sets: "3×10", note: "Triceps" },
        { name: "Decline push-up", sets: "3×AMRAP", note: "Harder push-up variant" },
        { name: "Hanging leg raise", sets: "3×10", note: "Full leg if knee raise now feels easy" },
        { name: "L-sit hold attempt", sets: "3×max", note: "On parallettes or floor. 5–10s is a real achievement early on." },
      ]},
      { day: "Thursday — Pull + Core", exercises: [
        { name: "Negative pull-ups", sets: "3×4–5", note: "Jump to the top, lower in 3–5s. Builds pull-up strength fast." },
        { name: "Lat pulldown (heavier)", sets: "3×8", note: "" },
        { name: "Single-arm dumbbell row", sets: "3×10/side", note: "" },
        { name: "Hammer curl", sets: "3×12", note: "" },
        { name: "Bicycle crunch", sets: "3×20 total", note: "" },
        { name: "Hollow body hold", sets: "3×25s", note: "The position behind a visible six-pack" },
      ]},
    ],
  },
  {
    name: "Phase 3 — Calisthenics Push", weeks: "Weeks 9–12",
    goal: "Unassisted pull-ups and dips. Skill progressions. Core definition emerging if diet is consistent.",
    focus: ["Target 1–3 unassisted pull-ups and dips by end of this phase", "Pike push-ups build toward handstand push-ups — the next major milestone", "Pistol squat box progressions — leg strength to match upper body"],
    days: [
      { day: "Tuesday — Push + Core + Legs", exercises: [
        { name: "Dips (minimal/no assistance)", sets: "4×5–8", note: "" },
        { name: "Push-ups (weighted if easy)", sets: "3×AMRAP", note: "" },
        { name: "Pike push-up", sets: "3×8", note: "Shoulder strength toward handstand push-up" },
        { name: "Box-assisted pistol squat", sets: "3×5/side", note: "Leg strength and balance" },
        { name: "Hollow body hold", sets: "3×30s", note: "" },
        { name: "Weighted Russian twist", sets: "3×20 total", note: "" },
      ]},
      { day: "Thursday — Pull + Core + Legs", exercises: [
        { name: "Pull-ups (minimal/no assistance)", sets: "4×3–6", note: "Every rep matters — this is the headline lift" },
        { name: "Chin-up variation", sets: "3×AMRAP", note: "More bicep bias" },
        { name: "Front lever attempt (tuck)", sets: "3×max hold", note: "Attempting it builds the core and lats needed — Medrano staple" },
        { name: "Bicep curl drop set", sets: "2 sets to failure", note: "" },
        { name: "Dragon flag (assisted) or hollow rock", sets: "3×8", note: "Advanced lower-ab move" },
        { name: "Side plank", sets: "3×40s/side", note: "" },
      ]},
    ],
  },
];
const strengthPrinciples = [
  "Bodyweight-to-strength ratio is the real goal — that's what makes pull-ups, dips, and eventually planche/front lever possible. Bigger numbers on a machine don't transfer the same way.",
  "Six-pack visibility is a diet outcome, not an exercise outcome. The core work here builds the muscle — body fat determines whether it shows. Winter training builds it; spring strips the cover.",
  "The carry strength plan and calisthenics plan share most of the same exercises (pull-ups, rows, carries, hollow holds). They're not competing — they're the same training viewed through two lenses.",
];

// ─── DATA: SWIMMING ───────────────────────────────────────────────────────────
const swimWeeks = [
  { week: "Weeks 1–2", target: "35–40 min total", sessions: "2×/week",
    structure: ["5 min easy warm-up — mix freestyle and breaststroke", "Main set: 4×(4 min swim, 1 min rest) — alternate stroke each rep", "5 min easy cool-down"],
    note: "The 1-min rests do the work — they let you accumulate pool time without stroke technique falling apart." },
  { week: "Weeks 3–4", target: "40–45 min total", sessions: "2×/week",
    structure: ["5 min warm-up", "Main set: 5×(5 min swim, 1 min rest), alternating stroke", "5 min cool-down"],
    note: "Start noticing breathing rhythm on freestyle. Bilateral breathing (every 3 strokes) helps you hold pace for longer." },
  { week: "Weeks 5–6", target: "45–50 min total", sessions: "2×/week",
    structure: ["5 min warm-up", "Main set: 4×(8 min swim, 45s rest), alternating stroke", "5 min cool-down"],
    note: "Rests get shorter relative to swim time — this is what builds toward continuous swimming." },
  { week: "Weeks 7–8", target: "50–55 min, one long continuous block", sessions: "2×/week",
    structure: ["5 min warm-up", "15 min continuous (switch stroke freely) + 5×(5 min, 30s rest)", "5 min cool-down"],
    note: "First real test of sustained time without a true rest. Expect it to feel harder than broken sets." },
  { week: "Weeks 9–10", target: "55–60 min, mostly continuous", sessions: "2×/week",
    structure: ["5 min warm-up", "25–30 min continuous — switch stroke freely when one tires", "Easy swimming to reach 60 min"],
    note: "Stroke-switching is your main recovery tool now. Freestyle to cover distance, breaststroke to bring heart rate down while still moving." },
];
const swimTips = [
  "Breaststroke is naturally lower cardiovascular load because of the glide phase — use it as built-in active recovery, not just a separate discipline.",
  "For freestyle endurance: longer, relaxed strokes beat fast turnover. Count strokes per length — fewer is usually better technique.",
  "Bilateral breathing (alternating sides every 3 strokes) keeps stroke mechanics more even over long swims.",
  "Shoulder fatigue or achiness means shift to more breaststroke that session — shoulder overuse is the most common injury when ramping up freestyle.",
  "On race weeks, it's fine to shorten the swim session rather than force both at full volume.",
];

// ─── SHARED UI ────────────────────────────────────────────────────────────────
function SHeader({ eyebrow, title, sub, accent, C }) {
  return (
    <div style={{ marginBottom: 26 }}>
      <div style={{ fontFamily: mono, fontSize: 11.5, letterSpacing: "0.13em", textTransform: "uppercase", color: accent, marginBottom: 10 }}>{eyebrow}</div>
      <h2 style={{ fontFamily: serif, fontSize: "clamp(24px, 5vw, 34px)", fontWeight: 600, color: C.text, lineHeight: 1.15, letterSpacing: "-0.01em", margin: "0 0 10px" }}>{title}</h2>
      {sub && <p style={{ color: C.dim, fontSize: 14.5, lineHeight: 1.65, maxWidth: 620, margin: 0 }}>{sub}</p>}
    </div>
  );
}
function Card({ children, style, C }) {
  return <div style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 14, padding: "20px 22px", ...style }}>{children}</div>;
}
function NoteList({ items, accent, C }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
      {items.map((item, i) => (
        <div key={i} style={{ display: "flex", gap: 12, fontSize: 14, lineHeight: 1.65, color: C.dim }}>
          <span style={{ color: accent, flexShrink: 0 }}>—</span><span>{item}</span>
        </div>
      ))}
    </div>
  );
}
function NavBtn({ onClick, disabled, children, C }) {
  return (
    <button onClick={onClick} disabled={disabled} style={{ background: C.panel, border: `1px solid ${C.border}`, borderRadius: 10, padding: "7px 9px", cursor: disabled ? "default" : "pointer", display: "flex", alignItems: "center", opacity: disabled ? 0.35 : 1 }}>
      {children}
    </button>
  );
}
function CRow({ name, sets, note, accent, checked, onToggle, C }) {
  return (
    <div onClick={onToggle} style={{ display: "flex", gap: 12, padding: "11px 0", borderBottom: `1px solid ${C.border}`, cursor: "pointer", alignItems: "flex-start" }}>
      <div style={{ width: 18, height: 18, borderRadius: 5, border: `1.5px solid ${checked ? accent : C.border}`, background: checked ? accent : "transparent", flexShrink: 0, marginTop: 2, display: "flex", alignItems: "center", justifyContent: "center" }}>
        {checked && <Check size={11} color={C.bg} strokeWidth={3} />}
      </div>
      <div style={{ flex: 1, opacity: checked ? 0.4 : 1 }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 10, alignItems: "baseline" }}>
          <span style={{ color: C.text, fontSize: 14.5, fontWeight: 500 }}>{name}</span>
          <span style={{ fontFamily: mono, fontSize: 12, color: accent, whiteSpace: "nowrap" }}>{sets}</span>
        </div>
        {note && <div style={{ color: C.faint, fontSize: 12.5, marginTop: 3, lineHeight: 1.55 }}>{note}</div>}
      </div>
    </div>
  );
}

function Slider({ label, value, min, max, step = 1, onChange, display, accent, C }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", marginBottom: 8 }}>
        <span style={{ color: C.dim, fontSize: 13 }}>{label}</span>
        <span style={{ color: accent, fontFamily: mono, fontSize: 16, fontWeight: 600 }}>{display}</span>
      </div>
      <input
        type="range" min={min} max={max} step={step} value={value}
        onChange={e => onChange(Number(e.target.value))}
        style={{ width: "100%", accentColor: accent, cursor: "pointer", height: 4 }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 4 }}>
        <span style={{ color: C.faint, fontSize: 11, fontFamily: mono }}>{min}{label.includes("kg") ? " kg" : " mo"}</span>
        <span style={{ color: C.faint, fontSize: 11, fontFamily: mono }}>{max}{label.includes("kg") ? " kg" : " mo"}</span>
      </div>
    </div>
  );
}

// ─── SECTIONS ────────────────────────────────────────────────────────────────
function CarrySection({ C, T }) {
  const t = T.carry;
  const [ageMonths, setAgeMonths] = useState(12);
  const [weightKg, setWeightKg] = useState(10);
  const [ageLinked, setAgeLinked] = useState(true); // when true, age drives weight
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [checked, setChecked] = useState({});

  // Age slider changes weight if linked
  const handleAgeChange = (months) => {
    setAgeMonths(months);
    if (ageLinked) setWeightKg(ageToWeight(months));
  };
  // Weight slider unlinks from age
  const handleWeightChange = (kg) => {
    setWeightKg(kg);
    setAgeLinked(false);
  };
  // Re-link age to weight
  const relink = () => {
    setAgeLinked(true);
    setWeightKg(ageToWeight(ageMonths));
  };

  const profile = getCarryProfile(weightKg);
  const phase = profile.phases[phaseIdx];
  const toggle = k => setChecked(c => ({ ...c, [k]: !c[k] }));

  const ageDisplay = ageMonths < 12
    ? `${ageMonths} months`
    : ageMonths === 12
    ? "1 year"
    : ageMonths < 24
    ? `${ageMonths} months`
    : `${(ageMonths / 12).toFixed(1).replace(".0", "")} years`;

  return (
    <div>
      <SHeader C={C} eyebrow="Chapter 01 — Carry Strong" title="Carry your child, now and as they grow."
        sub="Adjust your child's age and weight below — every exercise, training load, carry target, and explanation updates to match exactly where they are now."
        accent={t.accent} />

      {/* Child profile sliders */}
      <Card C={C} style={{ marginBottom: 14 }}>
        <h3 style={{ color: C.text, fontSize: 15, fontWeight: 600, marginBottom: 16 }}>Your child's profile</h3>
        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          <Slider
            label="Age" value={ageMonths} min={1} max={84} step={1}
            display={ageDisplay}
            onChange={handleAgeChange} accent={t.accent} C={C}
          />
          <div>
            <Slider
              label="Weight (kg)" value={weightKg} min={3} max={30} step={0.5}
              display={`${weightKg} kg`}
              onChange={handleWeightChange} accent={t.accent} C={C}
            />
            {!ageLinked && (
              <button onClick={relink} style={{ marginTop: 8, background: "transparent", border: `1px solid ${C.border}`, borderRadius: 8, padding: "4px 10px", fontSize: 12, color: C.faint, cursor: "pointer" }}>
                ↩ Reset weight to age estimate
              </button>
            )}
            {ageLinked && (
              <p style={{ marginTop: 6, fontSize: 12, color: C.faint }}>
                Estimated for age — drag to override
              </p>
            )}
          </div>
        </div>

        {/* Summary stats */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 20 }}>
          {[
            { label: "Arms carry target", value: `${profile.armsMin} min` },
            { label: "Shoulder carry target", value: `${profile.shoulderMin} min` },
            { label: "Farmer's carry weight", value: `${profile.farmerW} kg/side` },
            { label: "Training peak load", value: `${profile.farmerWHeavy} kg/side` },
          ].map((s, i) => (
            <div key={i} style={{ background: C.bg, borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ color: C.faint, fontSize: 11.5, marginBottom: 4 }}>{s.label}</div>
              <div style={{ color: t.accent, fontFamily: mono, fontSize: 15, fontWeight: 600 }}>{s.value}</div>
            </div>
          ))}
        </div>
      </Card>

      {/* Milestones */}
      <Card C={C} style={{ marginBottom: 14 }}>
        <h3 style={{ color: C.text, fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Progress milestones from here</h3>
        {profile.milestones.map((m, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "130px 1fr", gap: 14, padding: "10px 0", borderBottom: i < profile.milestones.length - 1 ? `1px solid ${C.border}` : "none", fontSize: 13.5 }}>
            <span style={{ color: t.accent, fontFamily: mono, fontWeight: 600 }}>{m.load}</span>
            <span style={{ color: C.dim, lineHeight: 1.5 }}>{m.milestone}</span>
          </div>
        ))}
      </Card>

      {/* Phase nav */}
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <NavBtn C={C} onClick={() => setPhaseIdx(i => Math.max(0, i - 1))} disabled={phaseIdx === 0}><ChevronLeft size={17} color={C.text} /></NavBtn>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: mono, fontSize: 11, color: t.accent, marginBottom: 3 }}>{phase.weeks} · Training load: {phase.load}</div>
          <div style={{ color: C.text, fontWeight: 600, fontSize: 16 }}>{phase.name}</div>
        </div>
        <NavBtn C={C} onClick={() => setPhaseIdx(i => Math.min(profile.phases.length - 1, i + 1))} disabled={phaseIdx === profile.phases.length - 1}><ChevronRight size={17} color={C.text} /></NavBtn>
      </div>

      <Card C={C} style={{ marginBottom: 14 }}>
        <p style={{ color: C.dim, fontSize: 14.5, lineHeight: 1.65, margin: "0 0 12px" }}>{phase.goal}</p>
        {phase.focus.map((f, i) => (
          <div key={i} style={{ display: "flex", gap: 10, fontSize: 13.5, color: C.faint, lineHeight: 1.5, marginBottom: 6 }}>
            <span style={{ color: t.accent }}>{i + 1}.</span><span>{f}</span>
          </div>
        ))}
      </Card>

      {phase.days.map((day, dIdx) => (
        <Card C={C} key={dIdx} style={{ marginBottom: 14 }}>
          <h3 style={{ color: t.accent, fontSize: 14.5, fontWeight: 600, marginBottom: 3 }}>{day.day}</h3>
          {day.note ? <p style={{ color: C.faint, fontSize: 12.5, marginBottom: 12, lineHeight: 1.5, fontStyle: "italic" }}>{day.note}</p> : <div style={{ height: 10 }} />}
          {day.exercises.map((ex, eIdx) => {
            const k = `c${phaseIdx}-${dIdx}-${eIdx}-${weightKg}`;
            return <CRow key={eIdx} C={C} {...ex} accent={t.accent} checked={!!checked[k]} onToggle={() => toggle(k)} />;
          })}
          <div style={{ height: 1 }} />
        </Card>
      ))}

      <Card C={C}>
        <h3 style={{ color: C.text, fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Why this approach</h3>
        <NoteList C={C} items={profile.principles} accent={t.accent} />
      </Card>
    </div>
  );
}

function RunSection({ C, T }) {
  const t = T.run;
  const [bandIdx, setBandIdx] = useState(1);
  const band = paceBands[bandIdx];
  return (
    <div>
      <SHeader C={C} eyebrow="Chapter 02 — Half Marathon" title="21.1 km. Finish strong, not fast."
        sub="A 12-week plan for runners with a parkrun time between 30 and 40 minutes. Pick your pace band — everything adjusts to your current fitness."
        accent={t.accent} />
      <Card C={C} style={{ marginBottom: 14 }}>
        <h3 style={{ color: C.text, fontSize: 15, fontWeight: 600, marginBottom: 4 }}>Your parkrun time</h3>
        <p style={{ color: C.faint, fontSize: 13, marginBottom: 14 }}>Select the range that matches your current parkrun — or where you expect to be when you start this plan.</p>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: 16 }}>
          {paceBands.map((b, i) => (
            <button key={i} onClick={() => setBandIdx(i)} style={{ padding: "8px 14px", borderRadius: 999, fontSize: 13, fontWeight: 500, cursor: "pointer", border: `1px solid ${i === bandIdx ? t.accent : C.border}`, background: i === bandIdx ? t.dim : "transparent", color: i === bandIdx ? t.accent : C.dim }}>{b.label}</button>
          ))}
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          {[{ label: "Estimated half finish", value: band.halfFinish }, { label: "Training run pace", value: band.trainingPace }, { label: "Long run pace", value: band.longRunPace }, { label: "Goal effort", value: "RPE 5–6 (conversational)" }].map((s, i) => (
            <div key={i} style={{ background: C.bg, borderRadius: 10, padding: "12px 14px" }}>
              <div style={{ color: C.faint, fontSize: 11.5, marginBottom: 4 }}>{s.label}</div>
              <div style={{ color: t.accent, fontFamily: mono, fontSize: 15, fontWeight: 600 }}>{s.value}</div>
            </div>
          ))}
        </div>
      </Card>
      <Card C={C} style={{ marginBottom: 14 }}>
        <h3 style={{ color: C.text, fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Race-day pacing — {band.label}</h3>
        {band.racePacing.map((p, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "95px 1fr 115px", gap: 12, padding: "9px 0", borderBottom: i < band.racePacing.length - 1 ? `1px solid ${C.border}` : "none", fontSize: 13.5, alignItems: "baseline" }}>
            <span style={{ color: t.accent, fontFamily: mono }}>{p.segment}</span>
            <span style={{ color: C.dim }}>{p.approach}</span>
            <span style={{ color: C.text, fontFamily: mono, textAlign: "right" }}>{p.pace}</span>
          </div>
        ))}
      </Card>
      <Card C={C} style={{ marginBottom: 14 }}>
        <h3 style={{ color: C.text, fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Weekly structure</h3>
        {weekSchedule.map((d, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "40px 1fr", gap: 14, padding: "9px 0", borderBottom: i < weekSchedule.length - 1 ? `1px solid ${C.border}` : "none", fontSize: 13.5 }}>
            <span style={{ color: t.accent, fontFamily: mono, fontWeight: 600 }}>{d.day}</span>
            <div><div style={{ color: C.text }}>{d.activity}</div><div style={{ color: C.faint, fontSize: 12, marginTop: 2 }}>{d.note}</div></div>
          </div>
        ))}
      </Card>
      <Card C={C} style={{ marginBottom: 14 }}>
        <h3 style={{ color: C.text, fontSize: 15, fontWeight: 600, marginBottom: 14 }}>12-week long run build</h3>
        {trainingWeeks.map((w, i) => (
          <div key={i} style={{ display: "grid", gridTemplateColumns: "100px 80px 1fr", gap: 12, padding: "9px 0", borderBottom: i < trainingWeeks.length - 1 ? `1px solid ${C.border}` : "none", fontSize: 13.5, alignItems: "baseline" }}>
            <span style={{ color: t.accent, fontFamily: mono }}>{w.week}</span>
            <span style={{ color: C.text, fontWeight: 500 }}>{w.longRun}</span>
            <span style={{ color: C.faint }}>{w.focus}</span>
          </div>
        ))}
      </Card>
      <Card C={C}><h3 style={{ color: C.text, fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Worth knowing</h3><NoteList C={C} items={runNotes} accent={t.accent} /></Card>
    </div>
  );
}

function StrengthSection({ C, T }) {
  const t = T.strength;
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [checked, setChecked] = useState({});
  const phase = strengthPhases[phaseIdx];
  const toggle = k => setChecked(c => ({ ...c, [k]: !c[k] }));
  return (
    <div>
      <SHeader C={C} eyebrow="Chapter 03 — Strength & Calisthenics" title="Arms, chest, pull-ups — and Frank Medrano by spring."
        sub="Folded into Tuesday/Thursday gym sessions after the run block. Bodyweight first; machines support what you can't yet do unassisted. Goal: unassisted pull-ups, dips, and real calisthenics skill work by end of winter."
        accent={t.accent} />
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
        <NavBtn C={C} onClick={() => setPhaseIdx(i => Math.max(0, i - 1))} disabled={phaseIdx === 0}><ChevronLeft size={17} color={C.text} /></NavBtn>
        <div style={{ textAlign: "center" }}>
          <div style={{ fontFamily: mono, fontSize: 11, color: t.accent, marginBottom: 3 }}>{phase.weeks}</div>
          <div style={{ color: C.text, fontWeight: 600, fontSize: 16 }}>{phase.name}</div>
        </div>
        <NavBtn C={C} onClick={() => setPhaseIdx(i => Math.min(strengthPhases.length - 1, i + 1))} disabled={phaseIdx === strengthPhases.length - 1}><ChevronRight size={17} color={C.text} /></NavBtn>
      </div>
      <Card C={C} style={{ marginBottom: 14 }}>
        <p style={{ color: C.dim, fontSize: 14.5, lineHeight: 1.65, margin: "0 0 12px" }}>{phase.goal}</p>
        {phase.focus.map((f, i) => (
          <div key={i} style={{ display: "flex", gap: 10, fontSize: 13.5, color: C.faint, lineHeight: 1.5, marginBottom: 6 }}>
            <span style={{ color: t.accent }}>{i + 1}.</span><span>{f}</span>
          </div>
        ))}
      </Card>
      {phase.days.map((day, dIdx) => (
        <Card C={C} key={dIdx} style={{ marginBottom: 14 }}>
          <h3 style={{ color: t.accent, fontSize: 14.5, fontWeight: 600, marginBottom: 12 }}>{day.day}</h3>
          {day.exercises.map((ex, eIdx) => {
            const k = `s${phaseIdx}-${dIdx}-${eIdx}`;
            return <CRow key={eIdx} C={C} {...ex} accent={t.accent} checked={!!checked[k]} onToggle={() => toggle(k)} />;
          })}
          <div style={{ height: 1 }} />
        </Card>
      ))}
      <Card C={C}><h3 style={{ color: C.text, fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Why this works</h3><NoteList C={C} items={strengthPrinciples} accent={t.accent} /></Card>
    </div>
  );
}

function SwimSection({ C, T }) {
  const t = T.swim;
  return (
    <div>
      <SHeader C={C} eyebrow="Chapter 04 — Swimming" title="30 minutes to 60, freestyle and breaststroke."
        sub="Endurance, not speed. Two sessions a week — Monday (currently free) plus one weekend slot. The goal is time in the water, not lap times."
        accent={t.accent} />
      <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 14 }}>
        {swimWeeks.map((w, i) => (
          <Card C={C} key={i}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 8, flexWrap: "wrap", gap: 6 }}>
              <span style={{ fontFamily: mono, fontSize: 11.5, color: t.accent }}>{w.week}</span>
              <span style={{ fontFamily: mono, fontSize: 11.5, color: C.faint }}>{w.sessions}</span>
            </div>
            <h3 style={{ color: C.text, fontSize: 15, fontWeight: 600, marginBottom: 10 }}>{w.target}</h3>
            {w.structure.map((s, j) => (
              <div key={j} style={{ display: "flex", gap: 10, fontSize: 13.5, color: C.dim, lineHeight: 1.5, marginBottom: 6 }}>
                <span style={{ color: t.accent, flexShrink: 0 }}>•</span><span>{s}</span>
              </div>
            ))}
            <p style={{ fontSize: 12.5, color: C.faint, lineHeight: 1.55, fontStyle: "italic", margin: "10px 0 0" }}>{w.note}</p>
          </Card>
        ))}
      </div>
      <Card C={C}><h3 style={{ color: C.text, fontSize: 15, fontWeight: 600, marginBottom: 14 }}>Endurance tips</h3><NoteList C={C} items={swimTips} accent={t.accent} /></Card>
    </div>
  );
}

// ─── APP ─────────────────────────────────────────────────────────────────────
const TABS = [
  { id: "carry",    label: "Carry Strong",            icon: Baby,     themeKey: "carry"    },
  { id: "run",      label: "Half Marathon",            icon: Activity, themeKey: "run"      },
  { id: "strength", label: "Strength & Calisthenics",  icon: Dumbbell, themeKey: "strength" },
  { id: "swim",     label: "Swimming",                 icon: Waves,    themeKey: "swim"     },
];
const SECTIONS = { carry: CarrySection, run: RunSection, strength: StrengthSection, swim: SwimSection };

export default function TrainingLogbook() {
  const [activeId, setActiveId] = useState("carry");
  const [isDark, setIsDark] = useState(true);
  const C = isDark ? dark : light;
  const T = {
    carry:    { accent: C.teal,   dim: C.tealDim   },
    run:      { accent: C.blue,   dim: C.blueDim   },
    strength: { accent: C.orange, dim: C.orangeDim },
    swim:     { accent: C.purple, dim: C.purpleDim },
  };
  const Comp = SECTIONS[activeId];

  return (
    <div style={{ background: C.bg, minHeight: "100vh", fontFamily: sans, color: C.text, transition: "background 0.2s, color 0.2s" }}>
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "30px 20px 0" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: "0.15em", textTransform: "uppercase", color: C.faint, marginBottom: 10 }}>Training Logbook</div>
            <h1 style={{ fontFamily: serif, fontSize: "clamp(26px, 6vw, 38px)", fontWeight: 600, letterSpacing: "-0.02em", lineHeight: 1.1, margin: "0 0 8px" }}>A parent's training plan.</h1>
            <p style={{ color: C.faint, fontSize: 14, lineHeight: 1.6, margin: "0 0 26px" }}>Carry your child as they grow · run half marathons · build calisthenics strength · swim for an hour</p>
          </div>
          <button onClick={() => setIsDark(d => !d)} style={{ marginTop: 4, flexShrink: 0, background: C.panel, border: `1px solid ${C.border}`, borderRadius: 999, padding: "8px 12px", display: "flex", alignItems: "center", gap: 6, cursor: "pointer", color: C.dim, fontSize: 13 }}>
            {isDark ? <Sun size={15} color={C.dim} /> : <Moon size={15} color={C.dim} />}
            <span style={{ fontFamily: mono, fontSize: 11.5 }}>{isDark ? "Light" : "Dark"}</span>
          </button>
        </div>
      </div>
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "0 20px", display: "flex", gap: 8, overflowX: "auto", paddingBottom: 16, borderBottom: `1px solid ${C.border}` }}>
        {TABS.map(tab => {
          const isActive = tab.id === activeId;
          const Icon = tab.icon;
          const t = T[tab.themeKey];
          return (
            <button key={tab.id} onClick={() => setActiveId(tab.id)} style={{ display: "flex", alignItems: "center", gap: 7, padding: "9px 15px", borderRadius: 999, border: `1px solid ${isActive ? t.accent : C.border}`, background: isActive ? t.dim : "transparent", color: isActive ? t.accent : C.dim, fontSize: 13, fontWeight: 500, whiteSpace: "nowrap", cursor: "pointer", flexShrink: 0, transition: "all 0.15s" }}>
              <Icon size={14} />{tab.label}
            </button>
          );
        })}
      </div>
      <div style={{ maxWidth: 700, margin: "0 auto", padding: "30px 20px 80px" }}>
        <Comp C={C} T={T} />
      </div>
    </div>
  );
}
