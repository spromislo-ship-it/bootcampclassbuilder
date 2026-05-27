const STATION_COUNT = 16;
const PEOPLE_PER_STATION = 2;
const ROUND_PLAN = [
  { label: "Rounds 1-2", repeats: 2, work: 40, rest: 15 },
  { label: "Final round", repeats: 1, work: 20, rest: 15 }
];

const CATEGORY_COLORS = {
  Cardio: "#3f6fa4",
  Lower: "#236f5a",
  Upper: "#74619c",
  Core: "#d9a526",
  Power: "#c8553d",
  Total: "#48756b",
  Mobility: "#6f7f75"
};

const FLOW_BY_FOCUS = {
  full: ["Cardio", "Lower", "Upper", "Core", "Power", "Cardio", "Lower", "Upper", "Core", "Power", "Lower", "Upper", "Cardio", "Core", "Total", "Power"],
  conditioning: ["Cardio", "Power", "Core", "Cardio", "Lower", "Power", "Upper", "Cardio", "Core", "Power", "Lower", "Cardio", "Upper", "Core", "Total", "Cardio"],
  strength: ["Lower", "Upper", "Lower", "Upper", "Core", "Lower", "Upper", "Total", "Lower", "Upper", "Core", "Power", "Lower", "Upper", "Total", "Core"],
  lower: ["Lower", "Cardio", "Lower", "Core", "Lower", "Power", "Lower", "Upper", "Lower", "Cardio", "Core", "Lower", "Power", "Lower", "Total", "Core"],
  upper: ["Upper", "Cardio", "Upper", "Core", "Upper", "Power", "Upper", "Lower", "Upper", "Cardio", "Core", "Upper", "Power", "Upper", "Total", "Core"],
  core: ["Core", "Cardio", "Core", "Lower", "Core", "Power", "Core", "Upper", "Core", "Cardio", "Lower", "Core", "Power", "Upper", "Core", "Total"],
  low: ["Lower", "Upper", "Core", "Cardio", "Lower", "Upper", "Core", "Total", "Lower", "Upper", "Core", "Cardio", "Mobility", "Lower", "Upper", "Core"]
};

const FLOW_NOTES = {
  full: "Alternates lower, upper, core, power, and conditioning so the room keeps moving without burying one muscle group.",
  conditioning: "Keeps the heart rate up with short strength touches so the final round still has pop.",
  strength: "Stacks more loaded lower and upper stations while preserving enough core and conditioning to keep the circuit moving.",
  lower: "Builds a lower-body bias with core and upper-body stations placed as active recovery.",
  upper: "Builds an upper-body bias with lower-body and core stations placed to keep shoulders fresh enough to work well.",
  core: "Uses core as the anchor while rotating in cardio, lower, and upper stations for a full-room bootcamp feel.",
  low: "Keeps impact lower while still giving the class a complete strength, cardio, and core session."
};

const EQUIPMENT_LIMITS = {
  skiErg: { label: "Ski ergs", remaining: 2 },
  battleRope: { label: "Battle ropes", remaining: 2 },
  bosu: { label: "BOSU balls", remaining: 4 },
  slamBall: { label: "Slam balls", weights: { "10": 2, "15": 2, "20": 2 } },
  medBall: { label: "Large med balls", weights: { "10": 2, "15": 2, "20": 2 } },
  dumbbell: { label: "Dumbbells", remaining: 60 },
  kettlebell: { label: "Kettlebells", weights: { "20": 2, "30": 2, "40": 2, "50": 2 } },
  floor: { label: "Floor space", remaining: 99 }
};

