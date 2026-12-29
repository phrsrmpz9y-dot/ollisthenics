const STREAMS = [
 {
  "id": "handstand",
  "name": "Handstand",
  "end_skill": "L-sit to handstand, held still",
  "kit": [
   "wall",
   "box"
  ],
  "start_step": 4,
  "cover": "img/t-handstand-still-handstand-10-ce4cbe.webp",
  "tick_rule": "Hit the target on two different days",
  "steps": [
   {
    "id": "hollow-plank",
    "n": 1,
    "group": "Basics",
    "name": "Hollow plank",
    "target": {
     "type": "hold",
     "sets": 1,
     "reps": null,
     "seconds": 45,
     "per_side": false,
     "note": null
    },
    "target_text": "45 seconds",
    "kit": [],
    "how": [
     "Put your hands under your shoulders and lock your elbows.",
     "Step your feet back until your body is one straight line.",
     "Tuck your hips slightly under and hold."
    ],
    "cues": [
     "Push the floor away",
     "Ribs in, bum squeezed",
     "Legs straight and tight"
    ],
    "mistake": "Hips sagging and lower back arching. Squeeze your bum and pull your ribs in.",
    "image": "img/handstand-856-hollow-plank-362b95.webp",
    "alt": "Side view of a straight-arm plank with the body in one line.",
    "mistake_image": "img/handstand-276-hollow-plank-bad-95b460.webp",
    "mistake_alt": "Plank with the hips sagging and the lower back marked red.",
    "thumb": "img/t-handstand-hollow-plank-362b95.webp"
   },
   {
    "id": "pike-hold",
    "n": 2,
    "group": "Basics",
    "name": "Pike hold on a box",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 30,
     "per_side": false,
     "note": null
    },
    "target_text": "3 × 30 seconds",
    "kit": [
     "box"
    ],
    "how": [
     "Start in a plank with your feet on a knee- to hip-height box.",
     "Walk your hands back towards the box.",
     "Stop when your hips are right above your hands."
    ],
    "cues": [
     "Hips stacked over hands",
     "Shoulders pushed up to your ears",
     "Look back at the floor between your hands"
    ],
    "mistake": "Stopping with your hips behind your hands, so your shoulders never open. Walk your hands closer to the box.",
    "image": "img/handstand-718-pike-hold-90d732.webp",
    "alt": "Upside-down L shape: feet on a box, hips stacked over the hands.",
    "mistake_image": "img/handstand-801-pike-hold-bad-d02d44.webp",
    "mistake_alt": "Feet on a box with the hands too far away and the shoulders marked red.",
    "thumb": "img/t-handstand-pike-hold-90d732.webp"
   },
   {
    "id": "wall-walk",
    "n": 3,
    "group": "Basics",
    "name": "Wall walk-up",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 5,
     "seconds": null,
     "per_side": false,
     "note": "Up and back down is one rep"
    },
    "target_text": "5 slow reps",
    "kit": [
     "wall"
    ],
    "how": [
     "Start in a plank with your feet against the wall.",
     "Step your feet up the wall while you walk your hands in.",
     "Stop with your chest close to the wall, then walk back down just as slowly."
    ],
    "cues": [
     "Small steps",
     "Keep your tummy tight the whole way",
     "Save enough energy to walk down"
    ],
    "mistake": "Letting your lower back sag as you climb. Take smaller steps and stop at the height you can control.",
    "image": "img/handstand-129-wall-walk-0efae4.webp",
    "alt": "Halfway up, feet walking up the wall and hands stepping in.",
    "frames": [
     {
      "image": "img/handstand-129-wall-walk-1-e68689.webp",
      "label": "Plank",
      "alt": "Plank with the feet at the base of a wall."
     },
     {
      "image": "img/handstand-129-wall-walk-2-949e57.webp",
      "label": "Walk up",
      "alt": "Halfway up, feet walking up the wall and hands stepping in."
     },
     {
      "image": "img/handstand-129-wall-walk-3-1a7522.webp",
      "label": "Top",
      "alt": "Handstand with the chest facing the wall."
     }
    ],
    "thumb": "img/t-handstand-wall-walk-0efae4.webp"
   },
   {
    "id": "chest-to-wall",
    "n": 4,
    "group": "Basics",
    "name": "Chest-to-wall handstand",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 30,
     "per_side": false,
     "note": null
    },
    "target_text": "3 × 30 seconds",
    "kit": [
     "wall"
    ],
    "how": [
     "Walk up the wall until your hands are about 20 cm from it.",
     "Let only your toes touch.",
     "Hold, then walk down before your shape goes."
    ],
    "cues": [
     "Push tall through your shoulders",
     "Elbows locked",
     "Ribs in, legs together",
     "Look at the floor between your hands"
    ],
    "mistake": "Arching into a banana shape with your hips resting on the wall. Bring your ribs in and push taller.",
    "image": "img/handstand-477-chest-to-wall-cf2259.webp",
    "alt": "Straight handstand facing the wall with only the toes touching.",
    "mistake_image": "img/handstand-312-chest-to-wall-bad-426b7d.webp",
    "mistake_alt": "Arched handstand with the lower back marked red.",
    "thumb": "img/t-handstand-chest-to-wall-cf2259.webp"
   },
   {
    "id": "cartwheel-exit",
    "n": 5,
    "group": "Basics",
    "name": "Cartwheel exit",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 5,
     "seconds": null,
     "per_side": true,
     "note": null
    },
    "target_text": "5 calm exits each side",
    "kit": [
     "wall"
    ],
    "how": [
     "From a chest-to-wall handstand, shift your weight onto one hand.",
     "Lift the other hand and let your hips turn to the side.",
     "Step down one foot at a time."
    ],
    "cues": [
     "Shift your weight first, then lift",
     "Keep the supporting arm locked",
     "Land softly, one foot then the other"
    ],
    "mistake": "Waiting until you are already falling. Choose to come down while you still feel in control.",
    "image": "img/handstand-915-cartwheel-exit-54b6f6.webp",
    "alt": "Weight on one hand, legs open and body tipping sideways.",
    "frames": [
     {
      "image": "img/handstand-513-cartwheel-exit-1-2beaf7.webp",
      "label": "Handstand",
      "alt": "Chest-to-wall handstand."
     },
     {
      "image": "img/handstand-513-cartwheel-exit-2-1a0776.webp",
      "label": "Lift one hand",
      "alt": "Weight on one hand, legs open and body tipping sideways."
     },
     {
      "image": "img/handstand-513-cartwheel-exit-3-9de43e.webp",
      "label": "Step down",
      "alt": "One foot reaching the floor to step down."
     }
    ],
    "thumb": "img/t-handstand-cartwheel-exit-54b6f6.webp"
   },
   {
    "id": "toe-pulls",
    "n": 6,
    "group": "Balance",
    "name": "Toe pulls",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": 2,
     "per_side": false,
     "note": null
    },
    "target_text": "3 × 5, floating 2 seconds each",
    "kit": [
     "wall"
    ],
    "how": [
     "Start in a chest-to-wall handstand.",
     "Press your fingertips into the floor and let your toes drift off the wall.",
     "Float, then let your toes come back gently."
    ],
    "cues": [
     "Let your weight move towards your fingers",
     "Fingers grip like claws",
     "Body stays in one piece"
    ],
    "mistake": "Kicking off the wall. Your hands should do the work, so your feet leave without a push.",
    "image": "img/handstand-992-toe-pulls-b8d8af.webp",
    "alt": "Same handstand with the toes floating off the wall.",
    "frames": [
     {
      "image": "img/handstand-992-toe-pulls-1-6834d2.webp",
      "label": "Toes on",
      "alt": "Handstand facing the wall, toes touching."
     },
     {
      "image": "img/handstand-992-toe-pulls-2-65e0b1.webp",
      "label": "Toes off",
      "alt": "Same handstand with the toes floating off the wall."
     }
    ],
    "thumb": "img/t-handstand-toe-pulls-b8d8af.webp"
   },
   {
    "id": "heel-pulls",
    "n": 7,
    "group": "Balance",
    "name": "Heel pulls",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": 5,
     "per_side": false,
     "note": null
    },
    "target_text": "3 × 5, floating 5 seconds each",
    "kit": [
     "wall"
    ],
    "how": [
     "Kick up with your back to the wall, hands about 20 cm away.",
     "Rest your heels lightly on the wall.",
     "Press your fingertips down to pull your heels off, and float."
    ],
    "cues": [
     "Press fingertips to come off the wall",
     "Ease off your fingers if you tip back towards your feet",
     "Stay long and straight"
    ],
    "mistake": "Arching your back to reach the wall. Move your hands closer and keep your ribs in.",
    "image": "img/handstand-474-heel-pulls-8e680e.webp",
    "alt": "Same handstand with the heels floating off the wall.",
    "frames": [
     {
      "image": "img/handstand-474-heel-pulls-1-880ff3.webp",
      "label": "Heels on",
      "alt": "Handstand with the back to the wall, heels resting on it."
     },
     {
      "image": "img/handstand-474-heel-pulls-2-85a738.webp",
      "label": "Heels off",
      "alt": "Same handstand with the heels floating off the wall."
     }
    ],
    "mistake_image": "img/handstand-680-heel-pulls-bad-973f06.webp",
    "mistake_alt": "Arched back with the heels leaning on the wall, lower back marked red.",
    "thumb": "img/t-handstand-heel-pulls-8e680e.webp"
   },
   {
    "id": "kick-up",
    "n": 8,
    "group": "Balance",
    "name": "Kick up and stop",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 7,
     "seconds": 3,
     "per_side": false,
     "note": "7 out of 10 tries"
    },
    "target_text": "7 out of 10 tries, held for 3 seconds",
    "kit": [],
    "how": [
     "Put your hands down shoulder-width apart with one leg lifted behind you.",
     "Push gently off the other foot and swing the top leg up.",
     "Stop with your hips over your hands, then bring your legs together."
    ],
    "cues": [
     "Kick softer than you think",
     "Shoulders over hands before you kick",
     "Pause in the split, then close"
    ],
    "mistake": "Kicking too hard and tipping over. Use just enough push to reach the split, and cartwheel out if you pass it.",
    "image": "img/handstand-391-kick-up-815b1e.webp",
    "alt": "Halfway up with the legs split.",
    "frames": [
     {
      "image": "img/handstand-449-kick-up-1-788596.webp",
      "label": "Set up",
      "alt": "Hands on the floor, one leg lifted, ready to kick."
     },
     {
      "image": "img/handstand-449-kick-up-2-f9f1c6.webp",
      "label": "Kick",
      "alt": "Halfway up with the legs split."
     },
     {
      "image": "img/handstand-449-kick-up-3-ced443.webp",
      "label": "Stop",
      "alt": "Balanced handstand with the legs together."
     }
    ],
    "thumb": "img/t-handstand-kick-up-815b1e.webp"
   },
   {
    "id": "still-handstand-10",
    "n": 9,
    "group": "Freestanding",
    "name": "Still handstand",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 10,
     "per_side": false,
     "note": "All 3 in one session, without moving your hands"
    },
    "target_text": "10 seconds, 3 times in a session",
    "kit": [],
    "how": [
     "Kick up away from the wall.",
     "Fix your hands to the spot.",
     "Catch every wobble with your fingers. The hold ends when a hand moves."
    ],
    "cues": [
     "Hands stay planted",
     "Tipping over: press your fingertips",
     "Falling back to your feet: press the heels of your hands"
    ],
    "mistake": "Arching and walking your hands to stay up. Squeeze into a straight line and let your fingers catch it.",
    "image": "img/handstand-242-still-handstand-10-ce4cbe.webp",
    "alt": "Straight free-standing handstand.",
    "mistake_image": "img/handstand-609-still-handstand-10-bad-ec7fec.webp",
    "mistake_alt": "Arched free-standing handstand with the lower back marked red.",
    "thumb": "img/t-handstand-still-handstand-10-ce4cbe.webp"
   },
   {
    "id": "tuck-straddle-handstand",
    "n": 10,
    "group": "Freestanding",
    "name": "Tuck and straddle handstands",
    "target": {
     "type": "hold",
     "sets": 2,
     "reps": null,
     "seconds": 10,
     "per_side": false,
     "note": "10 seconds in each shape"
    },
    "target_text": "10 seconds in each shape",
    "kit": [],
    "how": [
     "Start from a steady handstand.",
     "Slowly bend your knees towards your chest and hold.",
     "Come back up, rest if you need to, then do the same with your legs wide."
    ],
    "cues": [
     "Move slowly",
     "Keep pushing tall through your shoulders",
     "Shift your shoulders slightly to stay balanced"
    ],
    "mistake": "Dropping into the shape quickly. Take about 3 seconds to get there so you can correct as you go.",
    "image": "img/handstand-566-tuck-straddle-handstand-750922.webp",
    "alt": "Handstand with the knees tucked towards the chest.",
    "frames": [
     {
      "image": "img/handstand-77-tuck-straddle-handstand-1-1d8de8.webp",
      "label": "Tuck",
      "alt": "Handstand with the knees tucked towards the chest."
     },
     {
      "image": "img/handstand-77-tuck-straddle-handstand-2-9bd48b.webp",
      "label": "Straddle",
      "alt": "Handstand with the legs open wide."
     }
    ],
    "thumb": "img/t-handstand-tuck-straddle-handstand-750922.webp"
   },
   {
    "id": "still-handstand-30",
    "n": 11,
    "group": "Freestanding",
    "name": "Long still handstand",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 30,
     "per_side": false,
     "note": "All 3 in one session, without moving your hands"
    },
    "target_text": "30 seconds, 3 times in a session",
    "kit": [],
    "how": [
     "Kick up and settle into your straight line.",
     "Breathe small and steady.",
     "Come down on purpose, not by falling."
    ],
    "cues": [
     "Hands, shoulders, hips and feet in one line",
     "Keep breathing",
     "Eyes on one spot"
    ],
    "mistake": "Holding your breath and slowly sinking into your shoulders. Keep breathing and keep pushing up.",
    "image": "img/handstand-333-still-handstand-30-34dbec.webp",
    "alt": "Side view of a straight handstand, stacked from hands to feet.",
    "thumb": "img/t-handstand-still-handstand-30-34dbec.webp"
   },
   {
    "id": "straddle-lower",
    "n": 12,
    "group": "Press",
    "name": "Slow straddle lower",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 5,
     "seconds": 5,
     "per_side": false,
     "note": null
    },
    "target_text": "5 reps, 5 seconds down",
    "kit": [],
    "how": [
     "From a handstand, open your legs wide.",
     "Lower them slowly while your shoulders lean a little past your hands.",
     "Go down until your toes almost touch the floor."
    ],
    "cues": [
     "Lean your shoulders as your legs come down",
     "Hips stay high over your hands",
     "Arms locked"
    ],
    "mistake": "Bending your arms or dropping the last half. Only go as low as you can control and build from there.",
    "image": "img/handstand-217-straddle-lower-2d9671.webp",
    "alt": "Halfway down, legs level with the hips.",
    "frames": [
     {
      "image": "img/handstand-114-straddle-lower-1-96341a.webp",
      "label": "Top",
      "alt": "Straddle handstand at the top."
     },
     {
      "image": "img/handstand-114-straddle-lower-2-a22ef0.webp",
      "label": "Halfway",
      "alt": "Halfway down, legs level with the hips."
     },
     {
      "image": "img/handstand-114-straddle-lower-3-8cc89d.webp",
      "label": "Bottom",
      "alt": "At the bottom, toes close to the floor and hips still high."
     }
    ],
    "thumb": "img/t-handstand-straddle-lower-2d9671.webp"
   },
   {
    "id": "l-sit-to-handstand",
    "n": 13,
    "group": "Press",
    "name": "L-sit to handstand",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 3,
     "seconds": 10,
     "per_side": false,
     "note": "Hold the last one for 10 seconds"
    },
    "target_text": "3 clean reps, holding the last for 10 seconds",
    "kit": [],
    "how": [
     "Lift into an L-sit with your hands beside your hips.",
     "Tuck your knees and pull your feet back between your arms as your hips rise.",
     "Lean your shoulders forward and open your legs as your hips go over your hands.",
     "Bring your legs up and together, then hold still."
    ],
    "cues": [
     "Hips go up before legs do",
     "Lean forward to lift",
     "Arms locked from start to finish"
    ],
    "mistake": "Jumping or bending your arms to get up. Lean further forward and slow it down.",
    "image": "img/handstand-281-l-sit-to-handstand-34fc84.webp",
    "alt": "Hips above the hands with the legs open wide.",
    "frames": [
     {
      "image": "img/handstand-394-l-sit-to-handstand-1-753cd5.webp",
      "label": "L-sit",
      "alt": "L-sit on the floor with the legs straight in front."
     },
     {
      "image": "img/handstand-394-l-sit-to-handstand-2-ae43dc.webp",
      "label": "Tuck through",
      "alt": "Knees tucked, feet passing back between the arms."
     },
     {
      "image": "img/handstand-394-l-sit-to-handstand-3-187caf.webp",
      "label": "Legs open, hips up",
      "alt": "Hips above the hands with the legs open wide."
     },
     {
      "image": "img/handstand-394-l-sit-to-handstand-4-41b03e.webp",
      "label": "Handstand",
      "alt": "Finished handstand, legs together."
     }
    ],
    "thumb": "img/t-handstand-l-sit-to-handstand-34fc84.webp"
   }
  ]
 },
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
    "image": "img/l-sit-902-support-hold-ddbdfe.webp",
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
    "image": "img/l-sit-828-tuck-l-sit-3bcc30.webp",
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
    "image": "img/l-sit-173-one-leg-l-sit-205e9c.webp",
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
    "image": "img/l-sit-207-seated-leg-lift-4647dc.webp",
    "muscles": [
     "abs",
     "thighs"
    ],
    "frames": [
     {
      "image": "img/l-sit-504-seated-leg-lift-1-bd4049.webp",
      "label": "Start",
      "alt": "Seated leg lifts: start"
     },
     {
      "image": "img/l-sit-504-seated-leg-lift-2-300c0c.webp",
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
    "image": "img/l-sit-833-hanging-leg-raise-361ad5.webp",
    "muscles": [
     "abs",
     "thighs"
    ],
    "frames": [
     {
      "image": "img/l-sit-166-hanging-leg-raise-1-e6d665.webp",
      "label": "Start",
      "alt": "Hanging leg raises: start"
     },
     {
      "image": "img/l-sit-166-hanging-leg-raise-2-8e15ef.webp",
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
    "image": "img/l-sit-173-l-sit-bars-23f207.webp",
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
    "image": "img/l-sit-214-tuck-l-sit-floor-9c723f.webp",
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
    "image": "img/l-sit-643-l-sit-floor-d0f926.webp",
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
const IMAGES = ["img/t-handstand-hollow-plank-362b95.webp", "img/handstand-856-hollow-plank-362b95.webp", "img/handstand-276-hollow-plank-bad-95b460.webp", "img/t-handstand-pike-hold-90d732.webp", "img/handstand-718-pike-hold-90d732.webp", "img/handstand-801-pike-hold-bad-d02d44.webp", "img/t-handstand-wall-walk-0efae4.webp", "img/handstand-129-wall-walk-0efae4.webp", "img/handstand-129-wall-walk-1-e68689.webp", "img/handstand-129-wall-walk-2-949e57.webp", "img/handstand-129-wall-walk-3-1a7522.webp", "img/t-handstand-chest-to-wall-cf2259.webp", "img/handstand-477-chest-to-wall-cf2259.webp", "img/handstand-312-chest-to-wall-bad-426b7d.webp", "img/t-handstand-cartwheel-exit-54b6f6.webp", "img/handstand-915-cartwheel-exit-54b6f6.webp", "img/handstand-513-cartwheel-exit-1-2beaf7.webp", "img/handstand-513-cartwheel-exit-2-1a0776.webp", "img/handstand-513-cartwheel-exit-3-9de43e.webp", "img/t-handstand-toe-pulls-b8d8af.webp", "img/handstand-992-toe-pulls-b8d8af.webp", "img/handstand-992-toe-pulls-1-6834d2.webp", "img/handstand-992-toe-pulls-2-65e0b1.webp", "img/t-handstand-heel-pulls-8e680e.webp", "img/handstand-474-heel-pulls-8e680e.webp", "img/handstand-474-heel-pulls-1-880ff3.webp", "img/handstand-474-heel-pulls-2-85a738.webp", "img/handstand-680-heel-pulls-bad-973f06.webp", "img/t-handstand-kick-up-815b1e.webp", "img/handstand-391-kick-up-815b1e.webp", "img/handstand-449-kick-up-1-788596.webp", "img/handstand-449-kick-up-2-f9f1c6.webp", "img/handstand-449-kick-up-3-ced443.webp", "img/t-handstand-still-handstand-10-ce4cbe.webp", "img/handstand-242-still-handstand-10-ce4cbe.webp", "img/handstand-609-still-handstand-10-bad-ec7fec.webp", "img/t-handstand-tuck-straddle-handstand-750922.webp", "img/handstand-566-tuck-straddle-handstand-750922.webp", "img/handstand-77-tuck-straddle-handstand-1-1d8de8.webp", "img/handstand-77-tuck-straddle-handstand-2-9bd48b.webp", "img/t-handstand-still-handstand-30-34dbec.webp", "img/handstand-333-still-handstand-30-34dbec.webp", "img/t-handstand-straddle-lower-2d9671.webp", "img/handstand-217-straddle-lower-2d9671.webp", "img/handstand-114-straddle-lower-1-96341a.webp", "img/handstand-114-straddle-lower-2-a22ef0.webp", "img/handstand-114-straddle-lower-3-8cc89d.webp", "img/t-handstand-l-sit-to-handstand-34fc84.webp", "img/handstand-281-l-sit-to-handstand-34fc84.webp", "img/handstand-394-l-sit-to-handstand-1-753cd5.webp", "img/handstand-394-l-sit-to-handstand-2-ae43dc.webp", "img/handstand-394-l-sit-to-handstand-3-187caf.webp", "img/handstand-394-l-sit-to-handstand-4-41b03e.webp", "img/t-l-sit-support-hold-ddbdfe.webp", "img/l-sit-902-support-hold-ddbdfe.webp", "img/t-l-sit-tuck-l-sit-3bcc30.webp", "img/l-sit-828-tuck-l-sit-3bcc30.webp", "img/t-l-sit-one-leg-l-sit-205e9c.webp", "img/l-sit-173-one-leg-l-sit-205e9c.webp", "img/t-l-sit-seated-leg-lift-4647dc.webp", "img/l-sit-207-seated-leg-lift-4647dc.webp", "img/l-sit-504-seated-leg-lift-1-bd4049.webp", "img/l-sit-504-seated-leg-lift-2-300c0c.webp", "img/t-l-sit-hanging-leg-raise-361ad5.webp", "img/l-sit-833-hanging-leg-raise-361ad5.webp", "img/l-sit-166-hanging-leg-raise-1-e6d665.webp", "img/l-sit-166-hanging-leg-raise-2-8e15ef.webp", "img/t-l-sit-l-sit-bars-23f207.webp", "img/l-sit-173-l-sit-bars-23f207.webp", "img/t-l-sit-tuck-l-sit-floor-9c723f.webp", "img/l-sit-214-tuck-l-sit-floor-9c723f.webp", "img/t-l-sit-l-sit-floor-d0f926.webp", "img/l-sit-643-l-sit-floor-d0f926.webp"];
const VERSION = 'cae9fb9972';
