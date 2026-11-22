// Forte — Carolina's program seed (v3.5)
// This is only the FIRST-RUN seed. After first launch the program lives in
// localStorage and is edited in-app; changes here won't overwrite it.
// (Installed phones get v3.5 once, through patchProgram.)
//
// Model (same as Strength Rebuild): no per-set logging. Two kinds of slot —
//   track: true   → one working-weight capture, prefilled from last session
//   menu: [...]   → task menu, note instead of numbers
//   reps: true    → one working-reps capture, on either kind — alone on the
//     push-up and calf slots, where reps are the whole story
// rest: 'normal' | 'heavy' picks which rest-button tier the slot suggests.
// pair: slots sharing a key are done together, alternating sets — 1:30
//   between moves is the right rest, and the card + rest dock say so.
//   short: the name partners use when pointing at this slot.
//   pairRest: optional quicker rest (seconds) the group takes instead.
//   dow: the weekday a day belongs to (1 = Monday … 6 = Saturday).
//   light: the easier repeat of a lift trained harder on another day — its
//     own history, left out of Progresso.
//   optional: doesn't hold back the trail or Finish.
//   step: the chip's ± step (default 5); 2.5 where the dumbbells go up by 2.5.
//   unit: 'kg' on kettlebell slots (the gym's bells jump by kilograms);
//     everything else uses the app's unit.
//   start: a one-time Week 1 prefill, used until the lift is next logged.
//   "2–3×…" targets count the lower number of sets; a third is a bonus.
//
// v3.5 (11/22): cleaner pressing (low-incline DB press on Terra, see-saw KB
// press on Voo, triceps pushdowns), chest-supported row, face pulls,
// B-stance RDL, glute-biased back extension, hip-lock calf raise and the
// high-tension bar hang as Terra's finishers. Chin-ups + press stay paired
// on Voo (her pairing). History carries only where the lift is the same
// exercise — every new lift starts its own line; the old ones stay in the log.

