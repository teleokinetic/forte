# Forte

Carolina's gym companion — a PWA in the Strength Rebuild family, reskinned
(Morning Rosé) and reseeded with her program.

- **Água** (Mon) — hips · easy upper · trunk
- **Terra** (Wed) — squat · press · row
- **Voo** (Sat) — hinge · chin-up · press

Program spec v3.5 (Nov 2026). Kettlebell slots log in kg (`unit: 'kg'`).

Same engine as [Strength Rebuild](https://github.com/teleokinetic/strength-rebuild):
no per-set logging, one working-weight chip per tracked lift (prefilled from
last session), menu slots take notes, silent one-press rest timer.

Deployed via GitHub Pages: https://teleokinetic.github.io/forte/
Install from Safari → Share → Add to Home Screen.

The first-run program lives in `seed.js`; after first launch it lives in
localStorage and is edited in-app (Settings → Program). Ship program changes
to installed devices as staged patches in `patchProgram()` (app.js), keyed by
`specVersion`.

**Progresso** (home → the row under the day cards), computed from the log alone:
*roads* — the push-up ladder with its goal at the far
end, plus chin-ups as a road of machine pins down to zero (a ring on the current pin fills as reps climb); position is the highest
rung ever picked, so Voo's easier practice can't walk a road backwards;
*next session* — reps-first lifts that hit the top of their range (add weight,
one pin less, next rung); *since* — every tracked lift on one shared timeline, strength
from weight and reps together (Epley) as a % gain, tap a row for its history; *rhythm* — sessions per week.

**Drive**: Settings → Drive backs everything up to Tanner's Google Drive after each
Finish, through the shared Gym Sync script (see
[strength-rebuild/drive-sync](https://github.com/teleokinetic/strength-rebuild/tree/main/drive-sync)),
which also keeps her tabs in the *Gym Log* Google Sheet. Restore from Drive on a new phone.

Design: the system font carries words; Barlow Condensed (`fonts/`) is for
numbers only. One line per exercise; tap a row for its drawer.
