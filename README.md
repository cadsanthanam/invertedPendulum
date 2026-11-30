# Balance Lab v2.2.0: Learning Controllers vs PID on a Balancing Mechatronic Axis

## Use
Double-click `balance_lab_v2.html` (offline, file://; no CDN, fonts, storage or network calls).
Tabs: Experiment | Compare | Robustness | Theory | Validation | Worksheet.
`REQUIREMENTS.md` maps every requirement to its test and status (pass / not run).

## Headless checks (Node 18+)
    node run_validation.js balance_lab_v2.html      # 36 tests, no packages; exit code 1 on failure
    cd source && npm i jsdom
    node a11y_check.js                              # 18 accessibility checks on the built page
    node dom_test.js && node dom_test2.js           # functional page tests
    node replicate.js                               # cross-seed replication of the headline comparisons

## Source (source/)
| File | Role |
|---|---|
| balance_engine.js | plant, RK4, v1 simulator, legacy-MLP evaluation, PRNG, Wilson, tests 1-9 |
| balance_phase2.js | sensors, Kalman, actuators A/B, controllers C1-C4, C2T, R, L1, L2, ablation, Monte Carlo, Pareto |
| phase2_tests.js | v1-compat via new runner, NEES, motor, C2/C2T margins and stability, noise identity, adaptation freeze |
| core_jobs.js | job runner shared by the Web Worker and the main-thread fallback |
| ui_template.html | page shell, CSS, UI code |
| build.py | inlines engine + tests + v1 MLP weights (from v1_index.html) into one HTML |
| pick_c2t.js | how the C2T bandwidth (sigma = 2.0) was chosen: margins + tuning seed 9001 |
| a11y_check.js, replicate.js | accessibility audit; cross-seed replication |
| v1_index.html | your original v1 file (source of the MLP weights) |
| tune.js, report*.js, smoke.js, dom_test*.js | tuning, result tables, smoke and page tests |

## Rebuild
    cd source
    node balance_engine.js && node phase2_tests.js
    python3 build.py                 # writes ../balance_lab_v2.html
    node ../run_validation.js ../balance_lab_v2.html