const MOVEMENTS = [
  {
    id: "ski-power-drive",
    name: "Ski erg power drive",
    category: "Cardio",
    focus: ["full", "conditioning", "upper", "low"],
    equipment: [{ type: "skiErg", count: 2 }],
    impact: "low",
    cue: "Hinge first, pull past the pockets, then reset tall.",
    easier: "Use a steady cadence instead of sprinting.",
    harder: "Push the final 10 seconds like a short sprint."
  },
  {
    id: "ski-squat-pull",
    name: "Ski erg squat pull",
    category: "Power",
    focus: ["full", "conditioning", "lower"],
    equipment: [{ type: "skiErg", count: 2 }],
    impact: "low",
    cue: "Drop hips with control, then stand and pull together.",
    easier: "Cut the squat depth and keep the pull smooth.",
    harder: "Drive each pull from a deeper squat."
  },
  {
    id: "rope-alt-waves",
    name: "Battle rope alternating waves",
    category: "Cardio",
    focus: ["full", "conditioning", "upper", "low"],
    equipment: [{ type: "battleRope", count: 2 }],
    impact: "low",
    cue: "Soft knees, ribs stacked, quick hands.",
    easier: "Use smaller waves and a slower rhythm.",
    harder: "Add a quarter squat hold."
  },
  {
    id: "rope-power-slams",
    name: "Battle rope power slams",
    category: "Power",
    focus: ["full", "conditioning", "upper"],
    equipment: [{ type: "battleRope", count: 2 }],
    impact: "moderate",
    cue: "Reach tall, snap down, and keep the chest proud.",
    easier: "Use one strong slam every two seconds.",
    harder: "Add a small hop into each slam."
  },
  {
    id: "rope-lateral-shuffle",
    name: "Rope waves with lateral shuffle",
    category: "Cardio",
    focus: ["full", "conditioning"],
    equipment: [{ type: "battleRope", count: 2 }],
    impact: "moderate",
    cue: "Keep waves alive while taking short lateral steps.",
    easier: "Step side to side without the shuffle.",
    harder: "Stay low and move faster."
  },
  {
    id: "bosu-squat",
    name: "BOSU bodyweight squat",
    category: "Lower",
    focus: ["full", "lower", "low", "strength"],
    equipment: [{ type: "bosu", count: 2 }],
    impact: "low",
    cue: "Own the balance before adding speed.",
    easier: "Squat beside the BOSU and tap one foot on top.",
    harder: "Add a three-second lower."
  },
  {
    id: "bosu-plank-tap",
    name: "BOSU plank shoulder taps",
    category: "Core",
    focus: ["full", "core", "upper", "low"],
    equipment: [{ type: "bosu", count: 2 }],
    impact: "low",
    cue: "Hands on the dome, feet wide, hips quiet.",
    easier: "Hold the plank without taps.",
    harder: "Bring feet closer together."
  },
  {
    id: "bosu-mountain-climber",
    name: "BOSU mountain climbers",
    category: "Cardio",
    focus: ["full", "conditioning", "core"],
    equipment: [{ type: "bosu", count: 2 }],
    impact: "moderate",
    cue: "Press through the dome and drive knees under the ribs.",
    easier: "Step the feet instead of running.",
    harder: "Run the knees faster with no hip bounce."
  },
  {
    id: "bosu-lunge-tap",
    name: "BOSU reverse lunge tap",
    category: "Lower",
    focus: ["full", "lower", "low"],
    equipment: [{ type: "bosu", count: 2 }],
    impact: "low",
    cue: "Front foot near the BOSU, back knee tracks straight down.",
    easier: "Remove the BOSU and alternate reverse lunges.",
    harder: "Add a knee drive at the top."
  },
  {
    id: "slam-overhead",
    name: "Overhead slam balls",
    category: "Power",
    focus: ["full", "conditioning", "upper"],
    equipment: [{ type: "slamBall", count: 2 }],
    impact: "moderate",
    cue: "Reach tall, slam between the feet, and squat to pick it up.",
    easier: "Use a lighter ball and reset between reps.",
    harder: "Move continuously with crisp pickups."
  },
  {
    id: "slam-rotational",
    name: "Rotational slam balls",
    category: "Core",
    focus: ["full", "core", "conditioning"],
    equipment: [{ type: "slamBall", count: 2 }],
    impact: "moderate",
    cue: "Pivot the feet and throw from the hips.",
    easier: "Use a half-speed side slam.",
    harder: "Alternate sides every rep with no pause."
  },
  {
    id: "slam-sprawl",
    name: "Slam ball sprawl",
    category: "Cardio",
    focus: ["full", "conditioning"],
    equipment: [{ type: "slamBall", count: 2 }],
    impact: "high",
    cue: "Slam, hands to the ball, step or jump back, then stand tall.",
    easier: "Step back one foot at a time.",
    harder: "Jump back and pop up quickly."
  },
  {
    id: "slam-squat-press",
    name: "Slam ball squat to press",
    category: "Lower",
    focus: ["full", "lower", "strength", "low"],
    equipment: [{ type: "slamBall", count: 2 }],
    impact: "low",
    cue: "Hold the ball tight, sit down, stand, and press overhead.",
    easier: "Skip the overhead press.",
    harder: "Pause at the bottom of each squat."
  },
  {
    id: "med-bear-squat",
    name: "Med ball bear-hug squat",
    category: "Lower",
    focus: ["full", "lower", "strength", "low"],
    equipment: [{ type: "medBall", count: 2 }],
    impact: "low",
    cue: "Squeeze the ball, knees track out, stand through the floor.",
    easier: "Use a lighter ball and box squat depth.",
    harder: "Add a slow three-count lower."
  },
  {
    id: "med-russian-twist",
    name: "Med ball seated twists",
    category: "Core",
    focus: ["full", "core", "low"],
    equipment: [{ type: "medBall", count: 2 }],
    impact: "low",
    cue: "Rotate ribs and shoulders together, not just the hands.",
    easier: "Keep heels planted.",
    harder: "Lift heels and slow the tempo."
  },
  {
    id: "med-lunge-rotation",
    name: "Med ball lunge rotation",
    category: "Lower",
    focus: ["full", "lower", "core", "low"],
    equipment: [{ type: "medBall", count: 2 }],
    impact: "low",
    cue: "Step back, rotate over the front leg, return tall.",
    easier: "Remove the rotation.",
    harder: "Add a knee drive after each lunge."
  },
  {
    id: "med-deadbug",
    name: "Med ball dead bug press",
    category: "Core",
    focus: ["full", "core", "low"],
    equipment: [{ type: "medBall", count: 2 }],
    impact: "low",
    cue: "Press the ball up, keep low back quiet, alternate legs.",
    easier: "Tap heels instead of extending legs.",
    harder: "Hold the ball farther from the chest."
  },
  {
    id: "med-step-woodchop",
    name: "Med ball step woodchop",
    category: "Core",
    focus: ["full", "core", "conditioning", "low"],
    equipment: [{ type: "medBall", count: 2 }],
    impact: "low",
    cue: "Step and chop diagonally with the whole torso.",
    easier: "Chop without the step.",
    harder: "Add a faster step pattern."
  },
  {
    id: "db-thruster",
    name: "Dumbbell thrusters",
    category: "Power",
    focus: ["full", "conditioning", "strength", "lower", "upper"],
    equipment: [{ type: "dumbbell", count: 4 }],
    impact: "low",
    cue: "Legs drive first, then punch the weights overhead.",
    easier: "Use one dumbbell in goblet position.",
    harder: "Choose a load that makes the last 10 seconds hard."
  },
  {
    id: "db-row",
    name: "Dumbbell bent-over rows",
    category: "Upper",
    focus: ["full", "upper", "strength", "low"],
    equipment: [{ type: "dumbbell", count: 4 }],
    impact: "low",
    cue: "Hinge, keep neck long, pull elbows toward the ribs.",
    easier: "Use lighter dumbbells and stand taller.",
    harder: "Hold a one-second squeeze at the top."
  },
  {
    id: "db-reverse-lunge",
    name: "Dumbbell reverse lunges",
    category: "Lower",
    focus: ["full", "lower", "strength", "low"],
    equipment: [{ type: "dumbbell", count: 4 }],
    impact: "low",
    cue: "Step back softly and drive through the front heel.",
    easier: "Use bodyweight or hold one dumbbell at the chest.",
    harder: "Use heavier dumbbells and slow the lower."
  },
  {
    id: "db-floor-press",
    name: "Dumbbell floor press",
    category: "Upper",
    focus: ["full", "upper", "strength", "low"],
    equipment: [{ type: "dumbbell", count: 4 }],
    impact: "low",
    cue: "Elbows touch lightly, wrists stacked, press straight up.",
    easier: "Use a lighter pair.",
    harder: "Add a two-second lower."
  },
  {
    id: "db-deadlift",
    name: "Dumbbell Romanian deadlift",
    category: "Lower",
    focus: ["full", "lower", "strength", "low"],
    equipment: [{ type: "dumbbell", count: 4 }],
    impact: "low",
    cue: "Push hips back, keep weights close, stand tall.",
    easier: "Limit range and use lighter weights.",
    harder: "Pause below the knees."
  },
  {
    id: "db-renegade-row",
    name: "Dumbbell renegade rows",
    category: "Core",
    focus: ["full", "core", "upper", "strength"],
    equipment: [{ type: "dumbbell", count: 4 }],
    impact: "moderate",
    cue: "Feet wide, row without twisting the hips.",
    easier: "Row from knees or use a high plank hold.",
    harder: "Add a pushup between rows."
  },
  {
    id: "db-snatch",
    name: "Alternating dumbbell snatch",
    category: "Power",
    focus: ["full", "conditioning", "strength"],
    equipment: [{ type: "dumbbell", count: 2 }],
    impact: "moderate",
    cue: "Drive from the legs and keep the bell close.",
    easier: "Turn it into a high pull.",
    harder: "Switch hands on the way down."
  },
  {
    id: "db-suitcase-march",
    name: "Heavy suitcase march",
    category: "Core",
    focus: ["full", "core", "strength", "low"],
    equipment: [{ type: "dumbbell", count: 2 }],
    impact: "low",
    cue: "Tall posture, slow feet, no leaning.",
    easier: "Use lighter dumbbells.",
    harder: "Use one heavy dumbbell on one side, switch halfway."
  },
  {
    id: "kb-swing",
    name: "Kettlebell swings",
    category: "Power",
    focus: ["full", "conditioning", "lower", "strength"],
    equipment: [{ type: "kettlebell", count: 2 }],
    impact: "moderate",
    cue: "Hike, snap the hips, and let the bell float.",
    easier: "Use kettlebell deadlifts.",
    harder: "Use a heavier bell with perfect hinge mechanics."
  },
  {
    id: "kb-goblet-squat",
    name: "Kettlebell goblet squats",
    category: "Lower",
    focus: ["full", "lower", "strength", "low"],
    equipment: [{ type: "kettlebell", count: 2 }],
    impact: "low",
    cue: "Elbows inside knees, chest proud, stand strong.",
    easier: "Use a lighter bell or bodyweight.",
    harder: "Add a two-second pause."
  },
  {
    id: "kb-high-pull",
    name: "Kettlebell high pulls",
    category: "Upper",
    focus: ["full", "upper", "conditioning"],
    equipment: [{ type: "kettlebell", count: 2 }],
    impact: "moderate",
    cue: "Hips pop the bell up, elbow travels high and outside.",
    easier: "Use a deadlift to upright row.",
    harder: "Alternate hands each rep."
  },
  {
    id: "kb-suitcase-deadlift",
    name: "Kettlebell suitcase deadlift",
    category: "Lower",
    focus: ["full", "lower", "strength", "low"],
    equipment: [{ type: "kettlebell", count: 2 }],
    impact: "low",
    cue: "Bell beside the shoe, square shoulders, stand tall.",
    easier: "Use a lighter bell and shorter range.",
    harder: "Use a heavier bell and slow lower."
  },
  {
    id: "kb-halo",
    name: "Kettlebell halo to squat",
    category: "Total",
    focus: ["full", "upper", "lower", "low"],
    equipment: [{ type: "kettlebell", count: 2 }],
    impact: "low",
    cue: "Circle the bell close, then sit into a controlled squat.",
    easier: "Do halos only.",
    harder: "Alternate halo direction every rep."
  },
  {
    id: "pushup-shoulder-tap",
    name: "Pushup shoulder taps",
    category: "Upper",
    focus: ["full", "upper", "core"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "moderate",
    cue: "One clean pushup, then two quiet shoulder taps.",
    easier: "Push up from knees or elevate hands.",
    harder: "Keep feet narrow for the taps."
  },
  {
    id: "air-squat-tempo",
    name: "Tempo air squats",
    category: "Lower",
    focus: ["full", "lower", "low"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "low",
    cue: "Three seconds down, stand with intent.",
    easier: "Squat to a target.",
    harder: "Add a pulse at the bottom."
  },
  {
    id: "skater",
    name: "Lateral skaters",
    category: "Cardio",
    focus: ["full", "conditioning", "lower"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "moderate",
    cue: "Land softly and push the floor away.",
    easier: "Step behind instead of hopping.",
    harder: "Cover more distance."
  },
  {
    id: "burpee",
    name: "Burpee to tall reach",
    category: "Cardio",
    focus: ["full", "conditioning"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "high",
    cue: "Hands down, feet back, stand tall and reach.",
    easier: "Step back and skip the pushup.",
    harder: "Add a pushup and a jump."
  },
  {
    id: "plank-jack",
    name: "Plank jacks",
    category: "Core",
    focus: ["full", "core", "conditioning"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "moderate",
    cue: "Hands under shoulders, ribs tucked, feet move quick.",
    easier: "Step one foot out at a time.",
    harder: "Add a pushup every four jacks."
  },
  {
    id: "glute-bridge-march",
    name: "Glute bridge march",
    category: "Lower",
    focus: ["full", "lower", "core", "low"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "low",
    cue: "Lift hips, brace, alternate slow knee lifts.",
    easier: "Hold a regular bridge.",
    harder: "Add a two-second hold on each march."
  },
  {
    id: "dead-bug",
    name: "Dead bug reach",
    category: "Core",
    focus: ["full", "core", "low"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "low",
    cue: "Low back stays quiet as opposite arm and leg reach.",
    easier: "Move legs only.",
    harder: "Slow each reach to three seconds."
  },
  {
    id: "step-jack",
    name: "Low-impact step jacks",
    category: "Cardio",
    focus: ["full", "conditioning", "low"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "low",
    cue: "Step wide, reach overhead, keep rhythm steady.",
    easier: "Keep arms below shoulder height.",
    harder: "Add a light squat in the middle."
  },
  {
    id: "bear-crawl-hold",
    name: "Bear crawl hold with taps",
    category: "Core",
    focus: ["full", "core", "conditioning"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "moderate",
    cue: "Knees hover low, tap opposite shoulder without rocking.",
    easier: "Hold the hover without taps.",
    harder: "Crawl two steps forward and back."
  },
  {
    id: "reverse-lunge-knee",
    name: "Reverse lunge to knee drive",
    category: "Lower",
    focus: ["full", "lower", "conditioning"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "moderate",
    cue: "Step back, drive the front foot down, knee comes through.",
    easier: "Alternate plain reverse lunges.",
    harder: "Add a small hop on the knee drive."
  },
  {
    id: "walkout",
    name: "Inchworm walkouts",
    category: "Total",
    focus: ["full", "core", "upper", "low"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "low",
    cue: "Fold, walk to plank, pause, then walk back in.",
    easier: "Bend knees and reduce plank time.",
    harder: "Add a pushup in plank."
  },
  {
    id: "hollow-rock",
    name: "Hollow hold rocks",
    category: "Core",
    focus: ["full", "core"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "low",
    cue: "Ribs down, low back heavy, small rocks.",
    easier: "Tuck knees and hold.",
    harder: "Reach arms long overhead."
  },
  {
    id: "lateral-bear",
    name: "Lateral bear crawl",
    category: "Total",
    focus: ["full", "conditioning", "core"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "moderate",
    cue: "Hands and feet move together, hips stay low.",
    easier: "Hold bear position.",
    harder: "Add speed without losing control."
  },
  {
    id: "calf-raise-squat",
    name: "Squat to calf raise",
    category: "Lower",
    focus: ["full", "lower", "low"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "low",
    cue: "Squat smooth, stand, then finish tall on toes.",
    easier: "Use a smaller squat range.",
    harder: "Add a three-second lower."
  },
  {
    id: "prone-swimmer",
    name: "Prone swimmer pulls",
    category: "Upper",
    focus: ["full", "upper", "low"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "low",
    cue: "Lift chest slightly, sweep arms with thumbs up.",
    easier: "Keep forehead down and move slower.",
    harder: "Hold a one-second squeeze behind the back."
  },
  {
    id: "mobility-flow",
    name: "World's greatest stretch flow",
    category: "Mobility",
    focus: ["low", "full"],
    equipment: [{ type: "floor", count: 2 }],
    impact: "low",
    cue: "Step to lunge, rotate toward front leg, switch sides.",
    easier: "Use hands on a bench or BOSU.",
    harder: "Add a hamstring sweep each side."
  }
];

let currentPlan = [];

const selectors = {
  className: document.querySelector("#className"),
  focus: document.querySelector("#focus"),
  intensity: document.querySelector("#intensity"),
  mix: document.querySelector("#mix"),
  notes: document.querySelector("#coachNotes"),
  equipment: document.querySelectorAll("[data-equipment]"),
  generateBtn: document.querySelector("#generateBtn"),
  copyBtn: document.querySelector("#copyBtn"),
  printBtn: document.querySelector("#printBtn"),
  copyStatus: document.querySelector("#copyStatus"),
  planTitle: document.querySelector("#planTitle"),
  timeSummary: document.querySelector("#timeSummary"),
  flowNote: document.querySelector("#flowNote"),
  stationMap: document.querySelector("#stationMap"),
  stationList: document.querySelector("#stationList")
};

function cloneResources() {
  return JSON.parse(JSON.stringify(EQUIPMENT_LIMITS));
}

function selectedEquipment() {
  const selected = {};
  selectors.equipment.forEach((box) => {
    selected[box.dataset.equipment] = box.checked;
  });
  if (!Object.values(selected).some(Boolean)) {
    selected.floor = true;
  }
  return selected;
}

function secondsToClock(seconds) {
  const minutes = Math.floor(seconds / 60);
  const leftover = seconds % 60;
  return `${minutes}:${String(leftover).padStart(2, "0")}`;
}

function totalCircuitSeconds() {
  return ROUND_PLAN.reduce((sum, round) => {
    return sum + STATION_COUNT * round.repeats * (round.work + round.rest);
  }, 0);
}

function stationWorkSeconds() {
  return ROUND_PLAN.reduce((sum, round) => sum + round.repeats * round.work, 0);
}

function movementFits(movement, resources, selected) {
  return movement.equipment.every((need) => {
    if (!selected[need.type]) return false;
    const resource = resources[need.type];
    if (!resource) return false;
    if (resource.weights) {
      return Object.values(resource.weights).some((count) => count >= need.count);
    }
    return resource.remaining >= need.count;
  });
}

function chooseWeight(type, category, focus, resources, count) {
  const available = resources[type].weights;
  const preferences = {
    kettlebell: {
      strength: ["40", "50", "30", "20"],
      lower: ["40", "30", "50", "20"],
      conditioning: ["20", "30", "40", "50"],
      default: ["30", "40", "20", "50"]
    },
    slamBall: {
      Power: ["15", "20", "10"],
      Cardio: ["10", "15", "20"],
      Lower: ["20", "15", "10"],
      default: ["15", "10", "20"]
    },
    medBall: {
      Core: ["10", "15", "20"],
      Lower: ["20", "15", "10"],
      default: ["15", "10", "20"]
    }
  };

  const byType = preferences[type] || {};
  const order = byType[focus] || byType[category] || byType.default || Object.keys(available);
  return order.find((weight) => available[weight] >= count) || Object.keys(available).find((weight) => available[weight] >= count);
}

function allocateMovement(movement, resources, focus) {
  const details = [];

  for (const need of movement.equipment) {
    const resource = resources[need.type];
    if (resource.weights) {
      const weight = chooseWeight(need.type, movement.category, focus, resources, need.count);
      if (!weight) return null;
      resource.weights[weight] -= need.count;
      details.push(formatWeightedEquipment(need.type, weight));
    } else {
      if (resource.remaining < need.count) return null;
      resource.remaining -= need.count;
      details.push(formatEquipment(need.type, need.count));
    }
  }

  return details.join(", ");
}

function formatWeightedEquipment(type, weight) {
  if (type === "kettlebell") return `2 x ${weight} lb kettlebells`;
  if (type === "slamBall") return `2 x ${weight} lb slam balls`;
  if (type === "medBall") return `2 x ${weight} lb large med balls`;
  return `2 x ${weight} lb`;
}

function formatEquipment(type, count) {
  const copy = {
    skiErg: "2 ski ergs",
    battleRope: "2 battle ropes",
    bosu: "2 BOSU balls",
    dumbbell: count >= 4 ? "2 matching dumbbell pairs" : "2 dumbbells",
    floor: "open floor space"
  };
  return copy[type] || EQUIPMENT_LIMITS[type]?.label || "equipment";
}

function scoreMovement(movement, targetCategory, options, usedIds) {
  let score = 1;

  if (movement.category === targetCategory) score += 8;
  if (targetCategory === "Total" && ["Power", "Lower", "Upper", "Core"].includes(movement.category)) score += 2;
  if (movement.focus.includes(options.focus)) score += 5;
  if (movement.focus.includes("full")) score += 1;
  if (usedIds.has(movement.id)) score -= 100;

  const hasEquipment = movement.equipment.some((need) => need.type !== "floor");
  if (options.mix === "equipment" && hasEquipment) score += 3;
  if (options.mix === "floor" && !hasEquipment) score += 3;
  if (options.mix === "balanced") score += hasEquipment ? 1 : 0;

  if (options.intensity === "hard" && movement.impact !== "low") score += 2;
  if ((options.intensity === "moderate" || options.intensity === "low" || options.focus === "low") && movement.impact === "high") score -= 12;
  if ((options.intensity === "low" || options.focus === "low") && movement.impact === "low") score += 4;

  return score;
}

function weightedPick(candidates) {
  const sorted = [...candidates].sort((a, b) => b.score - a.score).slice(0, 10);
  const min = Math.min(...sorted.map((item) => item.score));
  const weights = sorted.map((item) => Math.max(1, item.score - min + 1));
  const total = weights.reduce((sum, weight) => sum + weight, 0);
  let roll = Math.random() * total;

  for (let index = 0; index < sorted.length; index += 1) {
    roll -= weights[index];
    if (roll <= 0) return sorted[index].movement;
  }

  return sorted[0].movement;
}

function pickMovement(targetCategory, resources, selected, options, usedIds) {
  const candidates = MOVEMENTS
    .filter((movement) => movementFits(movement, resources, selected))
    .map((movement) => ({
      movement,
      score: scoreMovement(movement, targetCategory, options, usedIds)
    }))
    .filter((item) => item.score > 0);

  if (!candidates.length) return null;
  return weightedPick(candidates);
}

function buildPlan({ preserveLocked = false } = {}) {
  const selected = selectedEquipment();
  const resources = cloneResources();
  const options = getOptions();
  const flow = FLOW_BY_FOCUS[options.focus] || FLOW_BY_FOCUS.full;
  const usedIds = new Set();
  const nextPlan = new Array(STATION_COUNT);

  if (preserveLocked) {
    currentPlan.forEach((station, index) => {
      if (!station?.locked) return;
      const equipmentText = allocateMovement(station.movement, resources, options.focus);
      if (!equipmentText) return;
      nextPlan[index] = {
        ...station,
        equipmentText,
        targetCategory: flow[index],
        locked: true
      };
      usedIds.add(station.movement.id);
    });
  }

  for (let index = 0; index < STATION_COUNT; index += 1) {
    if (nextPlan[index]) continue;

    const targetCategory = flow[index];
    let movement = pickMovement(targetCategory, resources, selected, options, usedIds);

    if (!movement) {
      movement = pickMovement("Core", resources, { ...selected, floor: true }, options, usedIds);
    }

    if (!movement) {
      movement = MOVEMENTS.find((item) => item.id === "step-jack");
    }

    const equipmentText = allocateMovement(movement, resources, options.focus) || "open floor space";
    usedIds.add(movement.id);
    nextPlan[index] = {
      movement,
      equipmentText,
      targetCategory,
      locked: false
    };
  }

  currentPlan = nextPlan;
  render();
}

function replaceStation(index) {
  const selected = selectedEquipment();
  const resources = cloneResources();
  const options = getOptions();
  const flow = FLOW_BY_FOCUS[options.focus] || FLOW_BY_FOCUS.full;
  const usedIds = new Set();

  currentPlan.forEach((station, stationIndex) => {
    if (stationIndex === index) return;
    allocateMovement(station.movement, resources, options.focus);
    usedIds.add(station.movement.id);
  });

  const oldId = currentPlan[index].movement.id;
  usedIds.add(oldId);
  const movement = pickMovement(flow[index], resources, selected, options, usedIds);

  if (!movement) return;

  const equipmentText = allocateMovement(movement, resources, options.focus) || "open floor space";
  currentPlan[index] = {
    movement,
    equipmentText,
    targetCategory: flow[index],
    locked: false
  };
  render();
}

function getOptions() {
  return {
    className: selectors.className.value.trim() || "Bootcamp Circuit",
    focus: selectors.focus.value,
    intensity: selectors.intensity.value,
    mix: selectors.mix.value,
    notes: selectors.notes.value.trim()
  };
}

function render() {
  const options = getOptions();
  selectors.planTitle.textContent = options.className;
  selectors.flowNote.textContent = FLOW_NOTES[options.focus] || FLOW_NOTES.full;
  renderTimeSummary();
  renderStationMap();
  renderStationList();
}

function renderTimeSummary() {
  const total = totalCircuitSeconds();
  const work = stationWorkSeconds();

  selectors.timeSummary.innerHTML = `
    <div><strong>${secondsToClock(total)}</strong><span>Main circuit</span></div>
    <div><strong>${work}s</strong><span>Work per station</span></div>
    <div><strong>${STATION_COUNT * PEOPLE_PER_STATION}</strong><span>Class capacity</span></div>
  `;
}

function renderStationMap() {
  selectors.stationMap.innerHTML = currentPlan.map((station, index) => {
    const color = CATEGORY_COLORS[station.movement.category] || CATEGORY_COLORS.Total;
    return `
      <button class="map-tile" type="button" data-jump="${index}" style="--category-color: ${color}">
        <span class="map-number">${index + 1}</span>
        <span class="map-name">${station.movement.name}</span>
        <span class="map-equipment">${station.equipmentText}</span>
      </button>
    `;
  }).join("");

  selectors.stationMap.querySelectorAll("[data-jump]").forEach((button) => {
    button.addEventListener("click", () => {
      const station = selectors.stationList.querySelector(`[data-station-card="${button.dataset.jump}"]`);
      station?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
}

function renderStationList() {
  selectors.stationList.innerHTML = currentPlan.map((station, index) => {
    const movement = station.movement;
    const color = CATEGORY_COLORS[movement.category] || CATEGORY_COLORS.Total;
    return `
      <article class="station-card" data-station-card="${index}" style="--category-color: ${color}">
        <div class="station-card-header">
          <span class="station-number">${index + 1}</span>
          <div class="station-title">
            <h3>${movement.name}</h3>
            <p>${movement.category} station - ${station.equipmentText}</p>
          </div>
          <div class="mini-actions">
            <label class="lock-label">
              <input type="checkbox" data-lock="${index}" ${station.locked ? "checked" : ""}>
              Keep
            </label>
            <button type="button" data-replace="${index}">Swap</button>
          </div>
        </div>
        <div class="tag-row">
          <span class="tag">${movement.impact} impact</span>
          <span class="tag">${movement.category} focus</span>
          <span class="tag">2 athletes</span>
        </div>
        <div class="station-detail">
          <div><b>Coach:</b> ${movement.cue}</div>
          <div><b>Scale down:</b> ${movement.easier}</div>
          <div><b>Level up:</b> ${movement.harder}</div>
        </div>
      </article>
    `;
  }).join("");

  selectors.stationList.querySelectorAll("[data-lock]").forEach((box) => {
    box.addEventListener("change", () => {
      currentPlan[Number(box.dataset.lock)].locked = box.checked;
    });
  });

  selectors.stationList.querySelectorAll("[data-replace]").forEach((button) => {
    button.addEventListener("click", () => replaceStation(Number(button.dataset.replace)));
  });
}

function copyPlan() {
  const text = buildClipboardText();
  navigator.clipboard.writeText(text)
    .then(() => setStatus("Plan copied."))
    .catch(() => {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
      setStatus("Plan copied.");
    });
}

function buildClipboardText() {
  const options = getOptions();
  const lines = [
    options.className,
    "",
    `Format: ${STATION_COUNT} stations, ${PEOPLE_PER_STATION} people per station.`,
    "Rounds: 40 seconds on / 15 seconds off for 2 rounds, then 20 seconds on / 15 seconds off for 1 final round.",
    `Main circuit time: ${secondsToClock(totalCircuitSeconds())}. Work per station: ${stationWorkSeconds()} seconds.`,
    ""
  ];

  if (options.notes) {
    lines.push(`Coach notes: ${options.notes}`, "");
  }

  currentPlan.forEach((station, index) => {
    const movement = station.movement;
    lines.push(`${index + 1}. ${movement.name}`);
    lines.push(`   Equipment: ${station.equipmentText}`);
    lines.push(`   Coach: ${movement.cue}`);
    lines.push(`   Scale down: ${movement.easier}`);
    lines.push(`   Level up: ${movement.harder}`);
  });

  return lines.join("\n");
}

function setStatus(message) {
  selectors.copyStatus.textContent = message;
  window.clearTimeout(setStatus.timer);
  setStatus.timer = window.setTimeout(() => {
    selectors.copyStatus.textContent = "";
  }, 2400);
}

function bindEvents() {
  selectors.generateBtn.addEventListener("click", () => buildPlan({ preserveLocked: true }));
  selectors.copyBtn.addEventListener("click", copyPlan);
  selectors.printBtn.addEventListener("click", () => window.print());

  [selectors.className, selectors.focus, selectors.intensity, selectors.mix, selectors.notes].forEach((field) => {
    field.addEventListener("input", render);
  });

  selectors.equipment.forEach((box) => {
    box.addEventListener("change", () => buildPlan({ preserveLocked: true }));
  });
}

bindEvents();
buildPlan();