const SEED_PROGRAM = {
  specVersion: '3.5',
  days: [
    {
      id: 'agua',
      name: 'Água',
      subtitle: 'Hips · easy upper · trunk',
      dow: 1,
      slots: [
        {
          id: 'warm-agua', name: 'Warm-up', target: '~5 min',
          track: false, rest: 'normal',
          cue: 'Anything that raises your heart rate and warms your joints — bike, brisk incline walk, easy flow',
        },
        {
          id: 't4', name: 'Hip thrust (Smith)', target: '3×8–12 · RIR 2–3',
          track: true, reps: true, rest: 'heavy',
          cue: 'Chin tucked, ribs down, full lockout, hard squeeze at the top',
        },
        {
          id: 'v5', name: 'Push-up practice', target: '2–3×8–12',
          track: false, reps: true, rest: 'normal', pair: 'a', short: 'push-ups',
          menu: [
            'Incline push-up — hands on a bar or box; lower the height over time',
            'Eccentric-only from the floor — 3–5 s down, reset on knees',
            'Kneeling push-up — extra volume after inclines',
            'Full push-up singles — when the low incline feels easy',
          ],
          cue: 'Full sets on the floor — add a rep where you can. Body one long line, ribs down, glutes on',
        },
        {
          id: 'a5', name: 'Cable rope face pull', target: '2–3×12–15 · RIR 3',
          track: true, reps: true, rest: 'normal', pair: 'a', short: 'face pulls',
          cue: 'Thumbs back · pause in the goalpost, hands beat elbows',
        },
        {
          id: 'a6', name: '45° back extension', target: '2–3×10–15 · RIR 2–3',
          track: true, added: true, reps: true, rest: 'normal', pair: 'b', short: 'back ext', start: 0,
          cue: 'Toes out, upper back soft · drive the hips into the pad, no low-back arch',
        },
        {
          id: 'v8', name: 'Hip abduction (machine)', target: '2–3×10–15',
          track: true, reps: true, rest: 'normal', pair: 'b', short: 'abduction',
          cue: 'Build toward 15 before more weight · slow push apart, resist the ride back',
        },
        {
          id: 't6', name: 'Pallof press', target: '2×10–12 /side · 2 s pause',
          track: true, reps: true, rest: 'normal',
          cue: "Resist rotation, don't create it — exhale through the pause",
        },
      ],
    },
    {
      id: 'terra',
      name: 'Terra',
      subtitle: 'Squat · press · row',
      dow: 3,
      slots: [
        {
          id: 'warm-terra', name: 'Warm-up', target: '~5 min',
          track: false, rest: 'normal',
          cue: 'Anything that raises your heart rate and warms your joints — bike, brisk incline walk, easy flow',
        },
        {
          id: 't1', name: 'Back squat', target: '4×5–8',
          track: true, reps: true, rest: 'heavy',
          warmup: 'Empty bar first — feet, breath, easy depth',
          cue: 'Reps first — when every set hits 8, add 5',
        },
        {
          id: 't11', name: 'Low-incline DB press', target: '3×5–8 · RIR 2',
          track: true, reps: true, rest: 'normal', pair: 'a', short: 'the press', step: 2.5,
          cue: 'Bench on notch 1–2 · press straight up, elbows 30–45° from your sides',
        },
        {
          id: 't12', name: 'Chest-supported DB row', target: '3×8–12 · RIR 2',
          track: true, reps: true, rest: 'normal', pair: 'a', short: 'the row', step: 2.5,
          cue: 'Chest down on the same bench · elbows ~45°, pause at the squeeze',
        },
        {
          id: 't9', name: 'Hamstring curl (machine)', target: '2×8–12 · RIR 2–3',
          track: true, reps: true, rest: 'normal', pair: 'b', short: 'curls',
          cue: 'Reps first — build to 12s, then add weight · slow on the way back',
        },
        {
          id: 't10', name: 'Ab-wheel rollout', target: '2×5–8 · kneeling, wall-stopped',
          track: false, reps: true, rest: 'normal', pair: 'b', short: 'rollouts',
          cue: 'Wall where 5–6 feel solid, no low-back arch · 2×8 → move further back',
        },
        {
          id: 't13', name: 'Single-leg calf raise, hip lock + reach', target: '2×8–15 /side',
          track: false, reps: true, rest: 'normal', pair: 'c', short: 'calves', pairRest: 60,
          cue: 'Free knee locked at 90/90 · same-side arm reaches tall',
        },
        {
          id: 't14', name: 'High-tension bar hang', target: '2×10–20 s',
          track: false, rest: 'normal', pair: 'c', short: 'hang', pairRest: 60,
          menu: [
            'Two-hand active dead hang',
            'Toe-assisted offset hang — one foot light on a box',
            'Offset hang, 10–15 s /side',
          ],
          cue: '3–5 s in reserve — stop before fingers uncurl or shoulders shrug · 2 rounds',
        },
      ],
    },
    {
      id: 'voo',
      name: 'Voo',
      subtitle: 'Hinge · chin-up · press',
      dow: 6,
      slots: [
        {
          id: 'warm-voo', name: 'Warm-up', target: '~5 min',
          track: false, rest: 'normal',
          cue: 'Anything that raises your heart rate and warms your joints — bike, brisk incline walk, easy flow',
        },
        {
          id: 'v1', name: 'Kettlebell swing', target: '3×6–8 · crisp',
          track: true, rest: 'normal',
          cue: 'Snap the hips, float the bell — never to fatigue',
        },
        {
          id: 'v12', name: 'B-stance DB RDL', target: '3×6–10 /side · RIR 2',
          track: true, reps: true, rest: 'heavy', start: 25,
          cue: 'Kickstand — most weight on the flat front foot · hips straight back, shin vertical',
        },
        {
          id: 'v4', name: 'Chin-up progression', target: '3×5–8 · assisted · RIR 2',
          track: true, reps: true, rest: 'normal', pair: 'a', short: 'chin-ups',
          cue: 'Assisted machine — lower is harder. Add a rep or two each week (7,6,6 → 7,7,7 → 8,8,8); at 8,8,8, one pin less',
        },
        {
          id: 'v13', name: 'See-saw KB press', target: '3×6–8 /side · RIR 2',
          track: true, reps: true, unit: 'kg', step: 2, rest: 'normal', pair: 'a', short: 'the press', start: 8,
          cue: 'One bell lowers as the other presses · start at 5–6 a side if the bell feels big',
        },
        {
          id: 'v9', name: 'Bulgarian split squat', target: '2×8–12 /leg',
          track: true, added: true, reps: true, rest: 'normal',
          cue: 'Back foot on a bench · build to 12s, then heavier dumbbells',
        },
        {
          id: 'v10', name: 'Reverse crunch', target: '2×8–12',
          track: false, reps: true, rest: 'normal', pair: 'b', short: 'crunches', pairRest: 60,
          cue: 'Curl the pelvis up off the floor — slow down',
        },
        {
          id: 'v14', name: 'Cable triceps pushdown', target: '2–3×10–15 · RIR 2',
          track: true, reps: true, rest: 'normal', pair: 'b', short: 'pushdowns', pairRest: 60,
          cue: 'Elbows pinned just in front of the ribs · crisp lockout',
        },
      ],
    },
  ],
};
