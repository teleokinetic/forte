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
*next session* — reps-first lifts that hit the top of their range, one row each with the load to put on at the
right (one step up, or one pin less of help; lifts with no load keep a pill); *since* — push-ups as a reps line,
and every tracked lift on one shared timeline, strength from weight and reps together (Epley) as a % gain;
*rhythm* — sessions per week. Tap a timeline row and that lift's history opens in a sheet: the number (it follows
a finger on the chart), one line on what it means, and a chart with time running true along the bottom (months
marked, a dot per session, the load as a stair and, under it, the lowest set's reps against the rep range).
Every session is one tap away under *All sessions*.

**Drive**: Settings → Drive backs everything up to Tanner's Google Drive after each
Finish, through the shared Gym Sync script (see
[strength-rebuild/drive-sync](https://github.com/teleokinetic/strength-rebuild/tree/main/drive-sync)),
which also keeps her tabs in the *Gym Log* Google Sheet. Restore from Drive on a new phone.

**Look** (v4, Dec 2026 — the Strength Rebuild redesign, recreated in Forte's own code): Morning Rosé (light) and
Evening (dark), one deep rose. Blocks of rows sit on flat panels (no shadow in Rosé, a hairline edge in the
evening), and one thing per screen floats on a soft, warm shadow: *Up next* on Home, with the sprig standing on
its ground and Start full width under it. Sheets float too. Words are the system font in five sizes (13, 15, 17,
28, 44 px) and two weights with one grey for second lines; Barlow Condensed (`fonts/`) is for numbers only.

A session is a sheet over Home: it rises to just under the status bar and Home stays showing behind it, smaller
and dimmed. Its bar is one line: *Início* closes it, the day over its focus sits in the middle, the day's mark on
the right. From the top of its list the whole session can also be pulled down to close (v4.0.1, Carolina's
ask; made smoother in v4.0.2 and brought to Strength Rebuild the same day): the sheet follows the finger, and Home
behind it comes forward by the same measure — larger, brighter, its corners squaring off. Let go early and both
settle back; past ~110 px or on a flick the sheet carries on down from where it was let go while Home finishes
arriving from where the pull had brought it. Scrolled down, a pull still scrolls. One line per exercise and no cue on the rows, so a whole day reads on one screen. Tap a row and its
sheet rises from the bottom: the cue in full, warm-up, the ladder, weight and reps on big keys, the note, and a
button that does what the ring does (*Log set 2 of 3*). A finished lift's sheet shows what was banked and
*Clear these sets*. Finishing a lift is one phrase of about 0.85 s: the arc closes, the fill blooms, the check
writes itself, one petal lifts off, the row dims. At launch the greeting plays once as its own screen (below), off under
Reduce Motion.

**Lisboa** (v4.1, `lisboa.js` and `lisboa.css`): the launch greeting, a flat poster of one real view: Alfama from the
Miradouro das Portas do Sol, looking east. Left to right as they stand: São Vicente de Fora and the long monastery, the
Panteão's dome, the roofs stepping down to the Tagus, Santo Estêvão; the 28 passes along the terrace. Drawn from photos
of the spot, heights stretched a little. Nothing you can't see from that railing goes in (no castle, no bridge). A line
draws the skyline and lifts once the colour is in, and the houses come up under it. After 2.3 s (or a tap) the whole
poster shrinks into *Up next* and its inks turn to rosé: the card keeps the same shapes as three flat tones of her rose
(sun, landmarks, near roofs and ground), no outlines, behind the words and Start. The sprig walks from the railing to
the rise in that ground. Four lights by the clock: morning
(6 to 10:30, the sun coming up over the river), afternoon (to 16:30), evening (to 20) and night; the view faces east, so
evening has the moon, not a sunset. Earlier drafts: 620bef2 (every landmark), 97ea146 (one line, one sun, one tram).

Carolina's own, unchanged by v4: the Rosé palette, the Portuguese voice (the greeting, day names, *Início*,
*Dupla feita*, *Progresso*, *Boa, Carolina!*), the sprig, the day glyphs, the bloom on the save screen, the Pin
Road, the stacked Progresso with its shared timeline and percentages, and *Clap in, Reel out* on Rest done.

## Shared with Strength Rebuild

`shared.css` holds how things move and feel: the curves, a few lengths of time,
the corners and the pressed sizes. Names only, no colour. **The same bytes live
in both repos.** Change it in one app, copy it to the other in the same sitting,
and run the counter in both:

    python3 tools/count.py --other ../strength-rebuild

(As of v4 `shared.css` has one more name than Strength Rebuild's unshipped `claude/shared-pieces` copy:
`--r-sheet: 24px`, a sheet's top edge. Copy it over when that branch moves; until then `--other` reports
the two files differ.)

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
4. An editor opens as a sheet over the page, so the rows behind it do not move at all. Anything that still
   folds in place opens and closes by height, so the rows below travel instead of jumping.
5. Leaving answers the tap at once and eases out. No slow starts.
6. Every press answers, and every press has something behind it.
7. Transform and opacity only, plus height for folds. Everything stops under Reduce Motion.
