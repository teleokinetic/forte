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
*roads* — chin-ups as a road of machine pins down to zero (a ring on the current pin fills as reps climb);
*next session* — reps-first lifts that hit the top of their range (add weight,
one pin less, next rung); *since* — push-ups as a reps line, and every tracked lift on one shared timeline, strength
from weight and reps together (Epley) as a % gain, tap a row for its history; *rhythm* — sessions per week.

**Drive**: Settings → Drive backs everything up to Tanner's Google Drive after each
Finish, through the shared Gym Sync script (see
[strength-rebuild/drive-sync](https://github.com/teleokinetic/strength-rebuild/tree/main/drive-sync)),
which also keeps her tabs in the *Gym Log* Google Sheet. Restore from Drive on a new phone.

Design: the system font carries words; Barlow Condensed (`fonts/`) is for
numbers only. One line per exercise; tap a row for its drawer.

## Shared with Strength Rebuild

`shared.css` holds how things move and feel: the curves, a few lengths of time,
the corners and the pressed sizes. Names only, no colour. **The same bytes live
in both repos.** Change it in one app, copy it to the other in the same sitting,
and run the counter in both:

    python3 tools/count.py --other ../strength-rebuild

The counter prints how many curves, times and corners `styles.css` still types
by hand and fails if a count has gone up, or if the two `shared.css` files
differ. A new curve, time or corner should be a name in `shared.css`, not a
number typed into `styles.css`. Colour, ornaments (sprig, bloom, petal, day
glyphs) and words are Forte's own and stay in `styles.css` and `app.js`.

When an engine change ships to one app, port it to the other in the same
sitting, or write down here why not.

### Motion rules

From the two Marvin tap studies (Nov 2026). Read before touching motion.

1. Nothing changes in one frame. The quickest change is a short fade.
2. Big things (sheets, pages, folds) never go past their mark.
3. Small things may go past their mark when they arrive. Nothing does when it leaves.
4. Drawers open and close by height, so the rows below travel instead of jumping.
5. Leaving answers the tap at once and eases out. No slow starts.
6. Every press answers, and every press has something behind it.
7. Transform and opacity only, plus height for folds. Everything stops under Reduce Motion.
