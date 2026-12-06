# Week 12 — Lab report

**Name:** Жағыпар Дидар Қанатұлы
**Group:** CSCI-2208
**Date:** 2026-12-06

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Starting point (`week-11`, `week-10`, `week-08` or `new`) | week-11 |
| Baseline commit — Part 1, step 5 | (to be recorded right after `week-12: baseline frozen` commit) |
| Code-based stack (language, framework, test runner) | TypeScript 5.6.3, React 18.3.1, Vite 5.4.10 (5.4.21 installed), Vitest 3.2.4 |
| Low-code builder | Appsmith (free Community / Cloud plan) |
| Assistant (tool) | Antigravity |
| Its exact model (with its version, or `not displayed`) | Gemini 4 Hydrogen (High) |
| Where the code build ran (Bolt.new / my computer / Codespace) | my computer (Windows 11, local Vite + Vitest) |

---

## 2. Task 1 — the baseline

### 2.1 The frozen version

| | |
| --- | --- |
| Current version (commit hash) | `6a7d9aa` (`week-12` branch HEAD; `app/` copied from `week-11` commit `6045a1e`) |
| The availability function (file and name) | `project/src/booking.ts` (`availabilityReason`, `canBook`, `getBookingIssue`) and `project/src/lib/checkAvailability.ts` (`checkAvailability`) |
| The booking data the page holds now | `SAMPLE_ROOMS` in `project/src/data/rooms.ts`: 8 fictional rooms (`r-001`..`r-008`); default `r-001` Engineering Hall A (`blocked: false`) holds `09:00–10:00` Calculus I and `12:00–14:00` Physics 201 |
| The behaviour I expect, in one sentence | The user picks one of 8 rooms and sets `Current time`, `Start`, and `End` (`HH:MM`), and the app returns `available`, `unavailable`, or `invalid` (plus optional mock explanation) without modifying any room's bookings. |

### 2.2 The existing checks

The command you ran and its **real** output, before any change. A project with no checks yet: write
`none:` and why, in the block.

```text
$ npx vitest run

 RUN  v3.2.4 D:/MyFiles/Study/SE/practices/SE-practice/week-12/app

 ✓ project/src/booking.test.ts (24 tests) 3ms
 ✓ project/src/explain.test.ts (29 tests) 746ms

 Test Files  2 passed (2)
      Tests  53 passed (53)
   Start at  12:21:08
   Duration  1.38s (transform 114ms, setup 0ms, collect 209ms, tests 750ms, environment 0ms, prepare 417ms)
```

### 2.3 The baseline screenshot

<!-- What evidence/baseline.png shows. Write below this line -->

`evidence/baseline.png` shows the frozen Week 11 Smart Campus Room Availability Checker running locally on Vite (`http://127.0.0.1:4173/`) at 1280x900 desktop width. The left panel shows the room selector defaulting to `Engineering Hall A` (unblocked); the right panel shows `Current time` (`12:23`), `Start` (`10:00`), `End` (`11:00`), `Check availability` and `Reset` buttons, the `Today's schedule` timeline, the unsubmitted decision placeholder, and the two existing bookings (`09:00–10:00 Calculus I` and `12:00–14:00 Physics 201`).

---

## 3. Task 2 — the common contract, before any build

### 3.1 The user story

<!-- One story both builds share: As a ..., I want ..., so that ... -->

### 3.2 SC1–SC6, for both builds

How each build will **show** the criterion: the field, the message, the rule.

