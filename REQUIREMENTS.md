# Requirement -> test -> status (v2.2.0)

**Pass** = executed and passed in Node or jsdom. **Not run** = needs a real browser or a person and has not been executed.
In-page Validation tab: 36 tests (run in Node with `run_validation.js`). Accessibility audit: 18 checks (`source/a11y_check.js`).

## Non-negotiable rules
| # | Requirement | Evidence | Status |
|---|---|---|---|
| 1 | Nothing scripted | All tables and verdict sentences are generated from simulation output. Expected values appear only as test references (your v1 numbers). | Pass |
| 2 | Derive, state assumptions, executable tests, "not run" where not executed | Theory tab, Validation tab, this table | Pass |
| 3 | Honest labels, no generic "AI beats PID" | Class badges + learns/assumes line per controller; wins, ties, losses computed (e.g. L2 vs C2T: worse in 100/100 trials on tilt, lower effort) | Pass |
| 4 | Learner benefit beside (a) ablation, (b) tuned classical at matched effort, (c) oracle | Compare auto-adds N0, C2, **C2T (tuned)**, C3, R; verdicts print paired counts, bootstrap CI of the RMS ratio and the effort ratio; Robustness gives matched-tilt and matched-effort lines | Pass |
| 5 | Single file, no CDN/fonts/telemetry, file://, plain scripts, Blob Worker with fallback | File audit; main-thread fallback exercised in jsdom | Pass (fallback); **Not run** (Worker path, file:// double-click) |
| 6 | v1-compat reproduces v1 numbers | Validation 1, 1b; UI gives 12.23/5.20/0.972 and 8.00/1.37/0.222 | Pass |

## Plant, hardware, randomness, events
| Requirement | Test | Status |
|---|---|---|
| Pendulum, Coulomb friction unknown to controllers | Validation 4, 5 | Pass |
| RK4 1 kHz, controller 200 Hz, ZOH, one-sample delay | Validation 2, 3 | Pass |
| Actuator A; Actuator B (DC motor + gearbox, peak torque spans range) | Validation 3b, 10 | Pass |
| Encoder + gyro models; 2-state Kalman with Q, R from specs | Validation 10 (NEES mean 1.90, 97% of steps in band) | Pass |
| Seeded PRNG, common random numbers, editable seed | Validation 8; seed fields | Pass |
| Timeline: initial tilt, multiple pulses, payload step, lean; excitation notice | jsdom | Pass |

## Controllers
| Requirement | Test | Status |
|---|---|---|
| C1, C2 (eigenvalue sweep), C3, C4 (embedded v1 weights) | Validation 1, 3b, 4, 7 | Pass (C4 provenance "seed 73, 2000/500" is quoted from the brief, not independently verified) |
| **C2T tuned classical baseline** (sigma = 2.0, the largest bandwidth with worst-case phase margin >= 35 deg over four corner plants, chosen on seed 9001) | Validation 3c: margin, simulated stability, eigenvalue sweep | Pass |
| L1 RBF; L2 Slotine-Li; R; adaptation-off ablation (L1 off == L2 off) | Validation 6, 6b; Experiment diagnostics | Pass |
| Default view C2, C3, L1, L2 | UI default | Pass |

## Evaluation
| Requirement | Test | Status |
|---|---|---|
| Monte Carlo 100/200/300, seeded, progress, cancel, Wilson CI, medians and 5-95th percentiles, failures separate | jsdom; Validation 9 | Pass |
| All metrics incl. noise sensitivity and compute time | Compare tables; compute time is relative only | Pass |
| Pareto with stated grid, scenario selectable, noise column, matched-tilt and matched-effort | jsdom | Pass |
| Feasibility bound; infeasible excluded | Validation 11 | Pass |
| Heatmaps (mass x height; tilt x torque limit) | jsdom | Pass |
| **Cross-seed replication** (MC seeds 1, 2, 3; Pareto seeds 77, 78, 79) | `replicate.js`: L1 lower tilt than C2T on all seeds (RMS ratio 0.80-0.82) at higher effort; L2 higher tilt than C2T (ratio about 2.4) at lower effort; L1 is dominated only by C2 at sigma >= 2.4, which violates the 35 deg margin rule | Pass (replicated) |
| Theory tab computations | jsdom; Validation 5 | Pass (computed); plots **Not run** visually |

## Validation tab and Node hook
| 36 tests: v1 regression, RK4 order, energy, poles, Jacobian, Lyapunov, MLP parity, determinism, Wilson, Kalman/motor, C2/C2T stability, adaptation freeze | 36 pass, 0 fail, 0 not run | Pass |
| "module.exports hook" | `run_validation.js` extracts the inline core (an HTML file cannot be required) | Pass (deviation noted) |

## UI, pedagogy, exports, accessibility
| Requirement | Test | Status |
|---|---|---|
| Six tabs; persistent claims box; Reset loads nominal | jsdom | Pass |
| >= 2 experiments where learning does not help or loses | no excitation (tie), noise x60 (L1 loses), learning-rate cliff; saturation reported as measured (learners did not lose) | Pass |
| Worksheet: 8 experiments, Bloom levels, JSON export | jsdom | Pass |
| Exports: CSV, JSON, printable report | jsdom (report built, print() called) | Pass |
| Exports: PNG download, print output | needs a browser | **Not run** |
| WCAG AA contrast (text 4.5:1 light and dark; chart lines 3:1; heatmap text 4.5:1 from rendered cells) | a11y_check.js (found and fixed: heatmap text 2.9:1, one chart colour 2.99:1) | Pass (computed) |
| Colour-blind-safe palette with distinct dash styles | 9/9 unique colour + dash pairs; Okabe-Ito-derived colours | Pass (not simulated through a colour-vision filter) |
| ARIA names on every control (0 of 101 unnamed) and canvases; tab roles; arrow-key tab navigation; skip link; focus style; reduced-motion CSS | a11y_check.js (jsdom) | Pass |
| Usable at 360 px | static CSS audit only (grid minimum 300 px <= 336 px content; no wider fixed widths) | **Not run** (no rendered layout test) |
| Screen-reader behaviour, real keyboard focus order, assistive-tech testing | needs a person with a browser | **Not run** |

## Known limitations
- Simulation only; no hardware validation.
- L2 Lyapunov test covers the continuous law only; the delayed 200 Hz loop has no proof (too-high L1 gain destabilises it, Worksheet 7).
- Heatmap cells default to 10 trials; Pareto 20-60 trials per point.
- Learner and C2T defaults were set on a separate seed (9001); evaluation seeds are 1, 2, 3, 11, 12, 77, 78, 79.
- C2T's margin criterion uses the continuous loop with an equivalent delay (1.5 Ts + actuator lag); L1 and L2 have no comparable margin estimate.
