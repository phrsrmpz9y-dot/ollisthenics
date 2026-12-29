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
    "image": "img/l-sit-902-support-hold-558314.webp",
    "muscles": [
     "lats",
     "shoulders",
     "triceps"
    ],
    "thumb": "img/t-l-sit-support-hold-558314.webp"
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
    "image": "img/l-sit-828-tuck-l-sit-964178.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "thumb": "img/t-l-sit-tuck-l-sit-964178.webp"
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
    "image": "img/l-sit-173-one-leg-l-sit-3b7c11.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "thumb": "img/t-l-sit-one-leg-l-sit-3b7c11.webp"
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
    "image": "img/l-sit-207-seated-leg-lift-4d057e.webp",
    "muscles": [
     "abs",
     "thighs"
    ],
    "frames": [
     {
      "image": "img/l-sit-504-seated-leg-lift-1-a57b16.webp",
      "label": "Start",
      "alt": "Seated leg lifts: start"
     },
     {
      "image": "img/l-sit-504-seated-leg-lift-2-0265c1.webp",
      "label": "Lift",
      "alt": "Seated leg lifts: lift"
     }
    ],
    "thumb": "img/t-l-sit-seated-leg-lift-4d057e.webp"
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
    "image": "img/l-sit-833-hanging-leg-raise-9362fe.webp",
    "muscles": [
     "abs",
     "thighs"
    ],
    "frames": [
     {
      "image": "img/l-sit-166-hanging-leg-raise-1-cf34f2.webp",
      "label": "Start",
      "alt": "Hanging leg raises: start"
     },
     {
      "image": "img/l-sit-166-hanging-leg-raise-2-f3b748.webp",
      "label": "Lift",
      "alt": "Hanging leg raises: lift"
     }
    ],
    "thumb": "img/t-l-sit-hanging-leg-raise-9362fe.webp"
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
    "image": "img/l-sit-173-l-sit-bars-a77a86.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "thumb": "img/t-l-sit-l-sit-bars-a77a86.webp"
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
    "image": "img/l-sit-214-tuck-l-sit-floor-0e9a1b.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "thumb": "img/t-l-sit-tuck-l-sit-floor-0e9a1b.webp"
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
    "image": "img/l-sit-643-l-sit-floor-941af0.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "thumb": "img/t-l-sit-l-sit-floor-941af0.webp"
   }
  ],
  "cover": "img/t-l-sit-l-sit-floor-941af0.webp"
 },
 {
  "id": "muscle-up",
  "name": "Muscle-up",
  "end_skill": "Strict muscle-up from a still hang, for 3 reps",
  "kit": [
   "high bar",
   "band"
  ],
  "start_step": 5,
  "tick_rule": "Hit the target on two different days.",
  "note": "You can already do muscle-ups, so this stream is about making them clean: both elbows over together, then no swing at all.",
  "steps": [
   {
    "id": "scapular-pull",
    "group": "Pulling base",
    "name": "Shoulder-blade pulls",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 8,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 8",
    "kit": [
     "high bar"
    ],
    "why": "Starts every pull from your back instead of your arms.",
    "how": [
     "Hang with straight arms and relaxed shoulders.",
     "Pull your shoulders down so your body rises a few centimetres.",
     "Pause for a second, then lower."
    ],
    "cues": [
     "Arms stay straight",
     "Shoulders away from your ears",
     "Small, slow movement",
     "No swing"
    ],
    "mistake": "Bending your elbows. If they bend, it has turned into a pull-up.",
    "alt": "Hanging with straight arms, pulling the shoulders down to rise slightly",
    "n": 1,
    "image": "img/muscle-up-740-scapular-pull-2ffc51.webp",
    "muscles": [
     "lats",
     "traps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-210-scapular-pull-1-d8f0c1.webp",
      "label": "Hang",
      "alt": "Shoulder-blade pulls: hang"
     },
     {
      "image": "img/muscle-up-210-scapular-pull-2-ae3441.webp",
      "label": "Pull",
      "alt": "Shoulder-blade pulls: pull"
     }
    ],
    "thumb": "img/t-muscle-up-scapular-pull-2ffc51.webp"
   },
   {
    "id": "pull-up",
    "group": "Pulling base",
    "name": "Pull-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 8,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 8",
    "kit": [
     "high bar"
    ],
    "why": "The strength base for everything above the bar.",
    "how": [
     "Start from a still, straight-arm hang.",
     "Pull until your chin is clearly over the bar.",
     "Lower all the way to straight arms."
    ],
    "cues": [
     "Full hang every rep",
     "Elbows drive down",
     "Legs still",
     "Ribs in"
    ],
    "mistake": "Half reps. Start with straight arms and finish with your chin over the bar.",
    "alt": "Pull-up with the chin over the bar, seen from behind",
    "n": 2,
    "image": "img/muscle-up-695-pull-up-7c4ae2.webp",
    "muscles": [
     "biceps",
     "lats",
     "traps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-333-pull-up-1-9b90ef.webp",
      "label": "Start",
      "alt": "Pull-ups: start"
     },
     {
      "image": "img/muscle-up-333-pull-up-2-5bef3e.webp",
      "label": "Top",
      "alt": "Pull-ups: top"
     }
    ],
    "thumb": "img/t-muscle-up-pull-up-7c4ae2.webp"
   },
   {
    "id": "straight-bar-dip",
    "group": "Pushing base",
    "name": "Straight-bar dips",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 8,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 8",
    "kit": [
     "high bar"
    ],
    "why": "This is the top half of a muscle-up.",
    "how": [
     "Hold yourself above the bar with straight arms, bar at your hips.",
     "Lean forward and lower until your chest reaches the bar.",
     "Press back up to straight arms."
    ],
    "cues": [
     "Lean over the bar",
     "Elbows point back",
     "Bar stays close to you",
     "Lock out at the top"
    ],
    "mistake": "Dropping straight down with your chest upright. Lean forward so the bar meets your chest.",
    "alt": "Dip above a single bar, chest lowered to the bar, elbows pointing back",
    "n": 3,
    "image": "img/muscle-up-293-straight-bar-dip-5ce06a.webp",
    "muscles": [
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-548-straight-bar-dip-1-5018df.webp",
      "label": "Top",
      "alt": "Straight-bar dips: top"
     },
     {
      "image": "img/muscle-up-548-straight-bar-dip-2-e91339.webp",
      "label": "Bottom",
      "alt": "Straight-bar dips: bottom"
     }
    ],
    "thumb": "img/t-muscle-up-straight-bar-dip-5ce06a.webp"
   },
   {
    "id": "chest-to-bar",
    "group": "Pulling higher",
    "name": "Chest-to-bar pull-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 5",
    "kit": [
     "high bar"
    ],
    "why": "Adds the extra height that a normal pull-up leaves out.",
    "how": [
     "Start from a still hang.",
     "Pull hard and lean back slightly.",
     "Touch the bar with your chest, then lower with control."
    ],
    "cues": [
     "Chest touches, chin doesn’t count",
     "Lean back as you pull",
     "Elbows drive down and back",
     "No kick"
    ],
    "mistake": "Reaching for the bar with your chin. Lead with your chest.",
    "alt": "Pull-up leaning back slightly, chest touching the bar",
    "n": 4,
    "image": "img/muscle-up-378-chest-to-bar-56cd28.webp",
    "muscles": [
     "biceps",
     "lats",
     "traps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-395-chest-to-bar-1-1173ff.webp",
      "label": "Start",
      "alt": "Chest-to-bar pull-ups: start"
     },
     {
      "image": "img/muscle-up-395-chest-to-bar-2-6ce01d.webp",
      "label": "Top",
      "alt": "Chest-to-bar pull-ups: top"
     }
    ],
    "thumb": "img/t-muscle-up-chest-to-bar-56cd28.webp"
   },
   {
    "id": "high-pull-up",
    "group": "Pulling higher",
    "name": "Explosive high pull-ups",
    "target": {
     "type": "reps",
     "sets": 5,
     "reps": 3,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "5 × 3",
    "kit": [
     "high bar"
    ],
    "why": "The higher you pull, the easier it is to get over. This cleans up most muscle-ups.",
    "how": [
     "Hang with your legs a little in front of you.",
     "Pull as fast as you can, up and around the bar.",
     "Aim to bring the bar to your lower ribs. Rest fully between sets."
    ],
    "cues": [
     "Fast from the first moment",
     "Bar to your lower ribs",
     "Pull around the bar, not into it",
     "Stop when you slow down"
    ],
    "mistake": "Grinding out slow reps. If the bar stops at your chest, end the set and rest.",
    "alt": "Explosive pull-up with the bar down at the lower ribs",
    "n": 5,
    "image": "img/muscle-up-667-high-pull-up-84c520.webp",
    "muscles": [
     "biceps",
     "lats",
     "traps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-76-high-pull-up-1-70a6fa.webp",
      "label": "Start",
      "alt": "Explosive high pull-ups: start"
     },
     {
      "image": "img/muscle-up-76-high-pull-up-2-529d8e.webp",
      "label": "Top",
      "alt": "Explosive high pull-ups: top"
     }
    ],
    "thumb": "img/t-muscle-up-high-pull-up-84c520.webp"
   },
   {
    "id": "band-muscle-up",
    "group": "Going over the bar",
    "name": "Band muscle-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 3,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 3, elbows over together",
    "kit": [
     "high bar",
     "band"
    ],
    "why": "Lets you practise the turn over the bar without rushing it.",
    "how": [
     "Loop the band over the bar and put one foot in it.",
     "Pull high, then roll your chest over the bar.",
     "Take both elbows over at the same moment and press up."
    ],
    "cues": [
     "Both elbows together",
     "Bar stays close",
     "Chest over quickly",
     "Use a lighter band as you improve"
    ],
    "mistake": "One elbow going over first. Use a thicker band until they turn over together.",
    "alt": "Muscle-up with one foot in a yellow band looped over the bar",
    "n": 6,
    "image": "img/muscle-up-696-band-muscle-up-1c518d.webp",
    "muscles": [
     "chest",
     "lats",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-623-band-muscle-up-1-87eac4.webp",
      "label": "Start",
      "alt": "Band muscle-ups: start"
     },
     {
      "image": "img/muscle-up-623-band-muscle-up-2-947b8c.webp",
      "label": "Over the bar",
      "alt": "Band muscle-ups: over the bar"
     },
     {
      "image": "img/muscle-up-623-band-muscle-up-3-f3a0a4.webp",
      "label": "Top",
      "alt": "Band muscle-ups: top"
     }
    ],
    "thumb": "img/t-muscle-up-band-muscle-up-1c518d.webp"
   },
   {
    "id": "muscle-up-negative",
    "group": "Going over the bar",
    "name": "Slow muscle-up lowers",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 3,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 3, taking 5 seconds down",
    "kit": [
     "high bar"
    ],
    "why": "Builds strength in the exact spot where muscle-ups get stuck.",
    "how": [
     "Start above the bar with straight arms.",
     "Lower into a deep dip with the bar at your chest.",
     "Let your elbows roll under slowly and lower to a hang."
    ],
    "cues": [
     "Five seconds in total",
     "Slowest through the turn",
     "Bar close to your chest",
     "Elbows move together"
    ],
    "mistake": "Dropping through the turn. If you can’t slow it down, do it with a band.",
    "alt": "Lowering from above the bar, halfway down with the chest at the bar",
    "n": 7,
    "image": "img/muscle-up-293-muscle-up-negative-7c1c00.webp",
    "muscles": [
     "chest",
     "lats",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-183-muscle-up-negative-1-a3d053.webp",
      "label": "Top",
      "alt": "Slow muscle-up lowers: top"
     },
     {
      "image": "img/muscle-up-183-muscle-up-negative-2-b4d65c.webp",
      "label": "Halfway",
      "alt": "Slow muscle-up lowers: halfway"
     },
     {
      "image": "img/muscle-up-183-muscle-up-negative-3-46ed62.webp",
      "label": "Finish",
      "alt": "Slow muscle-up lowers: finish"
     }
    ],
    "thumb": "img/t-muscle-up-muscle-up-negative-7c1c00.webp"
   },
   {
    "id": "muscle-up",
    "group": "Going over the bar",
    "name": "Even muscle-up",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 3,
     "seconds": null,
     "per_side": false,
     "note": "Film a set from the front to check your elbows."
    },
    "target_text": "3 in a row, elbows over together",
    "kit": [
     "high bar"
    ],
    "why": "Your current skill, done tidily. A small swing is still allowed here.",
    "how": [
     "Hang with your legs slightly in front.",
     "Pull high and close to the bar.",
     "Turn both elbows over together, then press to straight arms."
    ],
    "cues": [
     "Elbows together",
     "Legs straight and together",
     "Small swing only",
     "Lock out at the top"
    ],
    "mistake": "Kicking your knees up. It gets you over, but hides a weak pull.",
    "alt": "The pull of a muscle-up, bar at the lower ribs and legs slightly in front",
    "n": 8,
    "image": "img/muscle-up-413-muscle-up-3490dd.webp",
    "muscles": [
     "chest",
     "lats",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-764-muscle-up-1-9f2d88.webp",
      "label": "Start",
      "alt": "Even muscle-up: start"
     },
     {
      "image": "img/muscle-up-764-muscle-up-2-7b11c0.webp",
      "label": "Pull",
      "alt": "Even muscle-up: pull"
     },
     {
      "image": "img/muscle-up-764-muscle-up-3-69a0c6.webp",
      "label": "Over the bar",
      "alt": "Even muscle-up: over the bar"
     },
     {
      "image": "img/muscle-up-764-muscle-up-4-f07a82.webp",
      "label": "Top",
      "alt": "Even muscle-up: top"
     }
    ],
    "thumb": "img/t-muscle-up-muscle-up-3490dd.webp"
   },
   {
    "id": "false-grip-pull-up",
    "group": "No swing",
    "name": "False-grip pull-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 5",
    "kit": [
     "high bar"
    ],
    "why": "With your wrists already over the bar, you can go over slowly.",
    "how": [
     "Put your wrists on top of the bar so the heel of your hand rests on it.",
     "Keep that grip and pull until your chest nears the bar.",
     "Lower without letting your wrists slip."
    ],
    "cues": [
     "Wrists stay on top",
     "Grip hard",
     "Slow and even",
     "A slight elbow bend at the bottom is fine"
    ],
    "mistake": "Wrists sliding off as you lower. End the set there, and build up slowly because it’s hard on the skin and wrists.",
    "alt": "Pull-up with the wrists bent over the top of the bar",
    "n": 9,
    "image": "img/muscle-up-735-false-grip-pull-up-3007bb.webp",
    "muscles": [
     "biceps",
     "forearms",
     "lats",
     "traps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-260-false-grip-pull-up-1-96ac3c.webp",
      "label": "Start",
      "alt": "False-grip pull-ups: start"
     },
     {
      "image": "img/muscle-up-260-false-grip-pull-up-2-ffa75d.webp",
      "label": "Top",
      "alt": "False-grip pull-ups: top"
     }
    ],
    "thumb": "img/t-muscle-up-false-grip-pull-up-3007bb.webp"
   },
   {
    "id": "strict-muscle-up",
    "group": "End skill",
    "name": "Strict muscle-up",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 3,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 reps, no swing",
    "kit": [
     "high bar"
    ],
    "why": "The end skill: only strength, from a dead stop.",
    "how": [
     "Hang completely still with a false grip.",
     "Pull steadily until your chest is at the bar.",
     "Roll both elbows over and press to straight arms."
    ],
    "cues": [
     "Still legs from start to finish",
     "Wrists on top",
     "Bar brushes your chest",
     "Same speed all the way"
    ],
    "mistake": "A hidden kick at the start. Pause for two seconds in the hang before each rep.",
    "alt": "Finishing a strict muscle-up above the bar, arms straight and legs still",
    "n": 10,
    "image": "img/muscle-up-433-strict-muscle-up-8d0011.webp",
    "muscles": [
     "chest",
     "lats",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-577-strict-muscle-up-1-89a75c.webp",
      "label": "Start",
      "alt": "Strict muscle-up: start"
     },
     {
      "image": "img/muscle-up-577-strict-muscle-up-2-ca4f8f.webp",
      "label": "Pull",
      "alt": "Strict muscle-up: pull"
     },
     {
      "image": "img/muscle-up-577-strict-muscle-up-3-4e0be0.webp",
      "label": "Over the bar",
      "alt": "Strict muscle-up: over the bar"
     },
     {
      "image": "img/muscle-up-577-strict-muscle-up-4-47eae9.webp",
      "label": "Top",
      "alt": "Strict muscle-up: top"
     }
    ],
    "thumb": "img/t-muscle-up-strict-muscle-up-8d0011.webp"
   }
  ],
  "cover": "img/t-muscle-up-strict-muscle-up-8d0011.webp"
 },
 {
  "id": "front-lever",
  "name": "Front lever",
  "end_skill": "Full front lever for 5 seconds",
  "kit": [
   "high bar",
   "floor"
  ],
  "start_step": 3,
  "tick_rule": "Hit the target on two different days.",
  "note": "A long stream. The last few steps can take months each, which is normal.",
  "steps": [
   {
    "id": "hollow-hold",
    "group": "Basics",
    "name": "Hollow body hold",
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
     "floor"
    ],
    "why": "The body shape you hold in a front lever, learned on the floor.",
    "how": [
     "Lie on your back and press your lower back into the floor.",
     "Lift your shoulders and straight legs.",
     "Reach your arms past your ears and hold."
    ],
    "cues": [
     "Lower back stays down",
     "Legs straight and together",
     "Ribs in",
     "Lift your legs higher to make it easier"
    ],
    "mistake": "Your lower back coming off the floor. Raise your legs until it goes flat again.",
    "alt": "Lying on the back, shoulders and straight legs just off the floor, arms overhead",
    "n": 1,
    "image": "img/front-lever-289-hollow-hold-7766c1.webp",
    "muscles": [
     "abs",
     "thighs"
    ],
    "thumb": "img/t-front-lever-hollow-hold-7766c1.webp"
   },
   {
    "id": "inverted-hang",
    "group": "Basics",
    "name": "Upside-down hang",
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
     "high bar"
    ],
    "why": "Gets you comfortable upside down. The slow lowers later start from here.",
    "how": [
     "Hang, tuck your knees and roll back until you’re upside down.",
     "Straighten your legs up to the ceiling, bar by your thighs.",
     "Tuck again and roll back down slowly."
    ],
    "cues": [
     "Arms straight",
     "Squeeze your bum",
     "Body in one line",
     "Come down slowly"
    ],
    "mistake": "Letting go or dropping out of it. Always tuck and roll back the way you came.",
    "alt": "Hanging upside down from a bar with straight arms and a straight body",
    "n": 2,
    "image": "img/front-lever-291-inverted-hang-bb7047.webp",
    "muscles": [
     "abs",
     "lats",
     "shoulders"
    ],
    "thumb": "img/t-front-lever-inverted-hang-bb7047.webp"
   },
   {
    "id": "tuck-front-lever",
    "group": "Tucked",
    "name": "Tuck front lever",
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
     "high bar"
    ],
    "why": "The first real lever: straight arms and a level back.",
    "how": [
     "Hang and tuck your knees to your chest.",
     "Push the bar down with straight arms until your back is level with the floor.",
     "Hold with your hips as high as your shoulders."
    ],
    "cues": [
     "Elbows locked",
     "Push the bar towards your hips",
     "Shoulders down",
     "Knees tight"
    ],
    "mistake": "Bent elbows. That turns it into a row, so lock them even if your hips drop a little.",
    "alt": "Hanging face up with straight arms, back level and knees tucked to the chest",
    "n": 3,
    "image": "img/front-lever-359-tuck-front-lever-7fcdf2.webp",
    "muscles": [
     "abs",
     "glutes",
     "lats",
     "shoulders"
    ],
    "thumb": "img/t-front-lever-tuck-front-lever-7fcdf2.webp"
   },
   {
    "id": "tuck-lever-raise",
    "group": "Tucked",
    "name": "Tuck lever raises",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 6,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 6",
    "kit": [
     "high bar"
    ],
    "why": "Builds the straight-arm pull through its full range.",
    "how": [
     "Hang with your knees tucked.",
     "Push the bar down with straight arms until your back is level.",
     "Pause for a second, then lower slowly."
    ],
    "cues": [
     "Arms stay straight",
     "No swing",
     "Pause when level",
     "Three seconds down"
    ],
    "mistake": "Swinging up. Start each rep from a dead stop.",
    "alt": "Raising from a tucked hang to a level tuck lever",
    "n": 4,
    "image": "img/front-lever-359-tuck-lever-raise-c79e3e.webp",
    "muscles": [
     "abs",
     "glutes",
     "lats",
     "shoulders"
    ],
    "frames": [
     {
      "image": "img/front-lever-680-tuck-lever-raise-1-c893cf.webp",
      "label": "Start",
      "alt": "Tuck lever raises: start"
     },
     {
      "image": "img/front-lever-680-tuck-lever-raise-2-178b9f.webp",
      "label": "Lift",
      "alt": "Tuck lever raises: lift"
     }
    ],
    "thumb": "img/t-front-lever-tuck-lever-raise-c79e3e.webp"
   },
   {
    "id": "advanced-tuck-lever",
    "group": "Tucked",
    "name": "Advanced tuck front lever",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 10,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 10 seconds",
    "kit": [
     "high bar"
    ],
    "why": "Flattening your back makes this much harder than it looks.",
    "how": [
     "Get into a tuck front lever.",
     "Move your knees away until your thighs point straight up.",
     "Flatten your back and hold."
    ],
    "cues": [
     "Flat back",
     "Thighs straight up",
     "Hips level with shoulders",
     "Elbows locked"
    ],
    "mistake": "A rounded back. If it rounds, you’re still in the tuck.",
    "alt": "Front lever with a flat back and thighs pointing straight up",
    "n": 5,
    "image": "img/front-lever-927-advanced-tuck-lever-e52bbc.webp",
    "muscles": [
     "abs",
     "glutes",
     "lats",
     "shoulders"
    ],
    "thumb": "img/t-front-lever-advanced-tuck-lever-e52bbc.webp"
   },
   {
    "id": "advanced-tuck-row",
    "group": "Tucked",
    "name": "Advanced tuck rows",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 5",
    "kit": [
     "high bar"
    ],
    "why": "Adds pulling strength in the lever position.",
    "how": [
     "Hold an advanced tuck front lever.",
     "Pull the bar towards your stomach without tipping.",
     "Lower to straight arms and stay level."
    ],
    "cues": [
     "Back stays level",
     "Elbows go past your sides",
     "Slow on the way down",
     "Hips don’t drop"
    ],
    "mistake": "Hips dropping as you pull. Do fewer reps and keep them level.",
    "alt": "Rowing towards the bar while holding a flat-backed tuck lever",
    "n": 6,
    "image": "img/front-lever-18-advanced-tuck-row-94baed.webp",
    "muscles": [
     "abs",
     "biceps",
     "glutes",
     "lats",
     "shoulders"
    ],
    "frames": [
     {
      "image": "img/front-lever-192-advanced-tuck-row-1-0f2174.webp",
      "label": "Start",
      "alt": "Advanced tuck rows: start"
     },
     {
      "image": "img/front-lever-192-advanced-tuck-row-2-f1dc73.webp",
      "label": "Pull",
      "alt": "Advanced tuck rows: pull"
     }
    ],
    "thumb": "img/t-front-lever-advanced-tuck-row-94baed.webp"
   },
   {
    "id": "one-leg-lever",
    "group": "Longer",
    "name": "One-leg front lever",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 8,
     "per_side": true,
     "note": ""
    },
    "target_text": "3 × 8 seconds each side",
    "kit": [
     "high bar"
    ],
    "why": "One long leg brings you most of the way to the full load.",
    "how": [
     "Hold an advanced tuck.",
     "Straighten one leg until it lines up with your back.",
     "Hold, then change legs."
    ],
    "cues": [
     "Straight leg in line with your back",
     "Bum squeezed",
     "Hips square",
     "Elbows locked"
    ],
    "mistake": "The straight leg pointing up instead of level. Lower it until it lines up with your body.",
    "alt": "Front lever with one leg straight and one knee tucked",
    "n": 7,
    "image": "img/front-lever-452-one-leg-lever-722341.webp",
    "muscles": [
     "abs",
     "glutes",
     "lats",
     "shoulders"
    ],
    "thumb": "img/t-front-lever-one-leg-lever-722341.webp"
   },
   {
    "id": "lever-lower",
    "group": "Longer",
    "name": "Slow lever lowers",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 3,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 3, taking 5 seconds down",
    "kit": [
     "high bar"
    ],
    "why": "You can lower more than you can hold, so this builds strength for the next step.",
    "how": [
     "Start in the upside-down hang.",
     "Open your legs wide and lower your whole body in one piece.",
     "Slow down as you get level, then tuck and come down."
    ],
    "cues": [
     "Straight body",
     "Slowest near level",
     "Arms straight",
     "Bring your legs together to make it harder"
    ],
    "mistake": "Folding at the hips. Keep your body in one line, even if you lower faster.",
    "alt": "Lowering in a straight line from upside down with legs apart",
    "n": 8,
    "image": "img/front-lever-778-lever-lower-ee2a4e.webp",
    "muscles": [
     "abs",
     "glutes",
     "lats",
     "shoulders"
    ],
    "frames": [
     {
      "image": "img/front-lever-867-lever-lower-1-c8bacb.webp",
      "label": "Start",
      "alt": "Slow lever lowers: start"
     },
     {
      "image": "img/front-lever-867-lever-lower-2-e43066.webp",
      "label": "Lower",
      "alt": "Slow lever lowers: lower"
     },
     {
      "image": "img/front-lever-867-lever-lower-3-29b21d.webp",
      "label": "Finish",
      "alt": "Slow lever lowers: finish"
     }
    ],
    "thumb": "img/t-front-lever-lever-lower-ee2a4e.webp"
   },
   {
    "id": "straddle-front-lever",
    "group": "Longer",
    "name": "Straddle front lever",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 8,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 8 seconds",
    "kit": [
     "high bar"
    ],
    "why": "Both legs are straight. Only the width makes it easier.",
    "how": [
     "Lower or press out into a level body with your legs wide.",
     "Squeeze your bum so your hips stay flat.",
     "Hold, and bring your legs closer as you get stronger."
    ],
    "cues": [
     "Legs wide and straight",
     "Hips flat",
     "Shoulders down",
     "Toes pointed"
    ],
    "mistake": "Bending at the hips to cheat the weight. Go narrower only when they’re flat.",
    "alt": "Front lever with both legs straight and spread wide",
    "n": 9,
    "image": "img/front-lever-879-straddle-front-lever-fee693.webp",
    "muscles": [
     "abs",
     "glutes",
     "lats",
     "shoulders"
    ],
    "thumb": "img/t-front-lever-straddle-front-lever-fee693.webp"
   },
   {
    "id": "full-front-lever",
    "group": "End skill",
    "name": "Full front lever",
    "target": {
     "type": "hold",
     "sets": 2,
     "reps": null,
     "seconds": 5,
     "per_side": false,
     "note": ""
    },
    "target_text": "5 seconds, twice in a session",
    "kit": [
     "high bar"
    ],
    "why": "The end skill: one straight line from shoulders to toes.",
    "how": [
     "Hang still, then pull into a tuck lever.",
     "Straighten both legs together.",
     "Hold one level line from your shoulders to your toes."
    ],
    "cues": [
     "Everything squeezed",
     "Push the bar to your hips",
     "Legs together",
     "Look at the ceiling"
    ],
    "mistake": "Hips sagging below your shoulders. Stop the clock when the line breaks.",
    "alt": "Full front lever, body straight and level under the bar",
    "n": 10,
    "image": "img/front-lever-162-full-front-lever-226169.webp",
    "muscles": [
     "abs",
     "glutes",
     "lats",
     "shoulders"
    ],
    "thumb": "img/t-front-lever-full-front-lever-226169.webp"
   }
  ],
  "cover": "img/t-front-lever-full-front-lever-226169.webp"
 },
 {
  "id": "planche",
  "name": "Planche",
  "end_skill": "Full planche for 3 seconds",
  "kit": [
   "floor",
   "box"
  ],
  "start_step": 2,
  "tick_rule": "Hit the target on two different days.",
  "note": "The longest stream here, and it usually takes years. Warm your wrists up for 5 minutes first, and stop if they or your elbows hurt.",
  "steps": [
   {
    "id": "scapular-push-up",
    "group": "Basics",
    "name": "Shoulder-blade push-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 12,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 12",
    "kit": [
     "floor"
    ],
    "why": "Teaches the rounded, pushed-out upper back that holds a planche.",
    "how": [
     "Start at the top of a push-up.",
     "Let your chest sink between your shoulders with straight arms.",
     "Push the floor away until your upper back rounds."
    ],
    "cues": [
     "Elbows locked",
     "Push as far as you can",
     "Body stays in one line",
     "Pause at the top"
    ],
    "mistake": "Bending your arms. Only your shoulder blades move.",
    "alt": "Push-up position with straight arms, upper back pushed up and rounded",
    "n": 1,
    "image": "img/planche-259-scapular-push-up-343530.webp",
    "muscles": [
     "chest",
     "shoulders"
    ],
    "frames": [
     {
      "image": "img/planche-357-scapular-push-up-1-2d1781.webp",
      "label": "Down",
      "alt": "Shoulder-blade push-ups: down"
     },
     {
      "image": "img/planche-357-scapular-push-up-2-dcd9d2.webp",
      "label": "Up",
      "alt": "Shoulder-blade push-ups: up"
     }
    ],
    "thumb": "img/t-planche-scapular-push-up-343530.webp"
   },
   {
    "id": "planche-lean",
    "group": "Basics",
    "name": "Planche lean",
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
     "floor"
    ],
    "why": "Lets your wrists and shoulders get used to the lean.",
    "how": [
     "Start at the top of a push-up with your toes pointed.",
     "Push the floor away and lean until your shoulders are well past your hands.",
     "Hold with your body straight."
    ],
    "cues": [
     "Elbows locked",
     "Upper back rounded",
     "Bum squeezed",
     "Turn your hands out a little if your wrists ache"
    ],
    "mistake": "Hips dropping as you lean. Lean less and keep one straight line.",
    "alt": "Straight-arm plank leaning forward, shoulders past the hands",
    "n": 2,
    "image": "img/planche-443-planche-lean-f7b29f.webp",
    "muscles": [
     "abs",
     "chest",
     "shoulders",
     "triceps"
    ],
    "thumb": "img/t-planche-planche-lean-f7b29f.webp"
   },
   {
    "id": "frog-stand",
    "group": "Basics",
    "name": "Frog stand",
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
     "floor"
    ],
    "why": "Your first balance on your hands with your feet off the floor.",
    "how": [
     "Squat with your hands flat, shoulder width apart.",
     "Rest your knees on the backs of your upper arms.",
     "Lean forward until your feet float."
    ],
    "cues": [
     "Look slightly ahead",
     "Grip with your fingers",
     "Lean, don’t jump",
     "Put a cushion in front at first"
    ],
    "mistake": "Looking down at your feet, which tips you over. Keep your eyes ahead of your hands.",
    "alt": "Balancing on bent arms with knees resting on the upper arms",
    "n": 3,
    "image": "img/planche-825-frog-stand-ef240a.webp",
    "muscles": [
     "forearms",
     "shoulders",
     "triceps"
    ],
    "thumb": "img/t-planche-frog-stand-ef240a.webp"
   },
   {
    "id": "pseudo-planche-push-up",
    "group": "Building the lean",
    "name": "Leaning push-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 8,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 8",
    "kit": [
     "floor"
    ],
    "why": "Builds pressing strength while your shoulders stay past your hands.",
    "how": [
     "Start in a planche lean with your hands near your waist.",
     "Lower your chest to just above the floor, keeping the lean.",
     "Press back up to straight arms."
    ],
    "cues": [
     "Keep the lean all the way",
     "Elbows close to your sides",
     "Push out at the top",
     "Body straight"
    ],
    "mistake": "Drifting back as you press up. Your shoulders stay in front of your hands.",
    "alt": "Push-up with the hands by the waist and shoulders well forward",
    "n": 4,
    "image": "img/planche-962-pseudo-planche-push-up-6d3408.webp",
    "muscles": [
     "abs",
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/planche-521-pseudo-planche-push-up-1-af20ae.webp",
      "label": "Top",
      "alt": "Leaning push-ups: top"
     },
     {
      "image": "img/planche-521-pseudo-planche-push-up-2-952684.webp",
      "label": "Bottom",
      "alt": "Leaning push-ups: bottom"
     }
    ],
    "thumb": "img/t-planche-pseudo-planche-push-up-6d3408.webp"
   },
   {
    "id": "raised-planche-lean",
    "group": "Building the lean",
    "name": "Planche lean, feet on a box",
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
     "floor",
     "box"
    ],
    "why": "Level feet put more of your weight on your hands.",
    "how": [
     "Put your feet on a box about knee height, hands on the floor.",
     "Push the floor away and lean forward.",
     "Hold with your body level."
    ],
    "cues": [
     "Body level",
     "Elbows locked",
     "Upper back rounded",
     "Lean until your feet feel light"
    ],
    "mistake": "Arching your lower back. Squeeze your bum and pull your ribs in.",
    "alt": "Planche lean with the feet on a box and the body level",
    "n": 5,
    "image": "img/planche-455-raised-planche-lean-a1f9bc.webp",
    "muscles": [
     "abs",
     "chest",
     "shoulders",
     "triceps"
    ],
    "thumb": "img/t-planche-raised-planche-lean-a1f9bc.webp"
   },
   {
    "id": "tuck-planche",
    "group": "Off the floor",
    "name": "Tuck planche",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 10,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 10 seconds",
    "kit": [
     "floor"
    ],
    "why": "The first real planche: straight arms, with nothing on the floor but your hands.",
    "how": [
     "Squat with your hands flat and arms straight.",
     "Lean forward until your feet come off by themselves.",
     "Tuck your knees tight and lift your hips to shoulder height."
    ],
    "cues": [
     "Elbows locked",
     "Push the floor away",
     "Hips as high as your shoulders",
     "Knees off your arms"
    ],
    "mistake": "Hopping up instead of leaning. If your feet don’t float, you need more lean.",
    "alt": "Balancing on straight arms with knees tucked to the chest and feet off the floor",
    "n": 6,
    "image": "img/planche-936-tuck-planche-d5a938.webp",
    "muscles": [
     "abs",
     "chest",
     "shoulders",
     "triceps"
    ],
    "thumb": "img/t-planche-tuck-planche-d5a938.webp"
   },
   {
    "id": "advanced-tuck-planche",
    "group": "Off the floor",
    "name": "Advanced tuck planche",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 10,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 10 seconds",
    "kit": [
     "floor"
    ],
    "why": "Flattening your back is a big jump, and can take several months.",
    "how": [
     "Start in a tuck planche.",
     "Move your knees back until your thighs point straight down.",
     "Lean further as your hips move back."
    ],
    "cues": [
     "Flat back",
     "Thighs straight down",
     "More lean",
     "Elbows locked"
    ],
    "mistake": "Hips sinking as your knees move back. Lean more, or pull your knees in again.",
    "alt": "Tuck planche with a flat back and thighs pointing straight down",
    "n": 7,
    "image": "img/planche-916-advanced-tuck-planche-dfcd96.webp",
    "muscles": [
     "abs",
     "chest",
     "shoulders",
     "triceps"
    ],
    "thumb": "img/t-planche-advanced-tuck-planche-dfcd96.webp"
   },
   {
    "id": "one-leg-planche",
    "group": "Longer",
    "name": "One-leg planche",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 6,
     "per_side": true,
     "note": ""
    },
    "target_text": "3 × 6 seconds each side",
    "kit": [
     "floor"
    ],
    "why": "Gets you used to a long lever, one leg at a time.",
    "how": [
     "Start in an advanced tuck planche.",
     "Straighten one leg behind you, level with your back.",
     "Hold, then change legs."
    ],
    "cues": [
     "Back leg level",
     "Bum squeezed",
     "Lean stays forward",
     "Hips square"
    ],
    "mistake": "The back leg dropping. Squeeze your bum before you straighten it.",
    "alt": "Planche with one leg straight behind and one knee tucked",
    "n": 8,
    "image": "img/planche-219-one-leg-planche-826be6.webp",
    "muscles": [
     "abs",
     "chest",
     "glutes",
     "shoulders",
     "triceps"
    ],
    "thumb": "img/t-planche-one-leg-planche-826be6.webp"
   },
   {
    "id": "straddle-planche",
    "group": "Longer",
    "name": "Straddle planche",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 6,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 6 seconds",
    "kit": [
     "floor"
    ],
    "why": "Both legs are straight, with the width taking off some of the load.",
    "how": [
     "Lean into an advanced tuck planche.",
     "Open your legs wide as you straighten them.",
     "Hold level with your shoulders well past your hands."
    ],
    "cues": [
     "Legs as wide as you can",
     "Hips level with shoulders",
     "Push the floor away",
     "Toes pointed"
    ],
    "mistake": "Bending at the hips so your legs hang. Go wider and lean more.",
    "alt": "Planche on straight arms with both legs straight and spread wide",
    "n": 9,
    "image": "img/planche-362-straddle-planche-1e6da9.webp",
    "muscles": [
     "abs",
     "chest",
     "glutes",
     "shoulders",
     "triceps"
    ],
    "thumb": "img/t-planche-straddle-planche-1e6da9.webp"
   },
   {
    "id": "full-planche",
    "group": "End skill",
    "name": "Full planche",
    "target": {
     "type": "hold",
     "sets": 1,
     "reps": null,
     "seconds": 3,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 seconds",
    "kit": [
     "floor"
    ],
    "why": "The end skill, and one of the hardest holds there is.",
    "how": [
     "Lean into a straddle planche.",
     "Bring your legs together slowly.",
     "Hold one level line from shoulders to toes."
    ],
    "cues": [
     "Shoulders far past your hands",
     "Upper back pushed up",
     "Legs together",
     "Everything squeezed"
    ],
    "mistake": "Bending your elbows to save it. Come back to the straddle and lean more.",
    "alt": "Full planche, body straight and level on straight arms",
    "n": 10,
    "image": "img/planche-530-full-planche-91c7fb.webp",
    "muscles": [
     "abs",
     "chest",
     "glutes",
     "shoulders",
     "triceps"
    ],
    "thumb": "img/t-planche-full-planche-91c7fb.webp"
   }
  ],
  "cover": "img/t-planche-full-planche-91c7fb.webp"
 },
 {
  "id": "handstand-push-up",
  "name": "Handstand push-up",
  "end_skill": "Freestanding handstand push-up for 3 reps",
  "kit": [
   "floor",
   "box",
   "wall",
   "raised blocks"
  ],
  "start_step": 1,
  "tick_rule": "Hit the target on two different days.",
  "note": "Put a mat or folded towel under your head for anything upside down. Finish step 9 of the handstand stream (a still 10-second handstand) before you start step 8 here.",
  "steps": [
   {
    "id": "pike-push-up",
    "group": "Basics",
    "name": "Pike push-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 8,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 8",
    "kit": [
     "floor"
    ],
    "why": "The same press as a handstand push-up, with part of your weight on your feet.",
    "how": [
     "Start in a push-up and walk your feet in until your hips are high.",
     "Lower your head to the floor just in front of your hands.",
     "Press back up to straight arms."
    ],
    "cues": [
     "Hips stay high",
     "Head goes in front of your hands",
     "Elbows point back",
     "Full lockout"
    ],
    "mistake": "Lowering your head between your hands. Move it forward so your head and hands make a triangle.",
    "alt": "Hips high in an upside-down V, lowering the head in front of the hands",
    "n": 1,
    "image": "img/handstand-push-up-648-pike-push-up-0efeb7.webp",
    "muscles": [
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/handstand-push-up-442-pike-push-up-1-731503.webp",
      "label": "Top",
      "alt": "Pike push-ups: top"
     },
     {
      "image": "img/handstand-push-up-442-pike-push-up-2-72d616.webp",
      "label": "Bottom",
      "alt": "Pike push-ups: bottom"
     }
    ],
    "thumb": "img/t-handstand-push-up-pike-push-up-0efeb7.webp"
   },
   {
    "id": "raised-pike-push-up",
    "group": "Basics",
    "name": "Pike push-ups, feet on a box",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 8,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 8",
    "kit": [
     "floor",
     "box"
    ],
    "why": "Puts more of your weight on your hands.",
    "how": [
     "Put your feet on a box about knee height.",
     "Walk your hands back until your hips are over your shoulders.",
     "Lower your head in front of your hands and press up."
    ],
    "cues": [
     "Hips over your shoulders",
     "Elbows point back",
     "Slow on the way down",
     "Legs as straight as you can"
    ],
    "mistake": "Sliding into a normal push-up. Keep your back close to upright.",
    "alt": "Pike push-up with feet on a box and head lowered to the floor",
    "n": 2,
    "image": "img/handstand-push-up-545-raised-pike-push-up-79a789.webp",
    "muscles": [
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/handstand-push-up-691-raised-pike-push-up-1-ed72dd.webp",
      "label": "Top",
      "alt": "Pike push-ups, feet on a box: top"
     },
     {
      "image": "img/handstand-push-up-691-raised-pike-push-up-2-ee21bc.webp",
      "label": "Bottom",
      "alt": "Pike push-ups, feet on a box: bottom"
     }
    ],
    "thumb": "img/t-handstand-push-up-raised-pike-push-up-79a789.webp"
   },
   {
    "id": "wall-handstand-lower",
    "group": "At the wall",
    "name": "Slow wall lowers",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 3,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 3, taking 5 seconds down",
    "kit": [
     "wall"
    ],
    "why": "You can lower with control before you can press back up.",
    "how": [
     "Get into a handstand facing the wall.",
     "Lower slowly until your head touches the mat, in front of your hands.",
     "Walk your feet down the wall to come out."
    ],
    "cues": [
     "Five seconds all the way",
     "Elbows point back, not out",
     "Body tight",
     "Touch gently"
    ],
    "mistake": "Falling through the last few centimetres. Stack mats under your head until you can control it.",
    "alt": "Facing the wall in a handstand, halfway down with elbows bent",
    "n": 3,
    "image": "img/handstand-push-up-936-wall-handstand-lower-0aff0a.webp",
    "muscles": [
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/handstand-push-up-618-wall-handstand-lower-1-7982ec.webp",
      "label": "Start",
      "alt": "Slow wall lowers: start"
     },
     {
      "image": "img/handstand-push-up-618-wall-handstand-lower-2-661642.webp",
      "label": "Halfway",
      "alt": "Slow wall lowers: halfway"
     },
     {
      "image": "img/handstand-push-up-618-wall-handstand-lower-3-d92079.webp",
      "label": "Finish",
      "alt": "Slow wall lowers: finish"
     }
    ],
    "thumb": "img/t-handstand-push-up-wall-handstand-lower-0aff0a.webp"
   },
   {
    "id": "wall-handstand-push-up",
    "group": "At the wall",
    "name": "Wall handstand push-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 5",
    "kit": [
     "wall"
    ],
    "why": "Your first full press upside down.",
    "how": [
     "Get into a handstand facing the wall.",
     "Lower until your head lightly touches the mat.",
     "Press straight back up and lock your arms."
    ],
    "cues": [
     "Head and hands make a triangle",
     "Elbows point back",
     "Bum and stomach tight",
     "Lock out every rep"
    ],
    "mistake": "Arching your back to help. Face the wall, not away from it, so your body stays straight.",
    "alt": "Handstand push-up facing the wall, head at the floor",
    "n": 4,
    "image": "img/handstand-push-up-618-wall-handstand-push-up-447f29.webp",
    "muscles": [
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/handstand-push-up-618-wall-handstand-push-up-1-f967e4.webp",
      "label": "Bottom",
      "alt": "Wall handstand push-ups: bottom"
     },
     {
      "image": "img/handstand-push-up-618-wall-handstand-push-up-2-672505.webp",
      "label": "Top",
      "alt": "Wall handstand push-ups: top"
     }
    ],
    "thumb": "img/t-handstand-push-up-wall-handstand-push-up-447f29.webp"
   },
   {
    "id": "deep-pike-push-up",
    "group": "Going deeper",
    "name": "Deep pike push-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 6,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 6",
    "kit": [
     "box",
     "raised blocks"
    ],
    "why": "Your head goes below your hands, which makes the press longer.",
    "how": [
     "Put your hands on two steady blocks or stacks of plates, feet on a box.",
     "Lower your head between the blocks, below your hands.",
     "Press back up to straight arms."
    ],
    "cues": [
     "Blocks can’t slide",
     "Elbows point back",
     "Go only as deep as you control",
     "Hips stay high"
    ],
    "mistake": "Bouncing at the bottom. Pause there for a moment.",
    "alt": "Pike push-up with hands on two blocks and head lowered between them",
    "n": 5,
    "image": "img/handstand-push-up-374-deep-pike-push-up-05cdfe.webp",
    "muscles": [
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/handstand-push-up-348-deep-pike-push-up-1-20e727.webp",
      "label": "Top",
      "alt": "Deep pike push-ups: top"
     },
     {
      "image": "img/handstand-push-up-348-deep-pike-push-up-2-fb0e2b.webp",
      "label": "Bottom",
      "alt": "Deep pike push-ups: bottom"
     }
    ],
    "thumb": "img/t-handstand-push-up-deep-pike-push-up-05cdfe.webp"
   },
   {
    "id": "deep-wall-handstand-push-up",
    "group": "Going deeper",
    "name": "Deep wall handstand push-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 3,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 3",
    "kit": [
     "wall",
     "raised blocks"
    ],
    "why": "After this, a normal-depth rep feels easy. That leaves you room to balance.",
    "how": [
     "Set two steady blocks near the wall and get into a handstand facing it.",
     "Lower your head between the blocks until it lightly touches the mat.",
     "Press all the way up."
    ],
    "cues": [
     "Start with low blocks",
     "Slow down, strong up",
     "Elbows point back",
     "Body tight"
    ],
    "mistake": "Going too deep too soon. Raise the blocks a few centimetres at a time.",
    "alt": "Handstand push-up at the wall with hands on blocks and head below hand height",
    "n": 6,
    "image": "img/handstand-push-up-203-deep-wall-handstand-push-up-968ad7.webp",
    "muscles": [
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/handstand-push-up-203-deep-wall-handstand-push-up-1-9c1633.webp",
      "label": "Bottom",
      "alt": "Deep wall handstand push-ups: bottom"
     },
     {
      "image": "img/handstand-push-up-203-deep-wall-handstand-push-up-2-653808.webp",
      "label": "Top",
      "alt": "Deep wall handstand push-ups: top"
     }
    ],
    "thumb": "img/t-handstand-push-up-deep-wall-handstand-push-up-968ad7.webp"
   },
   {
    "id": "headstand",
    "group": "Without the wall",
    "name": "Headstand",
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
     "floor"
    ],
    "why": "This is the bottom position of a free handstand push-up.",
    "how": [
     "Put your head on the mat in front of your hands to make a triangle.",
     "Walk your feet in and lift your legs slowly.",
     "Hold straight, pressing hard through your hands."
    ],
    "cues": [
     "Most of the weight in your hands",
     "Elbows bent and pointing back",
     "Legs together",
     "Tuck your chin and roll if you tip"
    ],
    "mistake": "Resting your weight on your neck. If you feel that, push harder or come down.",
    "alt": "Headstand with head and hands in a triangle and legs straight up",
    "n": 7,
    "image": "img/handstand-push-up-221-headstand-92e678.webp",
    "muscles": [
     "chest",
     "shoulders",
     "triceps"
    ],
    "thumb": "img/t-handstand-push-up-headstand-92e678.webp"
   },
   {
    "id": "headstand-press",
    "group": "Without the wall",
    "name": "Headstand press to handstand",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 2,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 2",
    "kit": [
     "floor"
    ],
    "why": "The pressing half, with your balance already set.",
    "how": [
     "Start in a headstand with your legs wide.",
     "Lean slightly forward and press hard.",
     "Lock your arms in a handstand and find your balance."
    ],
    "cues": [
     "Press the floor away",
     "Shoulders move back over your hands",
     "Legs wide helps you balance",
     "Have clear space around you"
    ],
    "mistake": "Kicking your legs to get up. The push has to come from your shoulders.",
    "alt": "Pressing from a wide-legged headstand up to a handstand",
    "n": 8,
    "image": "img/handstand-push-up-156-headstand-press-f241b4.webp",
    "muscles": [
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/handstand-push-up-296-headstand-press-1-9718ce.webp",
      "label": "Start",
      "alt": "Headstand press to handstand: start"
     },
     {
      "image": "img/handstand-push-up-296-headstand-press-2-8db3ad.webp",
      "label": "Finish",
      "alt": "Headstand press to handstand: finish"
     }
    ],
    "thumb": "img/t-handstand-push-up-headstand-press-f241b4.webp"
   },
   {
    "id": "free-handstand-lower",
    "group": "Without the wall",
    "name": "Slow free lowers",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 2,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 × 2, taking 5 seconds down",
    "kit": [
     "floor"
    ],
    "why": "The lowering half, balanced all the way.",
    "how": [
     "Hold a still handstand.",
     "Lean your shoulders forward as your elbows bend.",
     "Lower to a headstand without falling into it."
    ],
    "cues": [
     "Shoulders go forward",
     "Fingers control the balance",
     "Elbows point back",
     "Body in one line"
    ],
    "mistake": "Going straight down. Your shoulders have to move forward or you’ll tip over.",
    "alt": "Lowering from a free handstand with elbows bent, halfway down",
    "n": 9,
    "image": "img/handstand-push-up-837-free-handstand-lower-7caf3b.webp",
    "muscles": [
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/handstand-push-up-36-free-handstand-lower-1-02eebc.webp",
      "label": "Start",
      "alt": "Slow free lowers: start"
     },
     {
      "image": "img/handstand-push-up-36-free-handstand-lower-2-06e8a0.webp",
      "label": "Halfway",
      "alt": "Slow free lowers: halfway"
     },
     {
      "image": "img/handstand-push-up-36-free-handstand-lower-3-6e8ea9.webp",
      "label": "Finish",
      "alt": "Slow free lowers: finish"
     }
    ],
    "thumb": "img/t-handstand-push-up-free-handstand-lower-7caf3b.webp"
   },
   {
    "id": "handstand-push-up",
    "group": "End skill",
    "name": "Freestanding handstand push-up",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 3,
     "seconds": null,
     "per_side": false,
     "note": ""
    },
    "target_text": "3 reps",
    "kit": [
     "floor"
    ],
    "why": "The end skill: strength and balance at once.",
    "how": [
     "Hold a still handstand.",
     "Lower with control until your head lightly touches.",
     "Press back up to straight arms without moving your hands."
    ],
    "cues": [
     "Lean forward going down",
     "Push back going up",
     "Hands don’t move",
     "Finish each rep still"
    ],
    "mistake": "Rushing the next rep. Find your balance at the top before you lower again.",
    "alt": "Freestanding handstand push-up, halfway with elbows bent",
    "n": 10,
    "image": "img/handstand-push-up-837-handstand-push-up-bbb01e.webp",
    "muscles": [
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/handstand-push-up-36-handstand-push-up-1-1441f1.webp",
      "label": "Bottom",
      "alt": "Freestanding handstand push-up: bottom"
     },
     {
      "image": "img/handstand-push-up-36-handstand-push-up-2-91c010.webp",
      "label": "Halfway",
      "alt": "Freestanding handstand push-up: halfway"
     },
     {
      "image": "img/handstand-push-up-36-handstand-push-up-3-8f7fbf.webp",
      "label": "Top",
      "alt": "Freestanding handstand push-up: top"
     }
    ],
    "thumb": "img/t-handstand-push-up-handstand-push-up-bbb01e.webp"
   }
  ],
  "cover": "img/t-handstand-push-up-handstand-push-up-bbb01e.webp"
 }
];
const IMAGES = ["img/t-handstand-hollow-plank-362b95.webp", "img/handstand-856-hollow-plank-362b95.webp", "img/handstand-276-hollow-plank-bad-95b460.webp", "img/t-handstand-pike-hold-90d732.webp", "img/handstand-718-pike-hold-90d732.webp", "img/handstand-801-pike-hold-bad-d02d44.webp", "img/t-handstand-wall-walk-0efae4.webp", "img/handstand-129-wall-walk-0efae4.webp", "img/handstand-129-wall-walk-1-e68689.webp", "img/handstand-129-wall-walk-2-949e57.webp", "img/handstand-129-wall-walk-3-1a7522.webp", "img/t-handstand-chest-to-wall-cf2259.webp", "img/handstand-477-chest-to-wall-cf2259.webp", "img/handstand-312-chest-to-wall-bad-426b7d.webp", "img/t-handstand-cartwheel-exit-54b6f6.webp", "img/handstand-915-cartwheel-exit-54b6f6.webp", "img/handstand-513-cartwheel-exit-1-2beaf7.webp", "img/handstand-513-cartwheel-exit-2-1a0776.webp", "img/handstand-513-cartwheel-exit-3-9de43e.webp", "img/t-handstand-toe-pulls-b8d8af.webp", "img/handstand-992-toe-pulls-b8d8af.webp", "img/handstand-992-toe-pulls-1-6834d2.webp", "img/handstand-992-toe-pulls-2-65e0b1.webp", "img/t-handstand-heel-pulls-8e680e.webp", "img/handstand-474-heel-pulls-8e680e.webp", "img/handstand-474-heel-pulls-1-880ff3.webp", "img/handstand-474-heel-pulls-2-85a738.webp", "img/handstand-680-heel-pulls-bad-973f06.webp", "img/t-handstand-kick-up-815b1e.webp", "img/handstand-391-kick-up-815b1e.webp", "img/handstand-449-kick-up-1-788596.webp", "img/handstand-449-kick-up-2-f9f1c6.webp", "img/handstand-449-kick-up-3-ced443.webp", "img/t-handstand-still-handstand-10-ce4cbe.webp", "img/handstand-242-still-handstand-10-ce4cbe.webp", "img/handstand-609-still-handstand-10-bad-ec7fec.webp", "img/t-handstand-tuck-straddle-handstand-750922.webp", "img/handstand-566-tuck-straddle-handstand-750922.webp", "img/handstand-77-tuck-straddle-handstand-1-1d8de8.webp", "img/handstand-77-tuck-straddle-handstand-2-9bd48b.webp", "img/t-handstand-still-handstand-30-34dbec.webp", "img/handstand-333-still-handstand-30-34dbec.webp", "img/t-handstand-straddle-lower-2d9671.webp", "img/handstand-217-straddle-lower-2d9671.webp", "img/handstand-114-straddle-lower-1-96341a.webp", "img/handstand-114-straddle-lower-2-a22ef0.webp", "img/handstand-114-straddle-lower-3-8cc89d.webp", "img/t-handstand-l-sit-to-handstand-34fc84.webp", "img/handstand-281-l-sit-to-handstand-34fc84.webp", "img/handstand-394-l-sit-to-handstand-1-753cd5.webp", "img/handstand-394-l-sit-to-handstand-2-ae43dc.webp", "img/handstand-394-l-sit-to-handstand-3-187caf.webp", "img/handstand-394-l-sit-to-handstand-4-41b03e.webp", "img/t-l-sit-support-hold-558314.webp", "img/l-sit-902-support-hold-558314.webp", "img/t-l-sit-tuck-l-sit-964178.webp", "img/l-sit-828-tuck-l-sit-964178.webp", "img/t-l-sit-one-leg-l-sit-3b7c11.webp", "img/l-sit-173-one-leg-l-sit-3b7c11.webp", "img/t-l-sit-seated-leg-lift-4d057e.webp", "img/l-sit-207-seated-leg-lift-4d057e.webp", "img/l-sit-504-seated-leg-lift-1-a57b16.webp", "img/l-sit-504-seated-leg-lift-2-0265c1.webp", "img/t-l-sit-hanging-leg-raise-9362fe.webp", "img/l-sit-833-hanging-leg-raise-9362fe.webp", "img/l-sit-166-hanging-leg-raise-1-cf34f2.webp", "img/l-sit-166-hanging-leg-raise-2-f3b748.webp", "img/t-l-sit-l-sit-bars-a77a86.webp", "img/l-sit-173-l-sit-bars-a77a86.webp", "img/t-l-sit-tuck-l-sit-floor-0e9a1b.webp", "img/l-sit-214-tuck-l-sit-floor-0e9a1b.webp", "img/t-l-sit-l-sit-floor-941af0.webp", "img/l-sit-643-l-sit-floor-941af0.webp", "img/t-muscle-up-scapular-pull-2ffc51.webp", "img/muscle-up-740-scapular-pull-2ffc51.webp", "img/muscle-up-210-scapular-pull-1-d8f0c1.webp", "img/muscle-up-210-scapular-pull-2-ae3441.webp", "img/t-muscle-up-pull-up-7c4ae2.webp", "img/muscle-up-695-pull-up-7c4ae2.webp", "img/muscle-up-333-pull-up-1-9b90ef.webp", "img/muscle-up-333-pull-up-2-5bef3e.webp", "img/t-muscle-up-straight-bar-dip-5ce06a.webp", "img/muscle-up-293-straight-bar-dip-5ce06a.webp", "img/muscle-up-548-straight-bar-dip-1-5018df.webp", "img/muscle-up-548-straight-bar-dip-2-e91339.webp", "img/t-muscle-up-chest-to-bar-56cd28.webp", "img/muscle-up-378-chest-to-bar-56cd28.webp", "img/muscle-up-395-chest-to-bar-1-1173ff.webp", "img/muscle-up-395-chest-to-bar-2-6ce01d.webp", "img/t-muscle-up-high-pull-up-84c520.webp", "img/muscle-up-667-high-pull-up-84c520.webp", "img/muscle-up-76-high-pull-up-1-70a6fa.webp", "img/muscle-up-76-high-pull-up-2-529d8e.webp", "img/t-muscle-up-band-muscle-up-1c518d.webp", "img/muscle-up-696-band-muscle-up-1c518d.webp", "img/muscle-up-623-band-muscle-up-1-87eac4.webp", "img/muscle-up-623-band-muscle-up-2-947b8c.webp", "img/muscle-up-623-band-muscle-up-3-f3a0a4.webp", "img/t-muscle-up-muscle-up-negative-7c1c00.webp", "img/muscle-up-293-muscle-up-negative-7c1c00.webp", "img/muscle-up-183-muscle-up-negative-1-a3d053.webp", "img/muscle-up-183-muscle-up-negative-2-b4d65c.webp", "img/muscle-up-183-muscle-up-negative-3-46ed62.webp", "img/t-muscle-up-muscle-up-3490dd.webp", "img/muscle-up-413-muscle-up-3490dd.webp", "img/muscle-up-764-muscle-up-1-9f2d88.webp", "img/muscle-up-764-muscle-up-2-7b11c0.webp", "img/muscle-up-764-muscle-up-3-69a0c6.webp", "img/muscle-up-764-muscle-up-4-f07a82.webp", "img/t-muscle-up-false-grip-pull-up-3007bb.webp", "img/muscle-up-735-false-grip-pull-up-3007bb.webp", "img/muscle-up-260-false-grip-pull-up-1-96ac3c.webp", "img/muscle-up-260-false-grip-pull-up-2-ffa75d.webp", "img/t-muscle-up-strict-muscle-up-8d0011.webp", "img/muscle-up-433-strict-muscle-up-8d0011.webp", "img/muscle-up-577-strict-muscle-up-1-89a75c.webp", "img/muscle-up-577-strict-muscle-up-2-ca4f8f.webp", "img/muscle-up-577-strict-muscle-up-3-4e0be0.webp", "img/muscle-up-577-strict-muscle-up-4-47eae9.webp", "img/t-front-lever-hollow-hold-7766c1.webp", "img/front-lever-289-hollow-hold-7766c1.webp", "img/t-front-lever-inverted-hang-bb7047.webp", "img/front-lever-291-inverted-hang-bb7047.webp", "img/t-front-lever-tuck-front-lever-7fcdf2.webp", "img/front-lever-359-tuck-front-lever-7fcdf2.webp", "img/t-front-lever-tuck-lever-raise-c79e3e.webp", "img/front-lever-359-tuck-lever-raise-c79e3e.webp", "img/front-lever-680-tuck-lever-raise-1-c893cf.webp", "img/front-lever-680-tuck-lever-raise-2-178b9f.webp", "img/t-front-lever-advanced-tuck-lever-e52bbc.webp", "img/front-lever-927-advanced-tuck-lever-e52bbc.webp", "img/t-front-lever-advanced-tuck-row-94baed.webp", "img/front-lever-18-advanced-tuck-row-94baed.webp", "img/front-lever-192-advanced-tuck-row-1-0f2174.webp", "img/front-lever-192-advanced-tuck-row-2-f1dc73.webp", "img/t-front-lever-one-leg-lever-722341.webp", "img/front-lever-452-one-leg-lever-722341.webp", "img/t-front-lever-lever-lower-ee2a4e.webp", "img/front-lever-778-lever-lower-ee2a4e.webp", "img/front-lever-867-lever-lower-1-c8bacb.webp", "img/front-lever-867-lever-lower-2-e43066.webp", "img/front-lever-867-lever-lower-3-29b21d.webp", "img/t-front-lever-straddle-front-lever-fee693.webp", "img/front-lever-879-straddle-front-lever-fee693.webp", "img/t-front-lever-full-front-lever-226169.webp", "img/front-lever-162-full-front-lever-226169.webp", "img/t-planche-scapular-push-up-343530.webp", "img/planche-259-scapular-push-up-343530.webp", "img/planche-357-scapular-push-up-1-2d1781.webp", "img/planche-357-scapular-push-up-2-dcd9d2.webp", "img/t-planche-planche-lean-f7b29f.webp", "img/planche-443-planche-lean-f7b29f.webp", "img/t-planche-frog-stand-ef240a.webp", "img/planche-825-frog-stand-ef240a.webp", "img/t-planche-pseudo-planche-push-up-6d3408.webp", "img/planche-962-pseudo-planche-push-up-6d3408.webp", "img/planche-521-pseudo-planche-push-up-1-af20ae.webp", "img/planche-521-pseudo-planche-push-up-2-952684.webp", "img/t-planche-raised-planche-lean-a1f9bc.webp", "img/planche-455-raised-planche-lean-a1f9bc.webp", "img/t-planche-tuck-planche-d5a938.webp", "img/planche-936-tuck-planche-d5a938.webp", "img/t-planche-advanced-tuck-planche-dfcd96.webp", "img/planche-916-advanced-tuck-planche-dfcd96.webp", "img/t-planche-one-leg-planche-826be6.webp", "img/planche-219-one-leg-planche-826be6.webp", "img/t-planche-straddle-planche-1e6da9.webp", "img/planche-362-straddle-planche-1e6da9.webp", "img/t-planche-full-planche-91c7fb.webp", "img/planche-530-full-planche-91c7fb.webp", "img/t-handstand-push-up-pike-push-up-0efeb7.webp", "img/handstand-push-up-648-pike-push-up-0efeb7.webp", "img/handstand-push-up-442-pike-push-up-1-731503.webp", "img/handstand-push-up-442-pike-push-up-2-72d616.webp", "img/t-handstand-push-up-raised-pike-push-up-79a789.webp", "img/handstand-push-up-545-raised-pike-push-up-79a789.webp", "img/handstand-push-up-691-raised-pike-push-up-1-ed72dd.webp", "img/handstand-push-up-691-raised-pike-push-up-2-ee21bc.webp", "img/t-handstand-push-up-wall-handstand-lower-0aff0a.webp", "img/handstand-push-up-936-wall-handstand-lower-0aff0a.webp", "img/handstand-push-up-618-wall-handstand-lower-1-7982ec.webp", "img/handstand-push-up-618-wall-handstand-lower-2-661642.webp", "img/handstand-push-up-618-wall-handstand-lower-3-d92079.webp", "img/t-handstand-push-up-wall-handstand-push-up-447f29.webp", "img/handstand-push-up-618-wall-handstand-push-up-447f29.webp", "img/handstand-push-up-618-wall-handstand-push-up-1-f967e4.webp", "img/handstand-push-up-618-wall-handstand-push-up-2-672505.webp", "img/t-handstand-push-up-deep-pike-push-up-05cdfe.webp", "img/handstand-push-up-374-deep-pike-push-up-05cdfe.webp", "img/handstand-push-up-348-deep-pike-push-up-1-20e727.webp", "img/handstand-push-up-348-deep-pike-push-up-2-fb0e2b.webp", "img/t-handstand-push-up-deep-wall-handstand-push-up-968ad7.webp", "img/handstand-push-up-203-deep-wall-handstand-push-up-968ad7.webp", "img/handstand-push-up-203-deep-wall-handstand-push-up-1-9c1633.webp", "img/handstand-push-up-203-deep-wall-handstand-push-up-2-653808.webp", "img/t-handstand-push-up-headstand-92e678.webp", "img/handstand-push-up-221-headstand-92e678.webp", "img/t-handstand-push-up-headstand-press-f241b4.webp", "img/handstand-push-up-156-headstand-press-f241b4.webp", "img/handstand-push-up-296-headstand-press-1-9718ce.webp", "img/handstand-push-up-296-headstand-press-2-8db3ad.webp", "img/t-handstand-push-up-free-handstand-lower-7caf3b.webp", "img/handstand-push-up-837-free-handstand-lower-7caf3b.webp", "img/handstand-push-up-36-free-handstand-lower-1-02eebc.webp", "img/handstand-push-up-36-free-handstand-lower-2-06e8a0.webp", "img/handstand-push-up-36-free-handstand-lower-3-6e8ea9.webp", "img/t-handstand-push-up-handstand-push-up-bbb01e.webp", "img/handstand-push-up-837-handstand-push-up-bbb01e.webp", "img/handstand-push-up-36-handstand-push-up-1-1441f1.webp", "img/handstand-push-up-36-handstand-push-up-2-91c010.webp", "img/handstand-push-up-36-handstand-push-up-3-8f7fbf.webp"];
const VERSION = 'fb5a62ed71';
