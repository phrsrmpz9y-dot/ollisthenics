const STREAMS = [
 {
  "id": "planche",
  "version": 2,
  "name": "Planche",
  "end_skill": "Full planche for 5 seconds",
  "kit": [
   "floor",
   "raised blocks"
  ],
  "tick_rule": "Hit the target on two different days.",
  "note": "The hardest hold here, so there’s nothing to add beyond it. It usually takes years, and being light helps a lot. Do the warm-up first, and stop if your wrists or elbows hurt.",
  "steps": [
   {
    "id": "pseudo-planche-push-up",
    "group": "Tuck",
    "name": "Leaning push-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 12,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 12",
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
    "target_changed": true,
    "n": 1,
    "move_on": "You can do 3 sets of 12 with your shoulders in front of your hands the whole time.",
    "thumb": "img/t-planche-pseudo-planche-push-up-6d3408.webp"
   },
   {
    "id": "tuck-planche",
    "group": "Tuck",
    "name": "Tuck planche",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 15,
     "per_side": false
    },
    "target_text": "3 × 15 seconds",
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
    "image": "img/planche-936-tuck-planche-d5a938.webp",
    "muscles": [
     "abs",
     "chest",
     "shoulders",
     "triceps"
    ],
    "target_changed": true,
    "n": 2,
    "move_on": "You can hold 15 seconds, 3 times in one session, with locked elbows and your hips at shoulder height.",
    "thumb": "img/t-planche-tuck-planche-d5a938.webp"
   },
   {
    "id": "tuck-planche-push-up",
    "group": "Tuck",
    "name": "Tuck planche push-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 5",
    "kit": [
     "floor",
     "raised blocks"
    ],
    "why": "Presses build the strength that holds alone don’t.",
    "how": [
     "Hold a tuck planche with your hands on two steady blocks or low bars.",
     "Bend your elbows and lower until your upper arms are level.",
     "Press back to straight arms with your feet still off the floor."
    ],
    "cues": [
     "Keep the lean",
     "Hips stay as high as your shoulders",
     "Elbows close",
     "Push out at the top"
    ],
    "mistake": "Drifting back as you press. Keep your shoulders in front of your hands.",
    "alt": "Tuck planche lowered on bent arms, feet off the floor",
    "n": 3,
    "image": "img/planche-514-tuck-planche-push-up-13de35.webp",
    "muscles": [
     "abs",
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/planche-865-tuck-planche-push-up-1-51848e.webp",
      "label": "Top",
      "alt": "Tuck planche push-ups: top"
     },
     {
      "image": "img/planche-865-tuck-planche-push-up-2-a1bff8.webp",
      "label": "Bottom",
      "alt": "Tuck planche push-ups: bottom"
     }
    ],
    "move_on": "You can do 3 sets of 5, down until your upper arms are level, without your feet touching.",
    "thumb": "img/t-planche-tuck-planche-push-up-13de35.webp"
   },
   {
    "id": "advanced-tuck-planche",
    "group": "Open up",
    "name": "Advanced tuck planche",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 10,
     "per_side": false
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
    "image": "img/planche-916-advanced-tuck-planche-dfcd96.webp",
    "muscles": [
     "abs",
     "chest",
     "shoulders",
     "triceps"
    ],
    "n": 4,
    "move_on": "You can hold 10 seconds, 3 times in one session, with locked elbows, a flat back and level hips.",
    "thumb": "img/t-planche-advanced-tuck-planche-dfcd96.webp"
   },
   {
    "id": "advanced-tuck-planche-push-up",
    "group": "Open up",
    "name": "Advanced tuck push-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 5",
    "kit": [
     "floor",
     "raised blocks"
    ],
    "why": "The same press with a longer lever.",
    "how": [
     "Hold a flat-backed tuck planche on two steady blocks or low bars.",
     "Lower slowly until your upper arms are level.",
     "Press up without your hips dropping."
    ],
    "cues": [
     "Flat back",
     "Lean forward as you lower",
     "Elbows close",
     "Slow on the way down"
    ],
    "mistake": "Pulling your knees in to finish the rep. Do fewer and keep the shape.",
    "alt": "Flat-backed tuck planche lowered on bent arms",
    "n": 5,
    "image": "img/planche-193-advanced-tuck-planche-push-up-14bfd5.webp",
    "muscles": [
     "abs",
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/planche-469-advanced-tuck-planche-push-up-1-a111c6.webp",
      "label": "Top",
      "alt": "Advanced tuck push-ups: top"
     },
     {
      "image": "img/planche-469-advanced-tuck-planche-push-up-2-c5340b.webp",
      "label": "Bottom",
      "alt": "Advanced tuck push-ups: bottom"
     }
    ],
    "move_on": "You can do 3 sets of 5 with a flat back, without pulling your knees in or touching down.",
    "thumb": "img/t-planche-advanced-tuck-planche-push-up-14bfd5.webp"
   },
   {
    "id": "one-leg-planche",
    "group": "Open up",
    "name": "One-leg planche",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 8,
     "per_side": true
    },
    "target_text": "3 × 8 seconds each side",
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
    "image": "img/planche-219-one-leg-planche-826be6.webp",
    "muscles": [
     "abs",
     "chest",
     "glutes",
     "shoulders",
     "triceps"
    ],
    "target_changed": true,
    "n": 6,
    "move_on": "You can hold 8 seconds on each side, 3 times in one session, with the straight leg level and elbows locked.",
    "thumb": "img/t-planche-one-leg-planche-826be6.webp"
   },
   {
    "id": "straddle-planche",
    "group": "Straight legs",
    "name": "Straddle planche",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 8,
     "per_side": false
    },
    "target_text": "3 × 8 seconds",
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
    "image": "img/planche-362-straddle-planche-1e6da9.webp",
    "muscles": [
     "abs",
     "chest",
     "glutes",
     "shoulders",
     "triceps"
    ],
    "target_changed": true,
    "n": 7,
    "move_on": "You can hold 8 seconds, 3 times in one session, with straight legs, level hips and locked elbows.",
    "thumb": "img/t-planche-straddle-planche-1e6da9.webp"
   },
   {
    "id": "planche-lower",
    "group": "Straight legs",
    "name": "Handstand to planche lowers",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 2,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 2, taking 5 seconds down",
    "kit": [
     "floor"
    ],
    "why": "You can lower through more than you can hold, and it links your handstand to your planche.",
    "how": [
     "Start in a handstand with your legs wide.",
     "Lean forward and lower your body in one piece with straight arms.",
     "Slow down as you get level, then put your feet down."
    ],
    "cues": [
     "Elbows locked",
     "Lean further as you lower",
     "Body in one line",
     "Slowest near level"
    ],
    "mistake": "Bending your arms halfway. Stop at the lowest point you can control.",
    "alt": "Lowering from a handstand towards a planche with straight arms and wide legs",
    "n": 8,
    "image": "img/planche-965-planche-lower-9a139e.webp",
    "muscles": [
     "abs",
     "chest",
     "glutes",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/planche-447-planche-lower-1-f500ad.webp",
      "label": "Start",
      "alt": "Handstand to planche lowers: start"
     },
     {
      "image": "img/planche-447-planche-lower-2-c4d11e.webp",
      "label": "Halfway",
      "alt": "Handstand to planche lowers: halfway"
     },
     {
      "image": "img/planche-447-planche-lower-3-2f7bc5.webp",
      "label": "Finish",
      "alt": "Handstand to planche lowers: finish"
     }
    ],
    "move_on": "You can do 3 sets of 2, each taking 5 seconds down to level, with locked elbows.",
    "thumb": "img/t-planche-planche-lower-9a139e.webp"
   },
   {
    "id": "full-planche",
    "group": "End skill",
    "name": "Full planche",
    "target": {
     "type": "hold",
     "sets": 1,
     "reps": null,
     "seconds": 5,
     "per_side": false
    },
    "target_text": "5 seconds",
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
    "image": "img/planche-530-full-planche-91c7fb.webp",
    "muscles": [
     "abs",
     "chest",
     "glutes",
     "shoulders",
     "triceps"
    ],
    "target_changed": true,
    "n": 9,
    "move_on": "You can hold 5 seconds with your legs together, elbows locked and body level.",
    "thumb": "img/t-planche-full-planche-91c7fb.webp"
   }
  ],
  "retired": [
   {
    "id": "scapular-push-up",
    "name": "Shoulder-blade push-ups",
    "type": "reps",
    "moved_to": null
   },
   {
    "id": "planche-lean",
    "name": "Planche lean",
    "type": "hold",
    "moved_to": "planche/pseudo-planche-push-up"
   },
   {
    "id": "frog-stand",
    "name": "Frog stand",
    "type": "hold",
    "moved_to": null
   },
   {
    "id": "raised-planche-lean",
    "name": "Planche lean, feet on a box",
    "type": "hold",
    "moved_to": "planche/tuck-planche"
   }
  ],
  "cover": "img/t-planche-full-planche-91c7fb.webp"
 },
 {
  "id": "handstand-push-up",
  "version": 2,
  "name": "Handstand push-up",
  "end_skill": "A 90-degree push-up",
  "kit": [
   "wall",
   "floor",
   "box",
   "raised blocks"
  ],
  "tick_rule": "Hit the target on two different days.",
  "note": "The end skill goes from a handstand down to a bent-arm planche and back up. Use a mat or folded towel under your head, and have a still 10-second handstand before step 5.",
  "steps": [
   {
    "id": "pike-push-up",
    "group": "Build up",
    "name": "Pike push-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 8,
     "seconds": null,
     "per_side": false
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
    "move_on": "You can do 3 sets of 8, head to the floor and arms locked at the top, with your hips high.",
    "n": 1,
    "thumb": "img/t-handstand-push-up-pike-push-up-0efeb7.webp"
   },
   {
    "id": "raised-pike-push-up",
    "group": "Build up",
    "name": "Pike push-ups, feet on a box",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 8,
     "seconds": null,
     "per_side": false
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
    "move_on": "You can do 3 sets of 8, head to the floor and arms locked at the top, with your hips over your shoulders.",
    "n": 2,
    "thumb": "img/t-handstand-push-up-raised-pike-push-up-79a789.webp"
   },
   {
    "id": "wall-handstand-push-up",
    "group": "Strength",
    "name": "Wall handstand push-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 8,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 8",
    "kit": [
     "wall"
    ],
    "why": "The pressing strength everything else here is built on.",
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
    "target_changed": true,
    "move_on": "You can do 3 sets of 8, head to the mat and arms locked at the top, without arching.",
    "n": 3,
    "thumb": "img/t-handstand-push-up-wall-handstand-push-up-447f29.webp"
   },
   {
    "id": "deep-wall-handstand-push-up",
    "group": "Strength",
    "name": "Deep wall handstand push-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 5",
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
    "target_changed": true,
    "move_on": "You can do 3 sets of 5, head to the mat between the blocks and arms locked at the top.",
    "n": 4,
    "thumb": "img/t-handstand-push-up-deep-wall-handstand-push-up-968ad7.webp"
   },
   {
    "id": "headstand-press",
    "group": "Free the wall",
    "name": "Headstand press to handstand",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 3,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 3",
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
    "target_changed": true,
    "move_on": "You can do 3 sets of 3, finishing with locked arms and balanced, without kicking.",
    "n": 5,
    "thumb": "img/t-handstand-push-up-headstand-press-f241b4.webp"
   },
   {
    "id": "free-handstand-lower",
    "group": "Free the wall",
    "name": "Slow free lowers",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 3,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 3, taking 5 seconds down",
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
    "target_changed": true,
    "move_on": "You can do 3 sets of 3, each taking 5 seconds down, without falling into the headstand.",
    "n": 6,
    "thumb": "img/t-handstand-push-up-free-handstand-lower-7caf3b.webp"
   },
   {
    "id": "handstand-push-up",
    "group": "Free the wall",
    "name": "Freestanding handstand push-up",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 5,
     "seconds": null,
     "per_side": false
    },
    "target_text": "5 reps",
    "kit": [
     "floor"
    ],
    "why": "Strength and balance at once. For most people this is the end goal, and here it’s the middle.",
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
    "target_changed": true,
    "move_on": "You can do 5 in one set without moving your hands, finding your balance at the top of each one.",
    "n": 7,
    "thumb": "img/t-handstand-push-up-handstand-push-up-bbb01e.webp"
   },
   {
    "id": "deep-handstand-push-up",
    "group": "90 degrees",
    "name": "Deep free handstand push-ups",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 3,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 reps",
    "kit": [
     "floor",
     "raised blocks"
    ],
    "why": "Full range with no wall, for strength to spare.",
    "how": [
     "Set two steady blocks and hold a still handstand on them.",
     "Lower your head between the blocks, below your hands.",
     "Press all the way back up."
    ],
    "cues": [
     "Blocks can’t slide",
     "Lean forward going down",
     "Elbows point back",
     "Finish each rep still"
    ],
    "mistake": "Losing balance at the bottom. Use lower blocks until you can pause there.",
    "alt": "Free handstand push-up on two blocks, halfway down",
    "move_on": "You can do 3 in one set, head below your hands, without losing your balance.",
    "n": 8,
    "image": "img/handstand-push-up-170-deep-handstand-push-up-5f26b3.webp",
    "muscles": [
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/handstand-push-up-685-deep-handstand-push-up-1-5e9337.webp",
      "label": "Bottom",
      "alt": "Deep free handstand push-ups: bottom"
     },
     {
      "image": "img/handstand-push-up-685-deep-handstand-push-up-2-c33963.webp",
      "label": "Halfway",
      "alt": "Deep free handstand push-ups: halfway"
     },
     {
      "image": "img/handstand-push-up-685-deep-handstand-push-up-3-39c4bf.webp",
      "label": "Top",
      "alt": "Deep free handstand push-ups: top"
     }
    ],
    "thumb": "img/t-handstand-push-up-deep-handstand-push-up-5f26b3.webp"
   },
   {
    "id": "bent-arm-planche",
    "group": "90 degrees",
    "name": "Bent-arm planche",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 8,
     "per_side": false
    },
    "target_text": "3 × 8 seconds",
    "kit": [
     "floor"
    ],
    "why": "This is the bottom of a 90-degree push-up.",
    "how": [
     "Start at the bottom of a leaning push-up.",
     "Lean forward until your feet come off the floor.",
     "Hold with your elbows at 90 degrees and your body level."
    ],
    "cues": [
     "Elbows close to your sides",
     "Lean until your feet float",
     "Bum squeezed",
     "Tuck one leg to make it easier"
    ],
    "mistake": "Resting your stomach on your elbows. Your arms should be beside your body, not under it.",
    "alt": "Body level off the floor on arms bent to 90 degrees",
    "move_on": "You can hold 8 seconds, 3 times in one session, with your body level and not resting on your elbows.",
    "n": 9,
    "image": "img/handstand-push-up-552-bent-arm-planche-9f5e69.webp",
    "muscles": [
     "abs",
     "chest",
     "shoulders",
     "triceps"
    ],
    "thumb": "img/t-handstand-push-up-bent-arm-planche-9f5e69.webp"
   },
   {
    "id": "ninety-degree-lower",
    "group": "90 degrees",
    "name": "90-degree lowers",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 3,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 3, taking 5 seconds down",
    "kit": [
     "floor"
    ],
    "why": "The way down builds the strength for the way up.",
    "how": [
     "Hold a still handstand.",
     "Lean forward and bend your elbows as your body tips to level.",
     "Stop in a bent-arm planche, then put your feet down."
    ],
    "cues": [
     "Shoulders move far forward",
     "Body in one line",
     "Slowest at the bottom",
     "Elbows close"
    ],
    "mistake": "Dropping the last part. Stop higher up and work down a bit at a time.",
    "alt": "Lowering from a handstand with bent arms, body halfway to level",
    "move_on": "You can do 3 sets of 3, each taking 5 seconds down, stopping level without dropping.",
    "n": 10,
    "image": "img/handstand-push-up-516-ninety-degree-lower-84f1f8.webp",
    "muscles": [
     "abs",
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/handstand-push-up-574-ninety-degree-lower-1-2567d1.webp",
      "label": "Start",
      "alt": "90-degree lowers: start"
     },
     {
      "image": "img/handstand-push-up-574-ninety-degree-lower-2-c9d504.webp",
      "label": "Halfway",
      "alt": "90-degree lowers: halfway"
     },
     {
      "image": "img/handstand-push-up-574-ninety-degree-lower-3-21ebeb.webp",
      "label": "Finish",
      "alt": "90-degree lowers: finish"
     }
    ],
    "thumb": "img/t-handstand-push-up-ninety-degree-lower-84f1f8.webp"
   },
   {
    "id": "ninety-degree-push-up",
    "group": "End skill",
    "name": "90-degree push-up",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 1,
     "seconds": null,
     "per_side": false
    },
    "target_text": "1 clean rep",
    "kit": [
     "floor"
    ],
    "why": "The end skill: from level to handstand on arm strength alone.",
    "how": [
     "Lower from a handstand to a bent-arm planche.",
     "Pause with your body level.",
     "Press and tip back up to a straight handstand."
    ],
    "cues": [
     "Push the floor behind you",
     "Body in one line",
     "Elbows close",
     "Finish still"
    ],
    "mistake": "Arching your back to throw your legs up. Squeeze your bum and press slower.",
    "alt": "90-degree push-up, body halfway between level and handstand on bent arms",
    "move_on": "You can do 1 full rep: handstand, down to level, back up to a still handstand, without arching or touching down.",
    "n": 11,
    "image": "img/handstand-push-up-516-ninety-degree-push-up-4780c3.webp",
    "muscles": [
     "abs",
     "chest",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/handstand-push-up-574-ninety-degree-push-up-1-09c76f.webp",
      "label": "Bottom",
      "alt": "90-degree push-up: bottom"
     },
     {
      "image": "img/handstand-push-up-574-ninety-degree-push-up-2-17802a.webp",
      "label": "Halfway",
      "alt": "90-degree push-up: halfway"
     },
     {
      "image": "img/handstand-push-up-574-ninety-degree-push-up-3-4656d8.webp",
      "label": "Top",
      "alt": "90-degree push-up: top"
     }
    ],
    "thumb": "img/t-handstand-push-up-ninety-degree-push-up-4780c3.webp"
   }
  ],
  "retired": [
   {
    "id": "wall-handstand-lower",
    "name": "Slow wall lowers",
    "type": "reps",
    "moved_to": "handstand-push-up/wall-handstand-push-up"
   },
   {
    "id": "deep-pike-push-up",
    "name": "Deep pike push-ups",
    "type": "reps",
    "moved_to": "handstand-push-up/deep-wall-handstand-push-up"
   },
   {
    "id": "headstand",
    "name": "Headstand",
    "type": "hold",
    "moved_to": "handstand-push-up/headstand-press"
   }
  ],
  "cover": "img/t-handstand-push-up-ninety-degree-push-up-4780c3.webp"
 },
 {
  "id": "front-lever",
  "version": 2,
  "name": "Front lever",
  "end_skill": "3 full front lever pull-ups",
  "kit": [
   "high bar"
  ],
  "tick_rule": "Hit the target on two different days.",
  "note": "You can touch the full lever for a moment. This builds it into a real hold, then you pull in it.",
  "steps": [
   {
    "id": "advanced-tuck-lever",
    "group": "Build the hold",
    "name": "Advanced tuck front lever",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 15,
     "per_side": false
    },
    "target_text": "3 × 15 seconds",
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
    "image": "img/front-lever-927-advanced-tuck-lever-e52bbc.webp",
    "muscles": [
     "abs",
     "glutes",
     "lats",
     "shoulders"
    ],
    "target_changed": true,
    "n": 1,
    "move_on": "You can hold 15 seconds, 3 times in one session, with a flat back and your hips level with your shoulders.",
    "thumb": "img/t-front-lever-advanced-tuck-lever-e52bbc.webp"
   },
   {
    "id": "one-leg-lever",
    "group": "Build the hold",
    "name": "One-leg front lever",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 10,
     "per_side": true
    },
    "target_text": "3 × 10 seconds each side",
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
    "image": "img/front-lever-452-one-leg-lever-722341.webp",
    "muscles": [
     "abs",
     "glutes",
     "lats",
     "shoulders"
    ],
    "target_changed": true,
    "n": 2,
    "move_on": "You can hold 10 seconds on each side, 3 times in one session, with the straight leg level with your back.",
    "thumb": "img/t-front-lever-one-leg-lever-722341.webp"
   },
   {
    "id": "advanced-tuck-row",
    "group": "Build the hold",
    "name": "Advanced tuck rows",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 8,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 8",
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
    "target_changed": true,
    "n": 3,
    "move_on": "You can do 3 sets of 8 with a flat back, without your hips dropping.",
    "thumb": "img/t-front-lever-advanced-tuck-row-94baed.webp"
   },
   {
    "id": "lever-lower",
    "group": "Build the hold",
    "name": "Slow lever lowers",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 5, taking 5 seconds down",
    "kit": [
     "high bar"
    ],
    "why": "You can lower more than you can hold, so this builds strength for the next step.",
    "how": [
     "Tuck and roll back until you’re upside down, then straighten your legs up.",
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
    "target_changed": true,
    "n": 4,
    "move_on": "You can do 3 sets of 5, each taking 5 seconds down, without folding at the hips.",
    "thumb": "img/t-front-lever-lever-lower-ee2a4e.webp"
   },
   {
    "id": "straddle-front-lever",
    "group": "Full lever",
    "name": "Straddle front lever",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 10,
     "per_side": false
    },
    "target_text": "3 × 10 seconds",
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
    "image": "img/front-lever-879-straddle-front-lever-fee693.webp",
    "muscles": [
     "abs",
     "glutes",
     "lats",
     "shoulders"
    ],
    "target_changed": true,
    "n": 5,
    "move_on": "You can hold 10 seconds, 3 times in one session, with straight legs and flat, level hips.",
    "thumb": "img/t-front-lever-straddle-front-lever-fee693.webp"
   },
   {
    "id": "full-front-lever",
    "group": "Full lever",
    "name": "Full front lever",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 5,
     "per_side": false
    },
    "target_text": "3 × 5 seconds",
    "kit": [
     "high bar"
    ],
    "why": "From half a second to a real hold: one straight line from shoulders to toes.",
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
    "image": "img/front-lever-162-full-front-lever-226169.webp",
    "muscles": [
     "abs",
     "glutes",
     "lats",
     "shoulders"
    ],
    "target_changed": true,
    "n": 6,
    "move_on": "You can hold 5 seconds, 3 times in one session, legs together, in one level line.",
    "thumb": "img/t-front-lever-full-front-lever-226169.webp"
   },
   {
    "id": "front-lever-raise",
    "group": "Move in it",
    "name": "Front lever raises",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 3,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 3",
    "kit": [
     "high bar"
    ],
    "why": "Lifting into the lever is far harder than holding it.",
    "how": [
     "Hang still with straight arms and legs.",
     "Push the bar down and raise your whole body in one line until it’s level.",
     "Pause for a second, then lower slowly."
    ],
    "cues": [
     "Arms locked",
     "Body in one line",
     "No swing",
     "Three seconds down"
    ],
    "mistake": "Bending at the hips to start. Squeeze your bum and lift everything together.",
    "alt": "Raising a straight body from a hang to a level front lever",
    "n": 7,
    "image": "img/front-lever-287-front-lever-raise-3a63f5.webp",
    "muscles": [
     "abs",
     "glutes",
     "lats",
     "shoulders"
    ],
    "frames": [
     {
      "image": "img/front-lever-787-front-lever-raise-1-7d4069.webp",
      "label": "Start",
      "alt": "Front lever raises: start"
     },
     {
      "image": "img/front-lever-787-front-lever-raise-2-97cee8.webp",
      "label": "Halfway",
      "alt": "Front lever raises: halfway"
     },
     {
      "image": "img/front-lever-787-front-lever-raise-3-ef8019.webp",
      "label": "Lift",
      "alt": "Front lever raises: lift"
     }
    ],
    "move_on": "You can do 3 sets of 3, reaching level every time, with locked arms and no swing.",
    "thumb": "img/t-front-lever-front-lever-raise-3a63f5.webp"
   },
   {
    "id": "straddle-lever-row",
    "group": "Move in it",
    "name": "Straddle lever pull-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 5",
    "kit": [
     "high bar"
    ],
    "why": "The end skill with your legs wide to take off some load.",
    "how": [
     "Hold a straddle front lever.",
     "Pull the bar towards your waist without tipping.",
     "Lower to straight arms and stay level."
    ],
    "cues": [
     "Body stays level",
     "Elbows go past your sides",
     "Pull to your waist",
     "Slow on the way down"
    ],
    "mistake": "Your chest coming up first. Pull towards your waist so you rise flat.",
    "alt": "Pulling up to the bar while level, legs straight and wide",
    "n": 8,
    "image": "img/front-lever-8-straddle-lever-row-3d2e43.webp",
    "muscles": [
     "abs",
     "biceps",
     "glutes",
     "lats",
     "shoulders"
    ],
    "frames": [
     {
      "image": "img/front-lever-538-straddle-lever-row-1-bba071.webp",
      "label": "Start",
      "alt": "Straddle lever pull-ups: start"
     },
     {
      "image": "img/front-lever-538-straddle-lever-row-2-f0b112.webp",
      "label": "Pull",
      "alt": "Straddle lever pull-ups: pull"
     }
    ],
    "move_on": "You can do 3 sets of 5, bar to your waist, with your body level the whole time.",
    "thumb": "img/t-front-lever-straddle-lever-row-3d2e43.webp"
   },
   {
    "id": "front-lever-pull-up",
    "group": "End skill",
    "name": "Front lever pull-ups",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 3,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 reps, body level",
    "kit": [
     "high bar"
    ],
    "why": "The end skill: a full front lever, and you pull up in it.",
    "how": [
     "Hold a full front lever.",
     "Pull the bar to your waist with your whole body level.",
     "Lower to straight arms without your hips dropping."
    ],
    "cues": [
     "Legs together",
     "Everything squeezed",
     "Pull to your waist",
     "Level the whole time"
    ],
    "mistake": "Hips dropping on the way down. That rep doesn’t count.",
    "alt": "Full front lever pulled up close to the bar, body level",
    "n": 9,
    "image": "img/front-lever-268-front-lever-pull-up-9359b3.webp",
    "muscles": [
     "abs",
     "biceps",
     "glutes",
     "lats",
     "shoulders"
    ],
    "frames": [
     {
      "image": "img/front-lever-256-front-lever-pull-up-1-66499b.webp",
      "label": "Start",
      "alt": "Front lever pull-ups: start"
     },
     {
      "image": "img/front-lever-256-front-lever-pull-up-2-44d872.webp",
      "label": "Pull",
      "alt": "Front lever pull-ups: pull"
     }
    ],
    "move_on": "You can do 3 in one set, bar to your waist, legs together, without your hips dropping.",
    "thumb": "img/t-front-lever-front-lever-pull-up-9359b3.webp"
   }
  ],
  "retired": [
   {
    "id": "hollow-hold",
    "name": "Hollow body hold",
    "type": "hold",
    "moved_to": null
   },
   {
    "id": "inverted-hang",
    "name": "Upside-down hang",
    "type": "hold",
    "moved_to": null
   },
   {
    "id": "tuck-front-lever",
    "name": "Tuck front lever",
    "type": "hold",
    "moved_to": "front-lever/advanced-tuck-lever"
   },
   {
    "id": "tuck-lever-raise",
    "name": "Tuck lever raises",
    "type": "reps",
    "moved_to": "front-lever/front-lever-raise"
   }
  ],
  "cover": "img/t-front-lever-front-lever-pull-up-9359b3.webp"
 },
 {
  "id": "muscle-up",
  "version": 2,
  "name": "Muscle-up",
  "end_skill": "3 strict L-sit muscle-ups",
  "kit": [
   "high bar",
   "weight belt"
  ],
  "tick_rule": "Hit the target on two different days.",
  "note": "You can get over the bar with a big leg kick. This builds the pull to do it without one, then takes away the swing, then adds weight and a leg hold.",
  "steps": [
   {
    "id": "chest-to-bar",
    "group": "Lose the kick",
    "name": "Chest-to-bar pull-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 5",
    "kit": [
     "high bar"
    ],
    "why": "Pulling this high is what replaces the leg kick.",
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
    "move_on": "You can do 3 sets of 5 from a still hang, chest touching the bar every time, with no kick.",
    "n": 1,
    "thumb": "img/t-muscle-up-chest-to-bar-56cd28.webp"
   },
   {
    "id": "muscle-up-negative",
    "group": "Lose the kick",
    "name": "Slow muscle-up lowers",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 3,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 3, taking 5 seconds down",
    "kit": [
     "high bar"
    ],
    "why": "Builds strength in the exact spot where muscle-ups get stuck.",
    "how": [
     "Get above the bar with straight arms. Kicking or jumping up is fine here.",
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
    "move_on": "You can do 3 sets of 3, each taking 5 seconds down, without dropping through the turn.",
    "n": 2,
    "thumb": "img/t-muscle-up-muscle-up-negative-7c1c00.webp"
   },
   {
    "id": "muscle-up",
    "group": "Lose the kick",
    "name": "Even muscle-up",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 5,
     "seconds": null,
     "per_side": false,
     "note": "Film a set from the front to check your elbows."
    },
    "target_text": "5 in a row, elbows over together",
    "kit": [
     "high bar"
    ],
    "why": "Your muscle-up without the big leg kick. A small swing is still fine.",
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
    "target_changed": true,
    "move_on": "You can do 5 in a row, with both elbows going over together and no knee kick.",
    "n": 3,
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
     "per_side": false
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
    "move_on": "You can do 3 sets of 5, chest near the bar, without your wrists slipping off the top.",
    "n": 4,
    "thumb": "img/t-muscle-up-false-grip-pull-up-3007bb.webp"
   },
   {
    "id": "strict-muscle-up",
    "group": "No swing",
    "name": "Strict muscle-up",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 5,
     "seconds": null,
     "per_side": false
    },
    "target_text": "5 reps, no swing",
    "kit": [
     "high bar"
    ],
    "why": "Only strength, from a dead stop. Most people who can do a muscle-up can’t do this.",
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
    "alt": "Strict muscle-up, chest rolling over the bar with still legs",
    "image": "img/muscle-up-293-strict-muscle-up-44a56b.webp",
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
    "target_changed": true,
    "move_on": "You can do 5 in one set, each from a still hang, with no kick or swing.",
    "n": 5,
    "thumb": "img/t-muscle-up-strict-muscle-up-44a56b.webp"
   },
   {
    "id": "l-sit-pull-up",
    "group": "Harder pulling",
    "name": "L-sit pull-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 8,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 8",
    "kit": [
     "high bar"
    ],
    "why": "Builds the pull and the leg hold together, ready for the end skill.",
    "how": [
     "Hang still and lift your straight legs until they’re level.",
     "Pull until your chin is over the bar without your legs moving.",
     "Lower to straight arms, legs still up."
    ],
    "cues": [
     "Legs stay level",
     "Knees locked",
     "Full range",
     "No swing"
    ],
    "mistake": "Legs dropping as you pull. End the set when they go below your hips.",
    "alt": "Pull-up with both straight legs held level in front",
    "move_on": "You can do 3 sets of 8, chin over the bar, with your legs level the whole time.",
    "n": 6,
    "image": "img/muscle-up-9-l-sit-pull-up-a8aaa9.webp",
    "muscles": [
     "abs",
     "biceps",
     "lats",
     "thighs",
     "traps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-613-l-sit-pull-up-1-1340cc.webp",
      "label": "Start",
      "alt": "L-sit pull-ups: start"
     },
     {
      "image": "img/muscle-up-613-l-sit-pull-up-2-ee3e9b.webp",
      "label": "Top",
      "alt": "L-sit pull-ups: top"
     }
    ],
    "thumb": "img/t-muscle-up-l-sit-pull-up-a8aaa9.webp"
   },
   {
    "id": "archer-pull-up",
    "group": "Harder pulling",
    "name": "Archer pull-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 4,
     "seconds": false,
     "per_side": true
    },
    "target_text": "3 × 4 each side",
    "kit": [
     "high bar"
    ],
    "why": "Puts most of your weight on one arm, which makes a normal muscle-up feel light.",
    "how": [
     "Hang with a very wide grip.",
     "Pull towards one hand while the other arm stays straight along the bar.",
     "Lower slowly, then go to the other side."
    ],
    "cues": [
     "Straight arm only guides",
     "Chin over the working hand",
     "Slow on the way down",
     "Shoulders level"
    ],
    "mistake": "Bending the straight arm to help. Bring that hand in a little instead.",
    "alt": "Pull-up towards one hand with the other arm straight along the bar",
    "move_on": "You can do 3 sets of 4 each side, chin over your hand, with the other arm straight.",
    "n": 7,
    "image": "img/muscle-up-614-archer-pull-up-46b124.webp",
    "muscles": [
     "biceps",
     "lats",
     "traps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-461-archer-pull-up-1-dc44a1.webp",
      "label": "Start",
      "alt": "Archer pull-ups: start"
     },
     {
      "image": "img/muscle-up-461-archer-pull-up-2-f985e8.webp",
      "label": "Top",
      "alt": "Archer pull-ups: top"
     }
    ],
    "thumb": "img/t-muscle-up-archer-pull-up-46b124.webp"
   },
   {
    "id": "weighted-muscle-up",
    "group": "Harder pulling",
    "name": "Weighted muscle-ups",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 3,
     "seconds": null,
     "per_side": false,
     "note": "With 10 kg. Work up from 5 kg."
    },
    "target_text": "3 × 3 with 10 kg",
    "kit": [
     "high bar",
     "weight belt"
    ],
    "why": "Raw strength to spare, so bodyweight reps get slower and cleaner.",
    "how": [
     "Hang the weight from a belt and let it stop swinging.",
     "Pull high and close to the bar.",
     "Turn over, press up and lower with control."
    ],
    "cues": [
     "Start with 5 kg",
     "Elbows over together",
     "Keep the weight still",
     "Rest 3 minutes between sets"
    ],
    "mistake": "Adding weight before your reps are even. If one elbow goes first, take weight off.",
    "alt": "Muscle-up at the turn with a weight plate hanging from a belt",
    "move_on": "You can do 3 sets of 3 with 10 kg, with both elbows going over together.",
    "n": 8,
    "image": "img/muscle-up-548-weighted-muscle-up-6a7f72.webp",
    "muscles": [
     "chest",
     "lats",
     "shoulders",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-962-weighted-muscle-up-1-cc5148.webp",
      "label": "Start",
      "alt": "Weighted muscle-ups: start"
     },
     {
      "image": "img/muscle-up-962-weighted-muscle-up-2-703dde.webp",
      "label": "Pull",
      "alt": "Weighted muscle-ups: pull"
     },
     {
      "image": "img/muscle-up-962-weighted-muscle-up-3-8c9b79.webp",
      "label": "Over the bar",
      "alt": "Weighted muscle-ups: over the bar"
     },
     {
      "image": "img/muscle-up-962-weighted-muscle-up-4-e635e5.webp",
      "label": "Top",
      "alt": "Weighted muscle-ups: top"
     }
    ],
    "thumb": "img/t-muscle-up-weighted-muscle-up-6a7f72.webp"
   },
   {
    "id": "l-sit-muscle-up",
    "group": "End skill",
    "name": "L-sit muscle-up",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 3,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 reps, legs level the whole way",
    "kit": [
     "high bar"
    ],
    "why": "The end skill: a strict muscle-up that can’t use your legs at all.",
    "how": [
     "Hang still with a false grip and lift your legs level.",
     "Pull steadily to your chest and roll both elbows over.",
     "Press to straight arms with your legs still level."
    ],
    "cues": [
     "Legs level from start to finish",
     "Knees locked",
     "Wrists on top",
     "Same speed all the way"
    ],
    "mistake": "Legs dipping at the turn. Work on slow lowers with your legs up.",
    "alt": "L-sit above the bar at the top of a muscle-up, arms straight",
    "move_on": "You can do 3 in one set from a still hang, with your legs level from start to finish.",
    "n": 9,
    "image": "img/muscle-up-969-l-sit-muscle-up-065b96.webp",
    "muscles": [
     "abs",
     "chest",
     "lats",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "frames": [
     {
      "image": "img/muscle-up-586-l-sit-muscle-up-1-374692.webp",
      "label": "Start",
      "alt": "L-sit muscle-up: start"
     },
     {
      "image": "img/muscle-up-586-l-sit-muscle-up-2-333692.webp",
      "label": "Pull",
      "alt": "L-sit muscle-up: pull"
     },
     {
      "image": "img/muscle-up-586-l-sit-muscle-up-3-c555a2.webp",
      "label": "Over the bar",
      "alt": "L-sit muscle-up: over the bar"
     },
     {
      "image": "img/muscle-up-586-l-sit-muscle-up-4-c1d77e.webp",
      "label": "Top",
      "alt": "L-sit muscle-up: top"
     }
    ],
    "thumb": "img/t-muscle-up-l-sit-muscle-up-065b96.webp"
   }
  ],
  "retired": [
   {
    "id": "scapular-pull",
    "name": "Shoulder-blade pulls",
    "type": "reps",
    "moved_to": null
   },
   {
    "id": "pull-up",
    "name": "Pull-ups",
    "type": "reps",
    "moved_to": null
   },
   {
    "id": "straight-bar-dip",
    "name": "Straight-bar dips",
    "type": "reps",
    "moved_to": null
   },
   {
    "id": "high-pull-up",
    "name": "Explosive high pull-ups",
    "type": "reps",
    "moved_to": "muscle-up/muscle-up"
   },
   {
    "id": "band-muscle-up",
    "name": "Band muscle-ups",
    "type": "reps",
    "moved_to": "muscle-up/muscle-up"
   }
  ],
  "cover": "img/t-muscle-up-l-sit-muscle-up-065b96.webp"
 },
 {
  "id": "handstand",
  "version": 2,
  "name": "Handstand",
  "end_skill": "One-arm handstand for 5 seconds each side",
  "kit": [
   "floor",
   "wall"
  ],
  "tick_rule": "Hit the target on two different days.",
  "note": "First your hands stop walking, then you hold longer, then you take one hand away. The one-arm part is slow, so expect it to take a year or more.",
  "steps": [
   {
    "id": "toe-pulls",
    "group": "Stop walking",
    "name": "Toe pulls",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": 5,
     "per_side": false
    },
    "target_text": "3 × 5, floating 5 seconds each",
    "kit": [
     "wall"
    ],
    "how": [
     "Get into a handstand facing the wall, with the heels of your hands 15–20 cm from it.",
     "Push tall, then slowly shift your shoulders just past your fingertips until your feet feel light.",
     "As your toes leave the wall, press your fingertips in to stop yourself tipping over.",
     "Press a little harder to bring your toes back."
    ],
    "cues": [
     "Shoulders lift you off, fingertips are the brakes",
     "Arms locked, ribs and bum tight",
     "Clear space behind you: if you tip, step one hand round and cartwheel down"
    ],
    "mistake": "Kicking or pushing off the wall. Shift your shoulders first, so your feet leave by themselves.",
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
    "muscles": [
     "abs",
     "forearms",
     "shoulders",
     "traps"
    ],
    "target_changed": true,
    "why": "This fixes the hand-walking: your fingers learn to do the balancing.",
    "n": 1,
    "move_on": "You can do 3 sets of 5, floating for 5 seconds each time, without kicking off the wall.",
    "easier": [
     "Keep your toes on and rock your weight into your fingers and back, 10 slow times.",
     "Float one foot with the other lightly on the wall, then swap.",
     "Float both feet for 1 to 2 seconds, then build up to 5."
    ],
    "thumb": "img/t-handstand-toe-pulls-b8d8af.webp"
   },
   {
    "id": "still-handstand-10",
    "group": "Stop walking",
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
    "muscles": [
     "abs",
     "forearms",
     "shoulders",
     "traps"
    ],
    "why": "The same handstand you have now, with your hands glued to the floor.",
    "n": 2,
    "move_on": "You can hold 10 seconds, 3 times in one session, without moving your hands.",
    "thumb": "img/t-handstand-still-handstand-10-ce4cbe.webp"
   },
   {
    "id": "tuck-straddle-handstand",
    "group": "Control",
    "name": "Tuck and straddle handstands",
    "target": {
     "type": "hold",
     "sets": 2,
     "reps": null,
     "seconds": 10,
     "per_side": false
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
    "muscles": [
     "abs",
     "forearms",
     "shoulders",
     "traps"
    ],
    "why": "Changing shape without falling proves you’re balancing, not just lucky.",
    "n": 3,
    "move_on": "You can hold 10 seconds tucked and 10 seconds with your legs wide, without moving your hands.",
    "thumb": "img/t-handstand-tuck-straddle-handstand-750922.webp"
   },
   {
    "id": "still-handstand-30",
    "group": "Control",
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
    "muscles": [
     "abs",
     "forearms",
     "shoulders",
     "traps"
    ],
    "why": "Long enough to need relaxed breathing and a straight line.",
    "n": 4,
    "move_on": "You can hold 30 seconds, 3 times in one session, without moving your hands.",
    "thumb": "img/t-handstand-still-handstand-30-34dbec.webp"
   },
   {
    "id": "straddle-lower",
    "group": "Press",
    "name": "Slow straddle lower",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 5,
     "seconds": 5,
     "per_side": false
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
    "muscles": [
     "abs",
     "forearms",
     "shoulders",
     "traps"
    ],
    "why": "Lowering slowly builds the strength for a clean press.",
    "n": 5,
    "move_on": "You can do 5 in a row, each taking 5 seconds down, with your arms locked.",
    "thumb": "img/t-handstand-straddle-lower-2d9671.webp"
   },
   {
    "id": "l-sit-to-handstand",
    "group": "Press",
    "name": "L-sit to handstand",
    "target": {
     "type": "reps",
     "sets": 1,
     "reps": 5,
     "seconds": 10,
     "per_side": false
    },
    "target_text": "5 clean reps, holding the last for 10 seconds",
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
    "muscles": [
     "abs",
     "forearms",
     "shoulders",
     "traps"
    ],
    "target_changed": true,
    "why": "You can already get up this way. Here it has to be slow, with straight arms.",
    "n": 6,
    "move_on": "You can do 5 in one session with locked arms and no jump, and hold the last one for 10 seconds.",
    "thumb": "img/t-handstand-l-sit-to-handstand-34fc84.webp"
   },
   {
    "id": "still-handstand-60",
    "group": "Towards one arm",
    "name": "One-minute handstand",
    "target": {
     "type": "hold",
     "sets": 1,
     "reps": null,
     "seconds": 60,
     "per_side": false
    },
    "target_text": "60 seconds without moving your hands",
    "kit": [
     "floor"
    ],
    "why": "One arm needs a two-arm handstand you hardly have to think about.",
    "how": [
     "Kick or press up and settle into your line.",
     "Breathe slowly and make tiny corrections with your fingers.",
     "Come down on purpose at 60 seconds."
    ],
    "cues": [
     "Hands planted",
     "Shoulders pushed up to your ears",
     "Legs squeezed together",
     "Small breaths"
    ],
    "mistake": "Hanging on by walking your hands. The hold ends when a hand moves.",
    "alt": "Straight free handstand seen from behind",
    "n": 7,
    "image": "img/handstand-588-still-handstand-60-a3e68c.webp",
    "muscles": [
     "abs",
     "forearms",
     "shoulders",
     "traps"
    ],
    "move_on": "You can hold 60 seconds in one go, without moving your hands.",
    "thumb": "img/t-handstand-still-handstand-60-a3e68c.webp"
   },
   {
    "id": "handstand-weight-shift",
    "group": "Towards one arm",
    "name": "Side-to-side weight shifts",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 5,
     "seconds": 3,
     "per_side": true
    },
    "target_text": "3 × 5 each side, pausing 3 seconds",
    "kit": [
     "floor"
    ],
    "why": "Teaches you to move your whole body over one hand.",
    "how": [
     "Open your legs wide in a handstand.",
     "Shift your hips over one hand until the other hand feels light.",
     "Pause for 3 seconds, then move back through the middle."
    ],
    "cues": [
     "Move from your hips",
     "Shoulder stays above your hand",
     "Working arm locked and tall",
     "Slow"
    ],
    "mistake": "Leaning so far that your shoulder goes past your hand. Stop when it’s directly above.",
    "alt": "Wide-legged handstand with the weight shifted onto one hand",
    "n": 8,
    "image": "img/handstand-6-handstand-weight-shift-23c400.webp",
    "muscles": [
     "abs",
     "forearms",
     "shoulders",
     "traps"
    ],
    "frames": [
     {
      "image": "img/handstand-679-handstand-weight-shift-1-22884d.webp",
      "label": "Middle",
      "alt": "Side-to-side weight shifts: middle"
     },
     {
      "image": "img/handstand-679-handstand-weight-shift-2-fd0435.webp",
      "label": "Shift",
      "alt": "Side-to-side weight shifts: shift"
     }
    ],
    "move_on": "You can do 3 sets of 5 each side, pausing for 3 seconds every time, with your working arm locked.",
    "thumb": "img/t-handstand-handstand-weight-shift-23c400.webp"
   },
   {
    "id": "fingertip-handstand",
    "group": "Towards one arm",
    "name": "Fingertip-assisted handstand",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 10,
     "per_side": true
    },
    "target_text": "3 × 10 seconds each side",
    "kit": [
     "floor"
    ],
    "why": "One arm holds you up while the other only steadies you.",
    "how": [
     "Shift your weight over one hand with your legs wide.",
     "Lift the other palm so only its fingertips touch.",
     "Use fewer fingers as it gets easier, down to one."
    ],
    "cues": [
     "Fingertips are only a guide",
     "Push tall through the working arm",
     "Look between your thumb and finger",
     "Hips stay over your hand"
    ],
    "mistake": "Pressing hard through the fingertips. Only drop a finger once it’s doing almost nothing.",
    "alt": "Handstand on one flat hand with the other hand on its fingertips",
    "n": 9,
    "image": "img/handstand-675-fingertip-handstand-52041d.webp",
    "muscles": [
     "abs",
     "forearms",
     "shoulders",
     "traps"
    ],
    "move_on": "You can hold 10 seconds on each side, 3 times in one session, with your fingertips barely pressing.",
    "thumb": "img/t-handstand-fingertip-handstand-52041d.webp"
   },
   {
    "id": "one-arm-handstand",
    "group": "End skill",
    "name": "One-arm handstand",
    "target": {
     "type": "hold",
     "sets": 1,
     "reps": null,
     "seconds": 5,
     "per_side": true
    },
    "target_text": "5 seconds each side",
    "kit": [
     "floor"
    ],
    "why": "The end skill: your whole body balanced over one hand.",
    "how": [
     "Start in a fingertip-assisted handstand.",
     "Let the last finger float off, then straighten that arm out to the side.",
     "Hold, then put the hand back down before you tip."
    ],
    "cues": [
     "Move the free arm slowly",
     "Shoulder over your hand",
     "Push tall",
     "Legs wide"
    ],
    "mistake": "Throwing the free arm out. It tips you over, so let it drift.",
    "alt": "One-arm handstand with the legs wide and the free arm out to the side",
    "n": 10,
    "image": "img/handstand-168-one-arm-handstand-426a9f.webp",
    "muscles": [
     "abs",
     "forearms",
     "shoulders",
     "traps"
    ],
    "move_on": "You can hold 5 seconds on each arm, with the other hand off the floor and your working hand still.",
    "thumb": "img/t-handstand-one-arm-handstand-426a9f.webp"
   }
  ],
  "retired": [
   {
    "id": "hollow-plank",
    "name": "Hollow plank",
    "type": "hold",
    "moved_to": null
   },
   {
    "id": "pike-hold",
    "name": "Pike hold on a box",
    "type": "hold",
    "moved_to": null
   },
   {
    "id": "wall-walk",
    "name": "Wall walk-up",
    "type": "reps",
    "moved_to": null
   },
   {
    "id": "chest-to-wall",
    "name": "Chest-to-wall handstand",
    "type": "hold",
    "moved_to": "handstand/toe-pulls"
   },
   {
    "id": "cartwheel-exit",
    "name": "Cartwheel exit",
    "type": "reps",
    "moved_to": null
   },
   {
    "id": "heel-pulls",
    "name": "Heel pulls",
    "type": "reps",
    "moved_to": "handstand/toe-pulls"
   },
   {
    "id": "kick-up",
    "name": "Kick up and stop",
    "type": "reps",
    "moved_to": "handstand/still-handstand-10"
   }
  ],
  "cover": "img/t-handstand-one-arm-handstand-426a9f.webp"
 },
 {
  "id": "l-sit",
  "version": 2,
  "name": "L-sit to V-sit",
  "end_skill": "V-sit on the floor for 5 seconds",
  "kit": [
   "floor",
   "high bar"
  ],
  "tick_rule": "Hit the target on two different days.",
  "note": "You already have the L-sit, so this makes it solid and then lifts your legs towards your face. Tight hamstrings hold most people back here, so stretch them after each session.",
  "steps": [
   {
    "id": "l-sit-floor",
    "group": "Solid L-sit",
    "name": "L-sit on the floor",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 20,
     "per_side": false
    },
    "target_text": "20 seconds, 3 times in a session",
    "kit": [
     "floor"
    ],
    "why": "Your starting point. V-sit work goes quicker once this is steady.",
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
    "image": "img/l-sit-643-l-sit-floor-941af0.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "n": 1,
    "move_on": "You can hold 20 seconds, 3 times in one session, with straight legs and your heels never touching.",
    "thumb": "img/t-l-sit-l-sit-floor-941af0.webp"
   },
   {
    "id": "pike-lift",
    "group": "Folding strength",
    "name": "Pike leg lifts",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 15,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 15",
    "kit": [
     "floor"
    ],
    "why": "Trains your hips to lift your legs when you’re already folded, which is what a V-sit needs.",
    "how": [
     "Sit with straight legs and put your hands on the floor beside your shins.",
     "Lift both heels off the floor.",
     "Pause for a second, then lower slowly."
    ],
    "cues": [
     "Knees locked",
     "Hands stay past your knees",
     "Small, strict lifts",
     "Cramp is normal, so shake it out"
    ],
    "mistake": "Rocking back to lift your legs. Move your hands closer to your knees if you can’t stay folded.",
    "alt": "Sitting folded forward with hands beside the shins, lifting both straight legs",
    "n": 2,
    "image": "img/l-sit-52-pike-lift-2ded50.webp",
    "muscles": [
     "abs",
     "thighs"
    ],
    "frames": [
     {
      "image": "img/l-sit-469-pike-lift-1-45a531.webp",
      "label": "Start",
      "alt": "Pike leg lifts: start"
     },
     {
      "image": "img/l-sit-469-pike-lift-2-30ca1f.webp",
      "label": "Lift",
      "alt": "Pike leg lifts: lift"
     }
    ],
    "move_on": "You can do 3 sets of 15 with locked knees, without rocking back.",
    "thumb": "img/t-l-sit-pike-lift-2ded50.webp"
   },
   {
    "id": "toes-to-bar",
    "group": "Folding strength",
    "name": "Strict toes-to-bar",
    "target": {
     "type": "reps",
     "sets": 3,
     "reps": 10,
     "seconds": null,
     "per_side": false
    },
    "target_text": "3 × 10",
    "kit": [
     "high bar"
    ],
    "why": "Closes the fold all the way under load.",
    "how": [
     "Hang completely still with straight arms.",
     "Lift your straight legs until your toes touch the bar.",
     "Lower for 3 seconds."
    ],
    "cues": [
     "No swing",
     "Legs straight",
     "Push the bar down as you lift",
     "Slow on the way down"
    ],
    "mistake": "Swinging into it. Pause at the bottom of every rep.",
    "alt": "Hanging from a bar with both straight legs lifted to touch it",
    "n": 3,
    "image": "img/l-sit-74-toes-to-bar-fe2815.webp",
    "muscles": [
     "abs",
     "lats",
     "thighs"
    ],
    "frames": [
     {
      "image": "img/l-sit-274-toes-to-bar-1-b345b2.webp",
      "label": "Start",
      "alt": "Strict toes-to-bar: start"
     },
     {
      "image": "img/l-sit-274-toes-to-bar-2-6cc37f.webp",
      "label": "Lift",
      "alt": "Strict toes-to-bar: lift"
     }
    ],
    "move_on": "You can do 3 sets of 10 with straight legs and no swing, touching the bar every time.",
    "thumb": "img/t-l-sit-toes-to-bar-fe2815.webp"
   },
   {
    "id": "straddle-l-sit",
    "group": "Folding strength",
    "name": "Straddle L-sit",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 15,
     "per_side": false
    },
    "target_text": "3 × 15 seconds",
    "kit": [
     "floor"
    ],
    "why": "Hands in front means your hips have to lift you, with no help from leaning back.",
    "how": [
     "Sit with your legs wide and both hands on the floor between them.",
     "Lean forward and push the floor away until your hips lift.",
     "Lift your heels and hold."
    ],
    "cues": [
     "Hands close together",
     "Lean forward over your hands",
     "Knees locked",
     "Legs as wide as you can"
    ],
    "mistake": "Lifting your legs before your hips. Push up first, then lift your heels.",
    "alt": "Balancing on two hands between wide, straight legs held off the floor",
    "n": 4,
    "image": "img/l-sit-952-straddle-l-sit-d1b639.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "move_on": "You can hold 15 seconds, 3 times in one session, with locked knees and nothing but your hands touching.",
    "thumb": "img/t-l-sit-straddle-l-sit-d1b639.webp"
   },
   {
    "id": "high-tuck-hold",
    "group": "V-sit",
    "name": "High tuck hold",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 15,
     "per_side": false
    },
    "target_text": "3 × 15 seconds",
    "kit": [
     "floor"
    ],
    "why": "The V-sit body position with your knees bent.",
    "how": [
     "Start in a tucked L-sit.",
     "Lean back a little and push your hips forward past your hands.",
     "Pull your knees up as high and close to your chest as you can."
    ],
    "cues": [
     "Hips forward",
     "Knees to your chest",
     "Arms locked",
     "Push down hard"
    ],
    "mistake": "Dropping your hips as you lean back. Keep pushing the floor away.",
    "alt": "Balancing on the hands leaning back, knees pulled high to the chest",
    "n": 5,
    "image": "img/l-sit-462-high-tuck-hold-7dbf3d.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "move_on": "You can hold 15 seconds, 3 times in one session, with your hips up and your knees at your chest.",
    "thumb": "img/t-l-sit-high-tuck-hold-7dbf3d.webp"
   },
   {
    "id": "one-leg-v-sit",
    "group": "V-sit",
    "name": "One-leg V-sit",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 8,
     "per_side": true
    },
    "target_text": "3 × 8 seconds each side",
    "kit": [
     "floor"
    ],
    "why": "Lets each leg get used to the height on its own.",
    "how": [
     "Hold a high tuck.",
     "Straighten one leg up and away from you.",
     "Lock the knee, hold, then change legs."
    ],
    "cues": [
     "Straight leg above hip height",
     "Other knee stays tight",
     "Hips forward",
     "Chest up"
    ],
    "mistake": "The straight leg dropping to level. Lift it higher, even with a small bend in the knee at first.",
    "alt": "Balancing on the hands with one leg straight up at an angle and one tucked",
    "n": 6,
    "image": "img/l-sit-286-one-leg-v-sit-853aa3.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "move_on": "You can hold 8 seconds on each side, 3 times in one session, with the straight leg above hip height.",
    "thumb": "img/t-l-sit-one-leg-v-sit-853aa3.webp"
   },
   {
    "id": "low-v-sit",
    "group": "V-sit",
    "name": "Low V-sit",
    "target": {
     "type": "hold",
     "sets": 3,
     "reps": null,
     "seconds": 8,
     "per_side": false
    },
    "target_text": "3 × 8 seconds",
    "kit": [
     "floor"
    ],
    "why": "Both legs straight, halfway between an L and a V.",
    "how": [
     "Start in an L-sit.",
     "Lean back slightly as you push your hips forward.",
     "Lift both legs to about 45 degrees and hold."
    ],
    "cues": [
     "Heels higher than your hips",
     "Knees locked",
     "Hips clear of the floor",
     "Shoulders pushed down"
    ],
    "mistake": "Leaning back without lifting your legs. The angle between your legs and chest has to close.",
    "alt": "Balancing on the hands with both straight legs lifted about 45 degrees",
    "n": 7,
    "image": "img/l-sit-128-low-v-sit-baf280.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "move_on": "You can hold 8 seconds, 3 times in one session, with straight legs at about 45 degrees.",
    "thumb": "img/t-l-sit-low-v-sit-baf280.webp"
   },
   {
    "id": "v-sit",
    "group": "End skill",
    "name": "V-sit",
    "target": {
     "type": "hold",
     "sets": 1,
     "reps": null,
     "seconds": 5,
     "per_side": false
    },
    "target_text": "5 seconds",
    "kit": [
     "floor"
    ],
    "why": "The end skill: legs almost vertical and your hips off the floor.",
    "how": [
     "Start in a low V-sit.",
     "Push your hips further forward and pull your legs towards your face.",
     "Hold with your legs steep and straight."
    ],
    "cues": [
     "Legs close to vertical",
     "Knees locked",
     "Push the floor away",
     "Chest up"
    ],
    "mistake": "Bending your knees to get higher. A lower V with straight legs is better.",
    "alt": "V-sit on the floor, both straight legs held almost vertical",
    "n": 8,
    "image": "img/l-sit-640-v-sit-e1c244.webp",
    "muscles": [
     "abs",
     "shoulders",
     "thighs",
     "triceps"
    ],
    "move_on": "You can hold 5 seconds with straight legs close to vertical and your hips off the floor.",
    "thumb": "img/t-l-sit-v-sit-e1c244.webp"
   }
  ],
  "retired": [
   {
    "id": "support-hold",
    "name": "Support hold",
    "type": "hold",
    "moved_to": null
   },
   {
    "id": "tuck-l-sit",
    "name": "Tuck L-sit on bars",
    "type": "hold",
    "moved_to": "l-sit/l-sit-floor"
   },
   {
    "id": "one-leg-l-sit",
    "name": "One-leg L-sit on bars",
    "type": "hold",
    "moved_to": "l-sit/l-sit-floor"
   },
   {
    "id": "seated-leg-lift",
    "name": "Seated leg lifts",
    "type": "reps",
    "moved_to": "l-sit/pike-lift"
   },
   {
    "id": "hanging-leg-raise",
    "name": "Hanging leg raises",
    "type": "reps",
    "moved_to": "l-sit/toes-to-bar"
   },
   {
    "id": "l-sit-bars",
    "name": "L-sit on bars",
    "type": "hold",
    "moved_to": "l-sit/l-sit-floor"
   },
   {
    "id": "tuck-l-sit-floor",
    "name": "Tuck L-sit on the floor",
    "type": "hold",
    "moved_to": "l-sit/l-sit-floor"
   }
  ],
  "cover": "img/t-l-sit-v-sit-e1c244.webp"
 }
];
const WARMUP = {
 "id": "warm-up",
 "version": 2,
 "name": "Warm-up",
 "minutes": 3,
 "note": "A stretch is fine, but sharp or pinching pain isn’t: ease off, and skip handstands and planche that day if it stays.",
 "cover": "img/t-warm-up-palm-rocks-9ec6c6.webp",
 "steps": [
  {
   "id": "palm-rocks",
   "n": 1,
   "name": "Palm rocks",
   "target": {
    "type": "reps",
    "sets": 1,
    "reps": 10,
    "seconds": null,
    "per_side": false
   },
   "target_text": "10 slow rocks",
   "kit": [
    "floor"
   ],
   "why": "Prepares the bent-back wrist position you use in handstands and planche.",
   "how": [
    "Kneel on all fours with your hands flat and fingers pointing forward.",
    "Rock forward until your shoulders pass your hands.",
    "Rock back, and go a little further each time."
   ],
   "cues": [
    "Palms stay flat",
    "Elbows straight",
    "Fingers spread and gripping",
    "Stop before it pinches"
   ],
   "mistake": "Going to your furthest point on the first rep. Start small and build up.",
   "alt": "On all fours, rocking forward with the shoulders past flat hands",
   "image": "img/warm-up-489-palm-rocks-9ec6c6.webp",
   "muscles": [
    "forearms"
   ],
   "frames": [
    {
     "image": "img/warm-up-337-palm-rocks-9ec6c6.webp",
     "label": "Position",
     "alt": "On all fours, rocking forward with the shoulders past flat hands"
    },
    {
     "image": "img/warm-up-337-palm-rocks-1-2e7279.webp",
     "label": "Back",
     "alt": "Hand flat, shoulder above it."
    },
    {
     "image": "img/warm-up-337-palm-rocks-2-339e47.webp",
     "label": "Forward",
     "alt": "Shoulder in front of the hand, wrist bent further back."
    }
   ],
   "thumb": "img/t-warm-up-palm-rocks-9ec6c6.webp"
  },
  {
   "id": "fingers-back-rocks",
   "n": 2,
   "name": "Fingers-back rocks",
   "target": {
    "type": "reps",
    "sets": 1,
    "reps": 10,
    "seconds": null,
    "per_side": false
   },
   "target_text": "10 slow rocks",
   "kit": [
    "floor"
   ],
   "why": "Stretches the inside of your forearms, which work hardest when you balance.",
   "how": [
    "Stay on all fours and turn your hands so your fingers point at your knees.",
    "Keep your palms flat and sit back gently.",
    "Come forward to ease off, then repeat."
   ],
   "cues": [
    "Palms stay down",
    "Elbow pits face forward",
    "Move your hands closer to your knees if it’s tight"
   ],
   "mistake": "Letting the heels of your hands lift. Sit back less and keep them down.",
   "alt": "On all fours with the fingers pointing back at the knees, leaning back",
   "image": "img/warm-up-274-fingers-back-rocks-6f102d.webp",
   "muscles": [
    "forearms"
   ],
   "frames": [
    {
     "image": "img/warm-up-426-fingers-back-rocks-6f102d.webp",
     "label": "Position",
     "alt": "On all fours with the fingers pointing back at the knees, leaning back"
    },
    {
     "image": "img/warm-up-426-fingers-back-rocks-1-4c77b9.webp",
     "label": "Forward",
     "alt": "Fingers point at the knees, arm upright."
    },
    {
     "image": "img/warm-up-426-fingers-back-rocks-2-a7b05d.webp",
     "label": "Back",
     "alt": "Leaning back with the palm still flat."
    }
   ],
   "thumb": "img/t-warm-up-fingers-back-rocks-6f102d.webp"
  },
  {
   "id": "palm-lifts",
   "n": 3,
   "name": "Palm lifts",
   "target": {
    "type": "reps",
    "sets": 1,
    "reps": 15,
    "seconds": null,
    "per_side": false
   },
   "target_text": "15",
   "kit": [
    "floor"
   ],
   "why": "Wakes up the finger strength that stops you walking your hands in a handstand.",
   "how": [
    "Stay on all fours with your hands flat and fingers forward.",
    "Press your fingers down and lift the heels of your hands.",
    "Lower them slowly."
   ],
   "cues": [
    "Fingers stay flat",
    "Knuckles stay down",
    "Slow on the way down",
    "Lean forward to make it harder"
   ],
   "mistake": "Pushing up with your shoulders. The lift comes from your fingers.",
   "alt": "On all fours, heels of the hands lifted with the fingers flat on the floor",
   "image": "img/warm-up-285-palm-lifts-ec3347.webp",
   "muscles": [
    "forearms"
   ],
   "frames": [
    {
     "image": "img/warm-up-778-palm-lifts-ec3347.webp",
     "label": "Position",
     "alt": "On all fours, heels of the hands lifted with the fingers flat on the floor"
    },
    {
     "image": "img/warm-up-778-palm-lifts-1-3aa5d0.webp",
     "label": "Down",
     "alt": "Whole hand flat on the floor."
    },
    {
     "image": "img/warm-up-778-palm-lifts-2-c15118.webp",
     "label": "Up",
     "alt": "Heel of the hand lifted, fingers still flat."
    }
   ],
   "thumb": "img/t-warm-up-palm-lifts-ec3347.webp"
  },
  {
   "id": "slow-push-ups",
   "n": 4,
   "name": "Slow push-ups",
   "target": {
    "type": "reps",
    "sets": 1,
    "reps": 8,
    "seconds": null,
    "per_side": false
   },
   "target_text": "8, taking 3 seconds down",
   "kit": [
    "floor"
   ],
   "why": "Warms your elbows and shoulders and puts real weight through your wrists.",
   "how": [
    "Start at the top of a push-up.",
    "Lower for 3 seconds.",
    "Press up, then push the floor away until your upper back rounds."
   ],
   "cues": [
    "Elbows close to your sides",
    "Body in one line",
    "Push out at the top"
   ],
   "mistake": "Treating it as a workout. It should feel easy, so stop well before you get tired.",
   "alt": "Push-up lowered close to the floor with the elbows near the sides",
   "image": "img/warm-up-957-slow-push-ups-f49e61.webp",
   "muscles": [
    "chest",
    "shoulders",
    "triceps"
   ],
   "frames": [
    {
     "image": "img/warm-up-708-slow-push-ups-1-090b3b.webp",
     "label": "Top",
     "alt": "Top of the push-up, upper back pushed out."
    },
    {
     "image": "img/warm-up-708-slow-push-ups-2-110b5b.webp",
     "label": "Bottom",
     "alt": "Chest just above the floor."
    }
   ],
   "thumb": "img/t-warm-up-slow-push-ups-f49e61.webp"
  }
 ],
 "daily": true
};
const IMAGES = ["img/t-planche-pseudo-planche-push-up-6d3408.webp", "img/planche-962-pseudo-planche-push-up-6d3408.webp", "img/planche-521-pseudo-planche-push-up-1-af20ae.webp", "img/planche-521-pseudo-planche-push-up-2-952684.webp", "img/t-planche-tuck-planche-d5a938.webp", "img/planche-936-tuck-planche-d5a938.webp", "img/t-planche-tuck-planche-push-up-13de35.webp", "img/planche-514-tuck-planche-push-up-13de35.webp", "img/planche-865-tuck-planche-push-up-1-51848e.webp", "img/planche-865-tuck-planche-push-up-2-a1bff8.webp", "img/t-planche-advanced-tuck-planche-dfcd96.webp", "img/planche-916-advanced-tuck-planche-dfcd96.webp", "img/t-planche-advanced-tuck-planche-push-up-14bfd5.webp", "img/planche-193-advanced-tuck-planche-push-up-14bfd5.webp", "img/planche-469-advanced-tuck-planche-push-up-1-a111c6.webp", "img/planche-469-advanced-tuck-planche-push-up-2-c5340b.webp", "img/t-planche-one-leg-planche-826be6.webp", "img/planche-219-one-leg-planche-826be6.webp", "img/t-planche-straddle-planche-1e6da9.webp", "img/planche-362-straddle-planche-1e6da9.webp", "img/t-planche-planche-lower-9a139e.webp", "img/planche-965-planche-lower-9a139e.webp", "img/planche-447-planche-lower-1-f500ad.webp", "img/planche-447-planche-lower-2-c4d11e.webp", "img/planche-447-planche-lower-3-2f7bc5.webp", "img/t-planche-full-planche-91c7fb.webp", "img/planche-530-full-planche-91c7fb.webp", "img/t-handstand-push-up-pike-push-up-0efeb7.webp", "img/handstand-push-up-648-pike-push-up-0efeb7.webp", "img/handstand-push-up-442-pike-push-up-1-731503.webp", "img/handstand-push-up-442-pike-push-up-2-72d616.webp", "img/t-handstand-push-up-raised-pike-push-up-79a789.webp", "img/handstand-push-up-545-raised-pike-push-up-79a789.webp", "img/handstand-push-up-691-raised-pike-push-up-1-ed72dd.webp", "img/handstand-push-up-691-raised-pike-push-up-2-ee21bc.webp", "img/t-handstand-push-up-wall-handstand-push-up-447f29.webp", "img/handstand-push-up-618-wall-handstand-push-up-447f29.webp", "img/handstand-push-up-618-wall-handstand-push-up-1-f967e4.webp", "img/handstand-push-up-618-wall-handstand-push-up-2-672505.webp", "img/t-handstand-push-up-deep-wall-handstand-push-up-968ad7.webp", "img/handstand-push-up-203-deep-wall-handstand-push-up-968ad7.webp", "img/handstand-push-up-203-deep-wall-handstand-push-up-1-9c1633.webp", "img/handstand-push-up-203-deep-wall-handstand-push-up-2-653808.webp", "img/t-handstand-push-up-headstand-press-f241b4.webp", "img/handstand-push-up-156-headstand-press-f241b4.webp", "img/handstand-push-up-296-headstand-press-1-9718ce.webp", "img/handstand-push-up-296-headstand-press-2-8db3ad.webp", "img/t-handstand-push-up-free-handstand-lower-7caf3b.webp", "img/handstand-push-up-837-free-handstand-lower-7caf3b.webp", "img/handstand-push-up-36-free-handstand-lower-1-02eebc.webp", "img/handstand-push-up-36-free-handstand-lower-2-06e8a0.webp", "img/handstand-push-up-36-free-handstand-lower-3-6e8ea9.webp", "img/t-handstand-push-up-handstand-push-up-bbb01e.webp", "img/handstand-push-up-837-handstand-push-up-bbb01e.webp", "img/handstand-push-up-36-handstand-push-up-1-1441f1.webp", "img/handstand-push-up-36-handstand-push-up-2-91c010.webp", "img/handstand-push-up-36-handstand-push-up-3-8f7fbf.webp", "img/t-handstand-push-up-deep-handstand-push-up-5f26b3.webp", "img/handstand-push-up-170-deep-handstand-push-up-5f26b3.webp", "img/handstand-push-up-685-deep-handstand-push-up-1-5e9337.webp", "img/handstand-push-up-685-deep-handstand-push-up-2-c33963.webp", "img/handstand-push-up-685-deep-handstand-push-up-3-39c4bf.webp", "img/t-handstand-push-up-bent-arm-planche-9f5e69.webp", "img/handstand-push-up-552-bent-arm-planche-9f5e69.webp", "img/t-handstand-push-up-ninety-degree-lower-84f1f8.webp", "img/handstand-push-up-516-ninety-degree-lower-84f1f8.webp", "img/handstand-push-up-574-ninety-degree-lower-1-2567d1.webp", "img/handstand-push-up-574-ninety-degree-lower-2-c9d504.webp", "img/handstand-push-up-574-ninety-degree-lower-3-21ebeb.webp", "img/t-handstand-push-up-ninety-degree-push-up-4780c3.webp", "img/handstand-push-up-516-ninety-degree-push-up-4780c3.webp", "img/handstand-push-up-574-ninety-degree-push-up-1-09c76f.webp", "img/handstand-push-up-574-ninety-degree-push-up-2-17802a.webp", "img/handstand-push-up-574-ninety-degree-push-up-3-4656d8.webp", "img/t-front-lever-advanced-tuck-lever-e52bbc.webp", "img/front-lever-927-advanced-tuck-lever-e52bbc.webp", "img/t-front-lever-one-leg-lever-722341.webp", "img/front-lever-452-one-leg-lever-722341.webp", "img/t-front-lever-advanced-tuck-row-94baed.webp", "img/front-lever-18-advanced-tuck-row-94baed.webp", "img/front-lever-192-advanced-tuck-row-1-0f2174.webp", "img/front-lever-192-advanced-tuck-row-2-f1dc73.webp", "img/t-front-lever-lever-lower-ee2a4e.webp", "img/front-lever-778-lever-lower-ee2a4e.webp", "img/front-lever-867-lever-lower-1-c8bacb.webp", "img/front-lever-867-lever-lower-2-e43066.webp", "img/front-lever-867-lever-lower-3-29b21d.webp", "img/t-front-lever-straddle-front-lever-fee693.webp", "img/front-lever-879-straddle-front-lever-fee693.webp", "img/t-front-lever-full-front-lever-226169.webp", "img/front-lever-162-full-front-lever-226169.webp", "img/t-front-lever-front-lever-raise-3a63f5.webp", "img/front-lever-287-front-lever-raise-3a63f5.webp", "img/front-lever-787-front-lever-raise-1-7d4069.webp", "img/front-lever-787-front-lever-raise-2-97cee8.webp", "img/front-lever-787-front-lever-raise-3-ef8019.webp", "img/t-front-lever-straddle-lever-row-3d2e43.webp", "img/front-lever-8-straddle-lever-row-3d2e43.webp", "img/front-lever-538-straddle-lever-row-1-bba071.webp", "img/front-lever-538-straddle-lever-row-2-f0b112.webp", "img/t-front-lever-front-lever-pull-up-9359b3.webp", "img/front-lever-268-front-lever-pull-up-9359b3.webp", "img/front-lever-256-front-lever-pull-up-1-66499b.webp", "img/front-lever-256-front-lever-pull-up-2-44d872.webp", "img/t-muscle-up-chest-to-bar-56cd28.webp", "img/muscle-up-378-chest-to-bar-56cd28.webp", "img/muscle-up-395-chest-to-bar-1-1173ff.webp", "img/muscle-up-395-chest-to-bar-2-6ce01d.webp", "img/t-muscle-up-muscle-up-negative-7c1c00.webp", "img/muscle-up-293-muscle-up-negative-7c1c00.webp", "img/muscle-up-183-muscle-up-negative-1-a3d053.webp", "img/muscle-up-183-muscle-up-negative-2-b4d65c.webp", "img/muscle-up-183-muscle-up-negative-3-46ed62.webp", "img/t-muscle-up-muscle-up-3490dd.webp", "img/muscle-up-413-muscle-up-3490dd.webp", "img/muscle-up-764-muscle-up-1-9f2d88.webp", "img/muscle-up-764-muscle-up-2-7b11c0.webp", "img/muscle-up-764-muscle-up-3-69a0c6.webp", "img/muscle-up-764-muscle-up-4-f07a82.webp", "img/t-muscle-up-false-grip-pull-up-3007bb.webp", "img/muscle-up-735-false-grip-pull-up-3007bb.webp", "img/muscle-up-260-false-grip-pull-up-1-96ac3c.webp", "img/muscle-up-260-false-grip-pull-up-2-ffa75d.webp", "img/t-muscle-up-strict-muscle-up-44a56b.webp", "img/muscle-up-293-strict-muscle-up-44a56b.webp", "img/muscle-up-577-strict-muscle-up-1-89a75c.webp", "img/muscle-up-577-strict-muscle-up-2-ca4f8f.webp", "img/muscle-up-577-strict-muscle-up-3-4e0be0.webp", "img/muscle-up-577-strict-muscle-up-4-47eae9.webp", "img/t-muscle-up-l-sit-pull-up-a8aaa9.webp", "img/muscle-up-9-l-sit-pull-up-a8aaa9.webp", "img/muscle-up-613-l-sit-pull-up-1-1340cc.webp", "img/muscle-up-613-l-sit-pull-up-2-ee3e9b.webp", "img/t-muscle-up-archer-pull-up-46b124.webp", "img/muscle-up-614-archer-pull-up-46b124.webp", "img/muscle-up-461-archer-pull-up-1-dc44a1.webp", "img/muscle-up-461-archer-pull-up-2-f985e8.webp", "img/t-muscle-up-weighted-muscle-up-6a7f72.webp", "img/muscle-up-548-weighted-muscle-up-6a7f72.webp", "img/muscle-up-962-weighted-muscle-up-1-cc5148.webp", "img/muscle-up-962-weighted-muscle-up-2-703dde.webp", "img/muscle-up-962-weighted-muscle-up-3-8c9b79.webp", "img/muscle-up-962-weighted-muscle-up-4-e635e5.webp", "img/t-muscle-up-l-sit-muscle-up-065b96.webp", "img/muscle-up-969-l-sit-muscle-up-065b96.webp", "img/muscle-up-586-l-sit-muscle-up-1-374692.webp", "img/muscle-up-586-l-sit-muscle-up-2-333692.webp", "img/muscle-up-586-l-sit-muscle-up-3-c555a2.webp", "img/muscle-up-586-l-sit-muscle-up-4-c1d77e.webp", "img/t-handstand-toe-pulls-b8d8af.webp", "img/handstand-992-toe-pulls-b8d8af.webp", "img/handstand-992-toe-pulls-1-6834d2.webp", "img/handstand-992-toe-pulls-2-65e0b1.webp", "img/t-handstand-still-handstand-10-ce4cbe.webp", "img/handstand-242-still-handstand-10-ce4cbe.webp", "img/handstand-609-still-handstand-10-bad-ec7fec.webp", "img/t-handstand-tuck-straddle-handstand-750922.webp", "img/handstand-566-tuck-straddle-handstand-750922.webp", "img/handstand-77-tuck-straddle-handstand-1-1d8de8.webp", "img/handstand-77-tuck-straddle-handstand-2-9bd48b.webp", "img/t-handstand-still-handstand-30-34dbec.webp", "img/handstand-333-still-handstand-30-34dbec.webp", "img/t-handstand-straddle-lower-2d9671.webp", "img/handstand-217-straddle-lower-2d9671.webp", "img/handstand-114-straddle-lower-1-96341a.webp", "img/handstand-114-straddle-lower-2-a22ef0.webp", "img/handstand-114-straddle-lower-3-8cc89d.webp", "img/t-handstand-l-sit-to-handstand-34fc84.webp", "img/handstand-281-l-sit-to-handstand-34fc84.webp", "img/handstand-394-l-sit-to-handstand-1-753cd5.webp", "img/handstand-394-l-sit-to-handstand-2-ae43dc.webp", "img/handstand-394-l-sit-to-handstand-3-187caf.webp", "img/handstand-394-l-sit-to-handstand-4-41b03e.webp", "img/t-handstand-still-handstand-60-a3e68c.webp", "img/handstand-588-still-handstand-60-a3e68c.webp", "img/t-handstand-handstand-weight-shift-23c400.webp", "img/handstand-6-handstand-weight-shift-23c400.webp", "img/handstand-679-handstand-weight-shift-1-22884d.webp", "img/handstand-679-handstand-weight-shift-2-fd0435.webp", "img/t-handstand-fingertip-handstand-52041d.webp", "img/handstand-675-fingertip-handstand-52041d.webp", "img/t-handstand-one-arm-handstand-426a9f.webp", "img/handstand-168-one-arm-handstand-426a9f.webp", "img/t-l-sit-l-sit-floor-941af0.webp", "img/l-sit-643-l-sit-floor-941af0.webp", "img/t-l-sit-pike-lift-2ded50.webp", "img/l-sit-52-pike-lift-2ded50.webp", "img/l-sit-469-pike-lift-1-45a531.webp", "img/l-sit-469-pike-lift-2-30ca1f.webp", "img/t-l-sit-toes-to-bar-fe2815.webp", "img/l-sit-74-toes-to-bar-fe2815.webp", "img/l-sit-274-toes-to-bar-1-b345b2.webp", "img/l-sit-274-toes-to-bar-2-6cc37f.webp", "img/t-l-sit-straddle-l-sit-d1b639.webp", "img/l-sit-952-straddle-l-sit-d1b639.webp", "img/t-l-sit-high-tuck-hold-7dbf3d.webp", "img/l-sit-462-high-tuck-hold-7dbf3d.webp", "img/t-l-sit-one-leg-v-sit-853aa3.webp", "img/l-sit-286-one-leg-v-sit-853aa3.webp", "img/t-l-sit-low-v-sit-baf280.webp", "img/l-sit-128-low-v-sit-baf280.webp", "img/t-l-sit-v-sit-e1c244.webp", "img/l-sit-640-v-sit-e1c244.webp", "img/t-warm-up-palm-rocks-9ec6c6.webp", "img/warm-up-489-palm-rocks-9ec6c6.webp", "img/warm-up-337-palm-rocks-9ec6c6.webp", "img/warm-up-337-palm-rocks-1-2e7279.webp", "img/warm-up-337-palm-rocks-2-339e47.webp", "img/t-warm-up-fingers-back-rocks-6f102d.webp", "img/warm-up-274-fingers-back-rocks-6f102d.webp", "img/warm-up-426-fingers-back-rocks-6f102d.webp", "img/warm-up-426-fingers-back-rocks-1-4c77b9.webp", "img/warm-up-426-fingers-back-rocks-2-a7b05d.webp", "img/t-warm-up-palm-lifts-ec3347.webp", "img/warm-up-285-palm-lifts-ec3347.webp", "img/warm-up-778-palm-lifts-ec3347.webp", "img/warm-up-778-palm-lifts-1-3aa5d0.webp", "img/warm-up-778-palm-lifts-2-c15118.webp", "img/t-warm-up-slow-push-ups-f49e61.webp", "img/warm-up-957-slow-push-ups-f49e61.webp", "img/warm-up-708-slow-push-ups-1-090b3b.webp", "img/warm-up-708-slow-push-ups-2-110b5b.webp"];
const FILES = {"app.js": "f8c9f0e03787a3b6cf81", "core.js": "038c965ef7480abb68cd", "styles.css": "310dec11801b7c369b9c", "liquid.js": "cb3e0deb28a779374875", "gate.js": "fec2aeb65399f696d199", "style/satoshi.woff2": "e739aff9b4d02c264341", "style/mist.webp": "c7b5df9a2b31a2d94662", "manifest.webmanifest": "2fb979660de65f7bd5d8", "icons/apple-touch-icon.png": "570e02e9ab0c9bad8b4d", "icons/icon-192.png": "465a63aee0660033a5eb", "icons/mark.svg": "5588e0e205cd2d78908f", "index.html": "f5c0992f6dd05c704c0a"};
const VERSION = '245c940870';