| ID | Criterion (the deck's) | Code-based build | Low-code build |
| --- | --- | --- | --- |
| SC1 | Start time must be in the future. | | |
| SC2 | Duration must be greater than zero and at most 120 minutes. | | |
| SC3 | Overlapping bookings are unavailable. | | |
| SC4 | Blocked room is unavailable. | | |
| SC5 | Display a clear decision without changing existing bookings. | | |
| SC6 | Invalid input receives understandable feedback. | | |

### 3.3 Inputs and outputs

| Field | Type and allowed values | Code-based control or value | Low-code control or value |
| --- | --- | --- | --- |
| `start` | | | |
| `durationMinutes` | | | |
| `roomBlocked` | | | |
| `now` | | | |
| `bookings` | | | |
| `isAvailable` | | | |
| `reasonCode` | | | |
| `message` | | | |

---

## 4. Task 3 — the code-based build

### 4.1 Three parts

| Part | File in `app/` (and function) | What it does |
| --- | --- | --- |
| Validation | | |
| Availability calculation | | |
| UI display | | |

### 4.2 How to run it

```text
$ npx vitest run

 RUN  v3.2.4 D:/MyFiles/Study/SE/practices/SE-practice/week-12/app

 ✓ project/src/booking.test.ts (24 tests) 3ms
 ✓ project/src/explain.test.ts (29 tests) 746ms

 Test Files  2 passed (2)
      Tests  53 passed (53)
   Start at  12:21:08
   Duration  1.38s (transform 114ms, setup 0ms, collect 209ms, tests 750ms, environment 0ms, prepare 417ms)
```

### 4.3 The implementation prompt and the answer

What you sent, exactly (the deck's prompt with `[environment]` replaced, and the contract if you sent
it):

```text
$ npx vitest run

 RUN  v3.2.4 D:/MyFiles/Study/SE/practices/SE-practice/week-12/app

 ✓ project/src/booking.test.ts (24 tests) 3ms
 ✓ project/src/explain.test.ts (29 tests) 746ms

 Test Files  2 passed (2)
      Tests  53 passed (53)
   Start at  12:21:08
   Duration  1.38s (transform 114ms, setup 0ms, collect 209ms, tests 750ms, environment 0ms, prepare 417ms)
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
$ npx vitest run

 RUN  v3.2.4 D:/MyFiles/Study/SE/practices/SE-practice/week-12/app

 ✓ project/src/booking.test.ts (24 tests) 3ms
 ✓ project/src/explain.test.ts (29 tests) 746ms

 Test Files  2 passed (2)
      Tests  53 passed (53)
   Start at  12:21:08
   Duration  1.38s (transform 114ms, setup 0ms, collect 209ms, tests 750ms, environment 0ms, prepare 417ms)
```

### 4.4 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| | | | |
| | | | |

### 4.5 Desktop and narrow screens

<!-- What evidence/code-desktop.png and evidence/code-narrow.png show, and anything you changed so the
     page works at phone width. Write below this line -->

---

## 5. Task 4 — the low-code build

### 5.1 The builder

| | |
| --- | --- |
| Builder | |
| Plan (must be a free one: say so) | |
| Built-in AI used (`no`, or `yes` and for what) | |
| Export (what is in `lowcode/`) | |

### 5.2 The configuration

| | |
| --- | --- |
| Start-time control | |
| Duration control | |
| Room-status control | |
| Current-time control | |
| Bookings data (where B1 and B2 live) | |
| Availability workflow (the rules, in order) | |
| Expressions or scripts (paste each one) | |

### 5.3 What the builder cannot implement

One row per requirement it could not meet, and what you did instead. If it met them all, one row:
`none`, and how you know.

| Requirement | What I did instead |
| --- | --- |
| | |

### 5.4 Incomplete, mocked or simulated

<!-- Name every part of the low-code build that is not real. "None" only if true. Write below this line -->

---

## 6. Task 5 — the identical tests

**Input** and **Expected** come from README §3.5, copied **before** either build. **Verdict:**
`PASS`, `FAIL`, `SIMULATED` or `NOT RUN`.

| ID | Input | Expected | Code-based observed | Code verdict | Low-code observed | Low-code verdict |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | | | | | | |
| T2 | | | | | | |
| T3 | | | | | | |
| T4 | | | | | | |
| T5 | | | | | | |
| T6 | | | | | | |
| T7 | | | | | | |
| T8 | | | | | | |

---

## 7. Task 6 — the engineering effort

### 7.1 Minutes per phase

Whole minutes, timed as you went.

| Phase | Code-based | Low-code |
| --- | --- | --- |
| Setup | | |
| Implementation | | |
| Debugging | | |
| Testing | | |

### 7.2 Results

| | Code-based | Low-code |
| --- | --- | --- |
| Acceptance tests passed (`N/8`, as in §6) | | |
| Unresolved defects (a number) | | |

### 7.3 Review, export and version control

| | Code-based | Low-code |
| --- | --- | --- |
| How a change is reviewed | | |
| How it is exported | | |
| How it is version-controlled | | |

### 7.4 Measured or impression

**Kind:** `measured` or `impression`. At least one of each.

| Statement | Kind |
| --- | --- |
| | |
| | |

---

## 8. Task 7 — the security review

**Result:** `ok`, `issue` or `n/a` (with the reason in the evidence).

| Area | What I inspected or tried | Code-based | Low-code | Evidence |
| --- | --- | --- | --- | --- |
| Input validation and output handling | | | | |
| Permissions and public sharing | | | | |
| Secrets | | | | |
| Connector access | | | | |
| Dependency and platform updates (SCA) | | | | |
| Safe manual runtime checks (DAST) | | | | |

**Only my own builds and my own account were tested:** yes / no

---

## 9. Comparison and recommendation

### 9.1 The comparison matrix

Evidence, not opinions. *Functional tests* is `N/8`, as in §6. *Build and repair time* is
implementation + debugging from §7.1, in minutes.

| Criterion | Code-based | Low-code | Evidence |
| --- | --- | --- | --- |
| Functional tests | | | |
| Build and repair time | | | |
| Customization | | | |
| Security controls | | | |
| Versioning / portability | | | |
| Ongoing cost | | | |

### 9.2 The comparison prompt and the answer

What you sent, exactly (the deck's prompt, then what you attached or pasted):

```text
$ npx vitest run

 RUN  v3.2.4 D:/MyFiles/Study/SE/practices/SE-practice/week-12/app

 ✓ project/src/booking.test.ts (24 tests) 3ms
 ✓ project/src/explain.test.ts (29 tests) 746ms

 Test Files  2 passed (2)
      Tests  53 passed (53)
   Start at  12:21:08
   Duration  1.38s (transform 114ms, setup 0ms, collect 209ms, tests 750ms, environment 0ms, prepare 417ms)
```

The answer, unedited:

```text
$ npx vitest run

 RUN  v3.2.4 D:/MyFiles/Study/SE/practices/SE-practice/week-12/app

 ✓ project/src/booking.test.ts (24 tests) 3ms
 ✓ project/src/explain.test.ts (29 tests) 746ms

 Test Files  2 passed (2)
      Tests  53 passed (53)
   Start at  12:21:08
   Duration  1.38s (transform 114ms, setup 0ms, collect 209ms, tests 750ms, environment 0ms, prepare 417ms)
```

### 9.3 Its claims, checked

**Label:** `confirmed`, `plausible` or `unsupported`.

| Claim (from the answer) | What I checked | Label |
| --- | --- | --- |
| | | |
| | | |
| | | |

### 9.4 My recommendation

**Recommended:** code-based / low-code

<!-- At least 40 words, citing your own numbers from §6, §7 and §8. Write below this line -->

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI produced, what it got
     wrong, and what you verified yourself. Name at least one test case (T1...).
     Worthless: "Low-code was easier but code is more flexible. AI helped a lot."
     Worth everything: "The builder's AI wrote the overlap rule with <=, so T7 (13:00, 60 min) came
     back Unavailable; I fixed the expression to <. The comparison answer said the builder 'encrypts
     all data', which I marked unsupported: nothing on the free plan's settings page says so. Setup
     took 34 minutes against 6." -->

<!-- Write your reflection below this line -->
