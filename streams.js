const STREAMS = [
 {
  "id": "l-sit",
  "name": "L-sit",
  "end_skill": "L-sit on the floor for 20 seconds",
  "kit": [
   "parallel bars",
   "high bar",
   "floor"
  ],
  "start_step": 3,
  "tick_rule": "Hit the target on two different days.",
  "note": "Bars first, because the extra height makes every version easier. The floor comes last.",
  "steps": [
   {
    "id": "support-hold",
    "group": "Basics",
    "name": "Support hold",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 30,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 30 seconds",
    "kit": [
     "parallel bars"
    ],
    "why": "Teaches the straight-arm push that holds you up in every L-sit.",
    "how": [
     "Jump or step up between the bars.",
     "Lock your arms straight and push down until your shoulders drop away from your ears.",
     "Hold still with your legs together."
    ],
    "cues": [
     "Elbows locked",
     "Shoulders pushed down",
     "Chest up",
     "Legs together"
    ],
    "mistake": "Shoulders creeping up to your ears. Push the bars down harder, and stop when you can’t.",
    "alt": "Holding straight-armed between two parallel bars, legs hanging together",
    "n": 1,
    "image": "img/l-sit-support-hold-ddbdfe.webp",
    "muscles": [
     "lats",
     "shoulders",
     "triceps"
    ],
    "thumb": "img/t-l-sit-support-hold-ddbdfe.webp"
   },
   {
    "id": "tuck-l-sit",
    "group": "Basics",
    "name": "Tuck L-sit on bars",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 20,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 20 seconds",
    "kit": [
     "parallel bars"
    ],
    "why": "The same lift as an L-sit with a shorter lever.",
    "how": [
     "Start in a support hold.",
     "Bring both knees up until your thighs are level.",
     "Let your shins hang and hold."
    ],
    "cues": [
     "Thighs level or higher",
     "Shoulders pushed down",
     "Lean very slightly forward",
     "Keep breathing"
    ],
    "mistake": "Swinging the knees up and sinking between your shoulders. Lift slowly and stay tall.",
    "alt": "Holding on parallel bars with knees lifted and thighs level",
    "n": 2,
    "image": "img/l-sit-tuck-l-sit-3bcc30.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "thumb": "img/t-l-sit-tuck-l-sit-3bcc30.webp"
   },
   {
    "id": "one-leg-l-sit",
    "group": "Straightening the legs",
    "name": "One-leg L-sit on bars",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 10,
     "per_side": true,
     "note": ""
    },
    "target_text": "3 × 10 seconds each side",
    "kit": [
     "parallel bars"
    ],
    "why": "Loads one straight leg at a time, so you find out which side is weaker.",
    "how": [
     "Get into the tuck L-sit.",
     "Straighten one leg until it’s level with your hips.",
     "Hold, tuck it back in, then change legs."
    ],
    "cues": [
     "Straight leg locked at the knee",
     "Toes pointed",
     "Hips stay square",
     "Other knee stays up"
    ],
    "mistake": "Leaning back to get the leg up. Keep your shoulders over your hands and lift the leg less.",
    "alt": "Holding on parallel bars with one leg straight out and one knee tucked",
    "n": 3,
    "image": "img/l-sit-one-leg-l-sit-205e9c.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "thumb": "img/t-l-sit-one-leg-l-sit-205e9c.webp"
   },
   {
    "id": "seated-leg-lift",
    "group": "Straightening the legs",
    "name": "Seated leg lifts",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 10,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 10",
    "kit": [
     "floor"
    ],
    "why": "Builds the hip strength that keeps your legs up. This is usually what gives out first.",
    "how": [
     "Sit with your legs straight and your hands on the floor beside your knees.",
     "Lift both heels off the floor without leaning back.",
     "Pause for a second, then lower slowly."
    ],
    "cues": [
     "Knees locked",
     "Stay upright",
     "Pause at the top",
     "Move hands closer to your feet to make it harder"
    ],
    "mistake": "Rocking back to throw the legs up. A small lift with a still back counts, a big one with a rock doesn’t.",
    "alt": "Sitting with hands beside the knees, lifting both straight legs off the floor",
    "n": 4,
    "image": "img/l-sit-seated-leg-lift-4647dc.webp",
    "muscles": [
     "abs",
     "thighs"
    ],
    "frames": [
     {
      "image": "img/l-sit-seated-leg-lift-1-bd4049.webp",
      "label": "Start",
      "alt": "Seated leg lifts: start"
     },
     {
      "image": "img/l-sit-seated-leg-lift-2-300c0c.webp",
      "label": "Lift",
      "alt": "Seated leg lifts: lift"
     }
    ],
    "thumb": "img/t-l-sit-seated-leg-lift-4647dc.webp"
   },
   {
    "id": "hanging-leg-raise",
    "group": "Straightening the legs",
    "name": "Hanging leg raises",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 10,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 10",
    "kit": [
     "high bar"
    ],
    "why": "Strengthens your stomach and hips through the whole range.",
    "how": [
     "Hang from the bar with straight arms.",
     "Lift both straight legs until they’re level with your hips.",
     "Lower them slowly to a dead stop."
    ],
    "cues": [
     "No swing",
     "Legs straight and together",
     "Slow on the way down",
     "Shoulders pulled down a little"
    ],
    "mistake": "Using the swing for the next rep. Stop fully at the bottom each time.",
    "alt": "Hanging from a bar and raising both straight legs to hip height",
    "n": 5,
    "image": "img/l-sit-hanging-leg-raise-361ad5.webp",
    "muscles": [
     "abs",
     "thighs"
    ],
    "frames": [
     {
      "image": "img/l-sit-hanging-leg-raise-1-e6d665.webp",
      "label": "Start",
      "alt": "Hanging leg raises: start"
     },
     {
      "image": "img/l-sit-hanging-leg-raise-2-8e15ef.webp",
      "label": "Lift",
      "alt": "Hanging leg raises: lift"
     }
    ],
    "thumb": "img/t-l-sit-hanging-leg-raise-361ad5.webp"
   },
   {
    "id": "l-sit-bars",
    "group": "Full L-sit",
    "name": "L-sit on bars",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 15,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 15 seconds",
    "kit": [
     "parallel bars"
    ],
    "why": "The full shape, with room to spare under your legs.",
    "how": [
     "Start in a tuck L-sit.",
     "Straighten both legs together until they’re level.",
     "Hold, then tuck before you come down."
    ],
    "cues": [
     "Knees locked, toes pointed",
     "Push the bars down",
     "Chest up",
     "Legs level with your hips"
    ],
    "mistake": "Legs sinking while the clock runs. The hold ends when your heels drop below your hips.",
    "alt": "Full L-sit on parallel bars, both legs straight out and level",
    "n": 6,
    "image": "img/l-sit-l-sit-bars-23f207.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "thumb": "img/t-l-sit-l-sit-bars-23f207.webp"
   },
   {
    "id": "tuck-l-sit-floor",
    "group": "On the floor",
    "name": "Tuck L-sit on the floor",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 15,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 15 seconds",
    "kit": [
     "floor"
    ],
    "why": "On the floor you have to push much taller to clear it.",
    "how": [
     "Sit with your hands flat beside your hips.",
     "Push the floor away until your hips lift.",
     "Pull your knees to your chest and lift your feet."
    ],
    "cues": [
     "Shoulders pushed all the way down",
     "Elbows locked",
     "Knees tight to your chest",
     "Weight through your whole hand"
    ],
    "mistake": "Bending your elbows to get your feet up. Push taller first, then lift.",
    "alt": "Balancing on flat hands on the floor, knees tucked to the chest, feet off the floor",
    "n": 7,
    "image": "img/l-sit-tuck-l-sit-floor-9c723f.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "thumb": "img/t-l-sit-tuck-l-sit-floor-9c723f.webp"
   },
   {
    "id": "l-sit-floor",
    "group": "End skill",
    "name": "L-sit on the floor",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 20,
     "per_side": false,
     "note": ""
    },
    "target_text": "20 seconds, 3 times in a session",
    "kit": [
     "floor"
    ],
    "why": "The end skill, and the way into your L-sit to handstand.",
    "how": [
     "Sit with straight legs and your hands flat beside your hips.",
     "Push the floor away until your hips lift.",
     "Lift your heels and hold with everything locked."
    ],
    "cues": [
     "Hips clear of the floor",
     "Knees locked, toes pointed",
     "Shoulders pushed down",
     "Eyes forward"
    ],
    "mistake": "Heels brushing the floor. If they touch, the hold is over.",
    "alt": "L-sit on flat hands on the floor, hips and straight legs off the ground",
    "n": 8,
    "image": "img/l-sit-l-sit-floor-d0f926.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "thumb": "img/t-l-sit-l-sit-floor-d0f926.webp"
   }
  ],
  "cover": "img/t-l-sit-l-sit-floor-d0f926.webp"
 }
];
const IMAGES = ["img/t-l-sit-support-hold-ddbdfe.webp", "img/l-sit-support-hold-ddbdfe.webp", "img/t-l-sit-tuck-l-sit-3bcc30.webp", "img/l-sit-tuck-l-sit-3bcc30.webp", "img/t-l-sit-one-leg-l-sit-205e9c.webp", "img/l-sit-one-leg-l-sit-205e9c.webp", "img/t-l-sit-seated-leg-lift-4647dc.webp", "img/l-sit-seated-leg-lift-4647dc.webp", "img/l-sit-seated-leg-lift-1-bd4049.webp", "img/l-sit-seated-leg-lift-2-300c0c.webp", "img/t-l-sit-hanging-leg-raise-361ad5.webp", "img/l-sit-hanging-leg-raise-361ad5.webp", "img/l-sit-hanging-leg-raise-1-e6d665.webp", "img/l-sit-hanging-leg-raise-2-8e15ef.webp", "img/t-l-sit-l-sit-bars-23f207.webp", "img/l-sit-l-sit-bars-23f207.webp", "img/t-l-sit-tuck-l-sit-floor-9c723f.webp", "img/l-sit-tuck-l-sit-floor-9c723f.webp", "img/t-l-sit-l-sit-floor-d0f926.webp", "img/l-sit-l-sit-floor-d0f926.webp"];
const VERSION = '3a7169a656';
