# Week 13 — Lab report

**Name:** Жағыпар Дидар Қанатұлы
**Group:** CSCI-2208
**Date:** 2026-12-08

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.
Write GitHub's real issue and pull request numbers (`#4`, not "Issue 1") wherever a number is asked.

---

## 1. Setup

| | |
| --- | --- |
| Starting point | week-12 |
| Baseline commit — Part 1, step 5 | `291999b` |
| Stack (language, framework, test runner) | TypeScript, React + Vite, Vitest 3.2.4 |
| Test command | `npm test` (from `week-13/app/`) |
| My GitHub username | ZhagiparIIDidar |
| My reviewer's GitHub username (reviews my PR) | Yerassy11 |
| The classmate whose PR I review (GitHub username) | Yerassy11 |
| AI chat for Parts 7–8 (tool) | Antigravity |
| Its exact model | Gemini 4 Hydrogen (High) |

---

## 2. Task 1 — the repository baseline

### 2.1 README and .gitignore

| | |
| --- | --- |
| Setup command in `app/README.md` | `npm install` |
| Test command in `app/README.md` | `npm test` |
| What `app/.gitignore` excludes | `.env`, `.env.*` (except `!.env.example`), `node_modules`, `dist/`, `coverage/`, `*.tsbuildinfo`, `.vite/` (and un-ignores `!booking.ts`, `!lib/`, `!lib/**` overridden by root `.gitignore`) |

The output of `git check-ignore -v week-13/app/.env week-13/app/node_modules`, from the
repository root:

```text
week-13/app/.gitignore:1:.env	week-13/app/.env
week-13/app/.gitignore:4:node_modules	week-13/app/node_modules
```

### 2.2 The baseline tests

The test command and its **real** output on the baseline, before any change:

```text
$ cd week-13/app && npm test

> test
> vitest run


 RUN  v3.2.4 D:/MyFiles/Study/SE/practices/SE-practice/week-13/app

 ✓ project/src/booking.test.ts (24 tests) 4ms
 ✓ project/src/contract.test.ts (11 tests) 4ms
 ✓ project/src/explain.test.ts (29 tests) 725ms

 Test Files  3 passed (3)
      Tests  64 passed (64)
   Start at  22:29:18
   Duration  1.38s (transform 189ms, setup 0ms, collect 387ms, tests 732ms, environment 0ms, prepare 654ms)
```

---

## 3. Task 2 — the issues

### 3.1 Two issues

| | Issue #1 — the message | Issue #2 — the regression test |
| --- | --- | --- |
| GitHub number | #18 | #19 |
| Title | Improve feedback for invalid duration > 120 | Add a regression test for 121 minutes |
| Current behaviour | Shows "A booking can last at most 120 minutes." without stating the entered duration (121) or what to do | No test pins the 121-minute message text (`contract.test.ts` T5 checks only `isAvailable` and `reasonCode`) |
| Expected behaviour | Message states 121 minutes entered, the 120-minute limit, and what to do, with reasonCode still `too_long` | Regression test C3 fails if `reasonCode` is not `too_long` or if the message omits `121` or `120` |
| Acceptance criteria | AC2: duration is > 0 and <= 120 minutes. AC6: invalid inputs show understandable feedback. | C3 (11:30, 121 min) returns `too_long` and names 120; C2 (11:30, 120 min) remains `available`. |
| Owner (assignee) | ZhagiparIIDidar | ZhagiparIIDidar |
| Labels | test | bug |
| Status (board column or open / closed) | open | open |
| Linked to | #19 | Related to #18 |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->
`evidence/issues.png` shows both issues in the GitHub Open list. Issue #18 has the `test` label and issue #19 has the `bug` label.

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | `fix/duration-feedback` |
| Created from | `week-13` (`291999b`) |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| `cc6921a` | Explain the 120-minute limit for 121-minute requests (#18) | #18 |
| `9f3aa60` | C3: add regression test for 121-minute too_long message (#19) | #19 |
| `d3b0a9f` | C3: assert the corrective instruction in the 121-minute message (#19) | #19 |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| `project/src/lib/checkAvailability.ts` | Computed entered `durationMin` (`endMin - startMin`) and updated the `too_long` message to name 121, 120, and what to do | #18 |
| `project/src/contract.test.ts` | Added C2 boundary test (120 min -> `available`) and C3 regression test (121 min -> `too_long`, checks 121 and 120) | #19 |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` — Enter a duration from 1 to 120 minutes. | `invalid_time` — Enter a duration from 1 to 120 minutes. | PASS |
| C2 | 11:30, 120 min | `available` | `available` — Room A-101 is available 11:30-13:30. | `available` — Room A-101 is available 11:30-13:30. | PASS |
| C3 | 11:30, 121 min | `too_long` (with the new message) | `too_long` — A booking can last at most 120 minutes. | `too_long` — 121 minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less. | PASS |
| C4 | 10:30, 60 min | `overlap` | `overlap` — Overlaps the booking 10:00-11:00. | `overlap` — Overlaps the booking 10:00-11:00. | PASS |
| C5 | 11:30, 60 min, blocked = yes | `room_blocked` | `room_blocked` — Room A-101 is blocked. | `room_blocked` — Room A-101 is blocked. | PASS |
| C6 | 13:00, 60 min | `available` | `available` — Room A-101 is available 13:00-14:00. | `available` — Room A-101 is available 13:00-14:00. | PASS |
| C7 | run C1–C6, then inspect bookings | `unchanged` (still B1 and B2) | `unchanged` — B1 (10:00-11:00) and B2 (14:00-15:00) | `unchanged` — B1 (10:00-11:00) and B2 (14:00-15:00) | PASS |

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->
`project/src/contract.test.ts`, `"C3: 121 minutes is too_long and says the limit"`

The test command and its **real** output on the branch:

```text
$ cd week-13/app && npm test

> test
> vitest run


 RUN  v3.2.4 D:/MyFiles/Study/SE/practices/SE-practice/week-13/app

 ✓ project/src/booking.test.ts (24 tests) 7ms
 ✓ project/src/contract.test.ts (13 tests) 6ms
 ✓ project/src/explain.test.ts (29 tests) 734ms

 Test Files  3 passed (3)
      Tests  66 passed (66)
   Start at  23:38:05
   Duration  1.78s (transform 311ms, setup 0ms, collect 501ms, tests 747ms, environment 1ms, prepare 1.10s)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->
`evidence/before.png` shows the original duration warning for a 121-minute request at 11:00. `evidence/after.png` shows the revised warning for a 121-minute request at 11:30. Both show `reasonCode: too_long`. The lab requires a baseline capture at 11:30 to match the feature screenshot.

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | https://github.com/ZhagiparIIDidar/SE-practice/pull/20 |
| Base ← compare | `week-13` ← `fix/duration-feedback` |
| Title | Explain the 120-minute limit for 121-minute requests (#18, #19) |
| Issues linked | #18, #19 |

Local description draft. The screenshot verifies the title, branches and links to both issues.

```text
## Problem
Closes/addresses #18 and #19.
For a 121-minute request on Room A-101, the checker previously returned `too_long` with the generic message `"A booking can last at most 120 minutes."`, without telling the student what duration they entered or what to do next, and no regression test pinned the message text.

## Changed files
- `week-13/app/project/src/lib/checkAvailability.ts`: compute `durationMin = endMin - startMin` and return `"<N> minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less."` while keeping `reasonCode: "too_long"` and all booking rules unchanged.
- `week-13/app/project/src/contract.test.ts`: add C2 (`120` min -> `available`) and C3 (`121` min -> `too_long` naming both `121` and `120`) regression tests.

## Test evidence
- `npm test` inside `week-13/app/`: 3 test files passed, 66 tests passed (`booking.test.ts`: 24, `contract.test.ts`: 13, `explain.test.ts`: 29).
- Cases C1–C7 re-run after the change: all 7 cases PASS with unchanged reason codes (`C1: invalid_time`, `C2: available`, `C3: too_long`, `C4: overlap`, `C5: room_blocked`, `C6: available`, `C7: bookings B1/B2 unchanged`).
- Before/after screenshots attached below (`before.png`, `after.png`).

## Risks
Low risk: only the `too_long` feedback string in `checkAvailability.ts` and unit tests in `contract.test.ts` changed. Booking rules, rule ordering, and existing bookings B1/B2 were not modified.
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | Yerassy11 |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | `project/src/contract.test.ts:83` - C2 correctly checks that a 120-minute request remains available under AC2. C3 checks rejection and the numbers 120 and 121, but it would still pass if "Choose 120 minutes or less" disappeared from the message. Please add an assertion for this corrective instruction so the regression test also protects the actionable feedback required by AC6, then rerun the suite. | Good catch. I added an assertion in C3 that the message contains the instruction "Choose 120 minutes or less" (commit d3b0a9f). Full suite after the change: 66 passed, 0 failed. C2 is unchanged and still checks that 120 minutes is available. | Commit d3b0a9f adds the requested assertion. |
| 2 | `project/src/lib/checkAvailability.ts:42` - The updated message includes the actual duration calculated from endMin - startMin, the 120-minute limit and the instruction to choose 120 minutes or less. This addresses AC6. The shown diff preserves reasonCode: "too_long" and isAvailable: false, so the change remains focused on feedback. | Thanks for checking. The code and booking logic are unchanged; only the message text changed. The test update will make the instruction part of the contract. | No additional edit was requested for the implementation. |

**Decision:** approve

The initial GitHub review requested a C3 assertion, as quoted below. The author confirmed that Yerassy11 approved after commit d3b0a9f. The final approval wording is pending.

> The implementation provides the required feedback, and C2 protects the inclusive 120-minute boundary. I request one focused test improvement before approval: add an assertion that C3 includes the instruction to reduce the duration, then provide the updated test output. My review is based on the displayed diff; I have not independently run this branch.

Source: `evidence/pr-review-1.png` and `evidence/pr-review-2.png`.

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | https://github.com/Yerassy11/se-practice/pull/20 |

The comments and replies below are English summaries of the notes in `sandbox/week-13-reviews.md`.

PR facts (from description): modifies `availabilityContract.ts` (new `too_long` message: `"You requested 121 minutes. The maximum is 120 minutes. Please choose 120 minutes or less."`) and `availabilityContract.test.ts` (C3 regression test + C2 test for exactly 120 minutes). Baseline `10d47b3`: 56 tests pass; feature branch: 58 tests pass; the new C3 test fails against the baseline; `reasonCode` stays `too_long`.

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | In `availabilityContract.ts`, the old warning gave limited feedback for 121 minutes. The new warning states the requested duration, the 120-minute limit, and what to do. The reason code remains `too_long`. | Yerassy11 confirmed that the new warning meets AC6 and that the duration condition, reason code, and availability decision satisfy AC2. | No edit requested. |
| 2 | For `availabilityContract.test.ts`, I reported 56 passing Vitest tests on the baseline and 58 on the feature branch, with C1 through C7 passing. C3 fails against the baseline because the old warning omits 121. The booking logic is outside the change. | Yerassy11 confirmed that all 58 tests passed, including coverage of the duration boundary, overlaps, and blocked rooms. | No edit requested. |

**Decision:** approve

GitHub records the approval by ZhagiparIIDidar. The notes support the following rationale. C3 verifies the new feedback, and the boundary and booking checks still pass.


---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

````text
Review this pull request diff in read-only mode: do not rewrite or modify any file. Review it three times, as three reviewers: a security reviewer (permissions, secrets, input risks), a performance reviewer (unnecessary work, regressions) and a test reviewer (missing cases, weak assertions). For each finding give the file and line, a severity (high, medium or low) and the evidence.

Here is the diff (`week-13/evidence/fix.diff`):

~~~diff
diff --git a/week-13/app/project/src/contract.test.ts b/week-13/app/project/src/contract.test.ts
index 970f114..d0aa0a2 100644
--- a/week-13/app/project/src/contract.test.ts
+++ b/week-13/app/project/src/contract.test.ts
@@ -62,6 +62,30 @@ describe("Week 12 contract — Room A-101 (T1–T8)", () => {
     expect(res.reasonCode).toBe("too_long");
   });
 
+  it("C2: 120 minutes at 11:30 remains available", () => {
+    const res = evaluateContractRequest(ROOM_A101, {
+      start: "11:30",
+      durationMinutes: "120",
+      now: "09:00",
+      roomBlocked: false,
+    });
+    expect(res.isAvailable).toBe(true);
+    expect(res.reasonCode).toBe("available");
+  });
+
+  it("C3: 121 minutes is too_long and says the limit", () => {
+    const res = evaluateContractRequest(ROOM_A101, {
+      start: "11:30",
+      durationMinutes: "121",
+      now: "09:00",
+      roomBlocked: false,
+    });
+    expect(res.isAvailable).toBe(false);
+    expect(res.reasonCode).toBe("too_long");
+    expect(res.message).toContain("121");
+    expect(res.message).toContain("120");
+  });
+
   it("T6: past start time (08:00, 30 min) -> past_time", () => {
     const res = evaluateContractRequest(ROOM_A101, {
       start: "08:00",
diff --git a/week-13/app/project/src/lib/checkAvailability.ts b/week-13/app/project/src/lib/checkAvailability.ts
index 76795ba..c2b5650 100644
--- a/week-13/app/project/src/lib/checkAvailability.ts
+++ b/week-13/app/project/src/lib/checkAvailability.ts
@@ -34,11 +34,12 @@ export function checkAvailability(input: CheckInput): CheckResult {
     };
   }
   if (issue?.kind === "duration") {
+    const durationMin = endMin - startMin;
     return {
       decision: "invalid",
       isAvailable: false,
       reasonCode: "too_long",
-      reason: "A booking can last at most 120 minutes.",
+      reason: `${durationMin} minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.`,
     };
   }
   if (issue?.kind === "blocked") {
~~~

Return your structured review with all three reviewers (security, performance, tests), including exact file and line, severity (high, medium, or low), and evidence for each finding.
````

The answer, unedited:

````text
Read-only review of `week-13/evidence/fix.diff` (covering `week-13/app/project/src/contract.test.ts` and `week-13/app/project/src/lib/checkAvailability.ts`). Line numbers below refer to the post-patch files (with pre-patch context noted where helpful).

---

 ### 1. Security Reviewer (Permissions, Secrets, Input Risks)

Summary: No `high` or `medium` security issues. The diff introduces no credential/secret material, no permission/authorization changes, and no dangerous sinks (HTML injection, eval, shell, network).

- **[Low] Implicit reliance on callee validation before arithmetic/string interpolation**
  - **File & Line:** `week-13/app/project/src/lib/checkAvailability.ts:37,42`
  - **Evidence:** `const durationMin = endMin - startMin;` (line 37) is interpolated into `reason: \`${durationMin} minutes is too long: a booking can last at most 120 minutes. Choose 120 minutes or less.\`` (line 42). While `checkAvailability` itself does not re-validate `startMin`/`endMin`, `getBookingIssue` (`week-13/app/project/src/booking.ts:27-37`) enforces `Number.isFinite`, `Number.isInteger`, `0 <= start < end <= 1440`, and `end - start > 120` before returning `{ kind: "duration" }`. Furthermore, `evaluateContractRequest` (`checkAvailability.ts:78`) validates raw input via `validateContractInput` (`week-13/app/project/src/lib/validation.ts:43-80`), and the UI renders `result.reason` as escaped JSX text (`week-13/app/project/src/components/DecisionPanel.tsx:61`). Consequently, `durationMin` is guaranteed to be an integer in `[121, 1440]` with no XSS or `NaN`/`Infinity` leakage risk; the coupling to `getBookingIssue`'s guards is only a minor defense-in-depth observation.

---

 ### 2. Performance Reviewer (Unnecessary Work, Regressions)

Summary: No `high` or `medium` performance regressions. Production code adds only a single O(1) subtraction and short template string on an error path.

- **[Low] Duplicate test execution between `T5` and `C3`**
  - **File & Line:** `week-13/app/project/src/contract.test.ts:76-87` (duplicates `contract.test.ts:54-63`)
  - **Evidence:** `C3` (lines 76–87) calls `evaluateContractRequest(ROOM_A101, { start: "11:30", durationMinutes: "121", now: "09:00", roomBlocked: false })`, which is identical to `T5` (lines 54–63), differing only in adding the two `res.message` assertions (lines 85–86). This runs the same validation and availability check twice in the test suite for negligible benefit.
- **[Low] Redundant duration subtraction on the error path**
  - **File & Line:** `week-13/app/project/src/lib/checkAvailability.ts:37`
  - **Evidence:** `const durationMin = endMin - startMin;` recomputes the difference already evaluated in `getBookingIssue` (`week-13/app/project/src/booking.ts:37`: `if (end - start > 120)`). Cost is a single integer subtraction on an error path only, so there is no measurable regression.

---

 ### 3. Test Reviewer (Missing Cases, Weak Assertions)

- **[Medium] Weak substring assertions in `C3` fail to verify message semantics or `decision`**
  - **File & Line:** `week-13/app/project/src/contract.test.ts:83-86`
  - **Evidence:** `C3` only asserts `expect(res.message).toContain("121")` and `expect(res.message).toContain("120")`, and omits `expect(res.decision).toBe("invalid")`. Substring checks for `"121"` and `"120"` would still pass on broken or contradictory messages such as `"1210 minutes ... 120"` or `"121 minutes is fine, 120 is not"`, and never verify the new guidance text (`"Choose 120 minutes or less."`).
- **[Medium] Missing test for non-`121` over-limit durations to verify dynamic `durationMin` calculation**
  - **File & Line:** `week-13/app/project/src/contract.test.ts:76-87` and `week-13/app/project/src/lib/checkAvailability.ts:37,42`
  - **Evidence:** `checkAvailability.ts:37,42` dynamically computes `durationMin = endMin - startMin`, but `C3` only tests `"121"`. A hardcoded `"121 minutes is too long..."` string in `checkAvailability.ts` would still pass all tests. There is no test covering another over-limit value (e.g., `"150"` or numeric `180`) or large valid-day durations (e.g., `"720"`).
- **[Low] Weak assertions and narrow boundary context in `C2`**
  - **File & Line:** `week-13/app/project/src/contract.test.ts:65-74`
  - **Evidence:** `C2` only asserts `res.isAvailable` and `res.reasonCode` (lines 72–73), omitting `res.decision` (`"available"`) and `res.message` (`"Room A-101 is available 11:30-13:30."`), unlike `T1` (`contract.test.ts:15-17`). Additionally, `C2` only exercises `11:30` + `120` min (`13:30`) in the middle of an open window, without testing `120`-minute boundaries adjacent to a booking (`12:00` + `120` touching `B2` at `14:00`) or ending at `24:00` (`22:00` + `120`).
- **[Low] No direct unit test for `checkAvailability()` return fields (`reason`, `decision`)**
  - **File & Line:** `week-13/app/project/src/contract.test.ts:65-87` and `week-13/app/project/src/lib/checkAvailability.ts:36-44`
  - **Evidence:** Every test in `contract.test.ts` routes through `evaluateContractRequest()`. `checkAvailability()` itself has no direct unit test verifying `decision: "invalid"`, `isAvailable: false`, `reasonCode: "too_long"`, and the updated `reason` string when given a `CheckInput` directly.
````

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| security | The duration message relies on the bounds checks in `getBookingIssue`. | `app/project/src/lib/checkAvailability.ts:37` | low | confirmed | `booking.ts:27-37` checks for finite integers within the allowed range before returning a duration issue. `DecisionPanel.tsx:61` renders the reason as React text. |
| performance | The over-limit branch calculates the duration twice. | `app/project/src/lib/checkAvailability.ts:37` | low | confirmed | `booking.ts:37` evaluates `end - start > 120`. The rejection branch calculates the difference again to include it in the warning. The cost is one additional subtraction per over-limit request. |
| tests | C3 lacks an assertion for the instruction to reduce the duration. | `app/project/src/contract.test.ts:87` | medium | unsupported | Commit `d3b0a9f` added `expect(res.message).toContain("Choose 120 minutes or less")`. The final C3 test fails if that instruction is removed. |

The classifications refer to the final revision. Codex helped check the source lines and draft the explanations.

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
Draft a bounded background-agent task for a 121-minute validation test. Use an isolated feature branch and fictional test data only. Allow only repository inspection, focused edits and local tests. Return a diff, test output and a reviewable PR description. Require human approval before merge; do not deploy.

Project file list (under week-13/app/):
- README.md
- .gitignore
- AGENTS.md
- package.json
- package-lock.json
- project/index.html
- project/package.json
- project/package-lock.json
- project/tsconfig.json
- project/tsconfig.node.json
- project/vite.config.ts
- project/src/App.tsx
- project/src/main.tsx
- project/src/types.ts
- project/src/index.css
- project/src/booking.ts
- project/src/booking.test.ts
- project/src/contract.test.ts
- project/src/explain.ts
- project/src/explain.test.ts
- project/src/data/rooms.ts
- project/src/lib/checkAvailability.ts
- project/src/lib/time.ts
- project/src/lib/validation.ts
- project/src/components/BookingForm.tsx
- project/src/components/DecisionPanel.tsx
- project/src/components/RoomSelector.tsx
- project/src/components/RoomTimeline.tsx

Test command (from week-13/app/): npm test
```

The answer, unedited:

```text
Here is a bounded background-agent task specification tailored to `week-13/app/`:

---

### Bounded Background-Agent Task: 121-Minute Validation Regression Test

#### 1. Objective
Add a focused regression test (and verify boundary behavior) for a **121-minute booking request** (`start: "11:30"`, `durationMinutes: "121"`, `now: "09:00"`, `roomBlocked: false`) using only fictional test data (`Room A-101` in `week-13/app/project/src/data/rooms.ts` with bookings `B1` 10:00–11:00 and `B2` 14:00–15:00). Confirm:
- `121` minutes evaluates to `isAvailable: false`, `reasonCode: "too_long"`, and a validation message explaining the `120`-minute limit.
- The `120`-minute boundary (`11:30`, `120` min) remains `isAvailable: true` (`reasonCode: "available"`).
- Existing fictional booking data (`B1`, `B2`) remains unmutated.

#### 2. Environment, Branching, and Sandbox Constraints
- **Sandbox:** Isolated local/container repository sandbox with no network access and no production credentials.
- **Branching:** Create and work strictly on an isolated feature branch (e.g., `test/121-min-validation` or `fix/duration-feedback`) branched from `week-13`. Never commit or push directly to `week-13` or `main`.
- **Test Data:** Fictional sample data only (`SAMPLE_ROOMS[0]` / Room `A-101` in `week-13/app/project/src/data/rooms.ts`). No real student, staff, or room data.
- **Runtime Limit:** Bounded execution (e.g., max 10 minutes wall-clock time; fail fast if tests hang or unexpected files are touched).

#### 3. Allowed Scope (Files & Commands)
- **Read-only inspection allowed:**
  - `week-13/app/AGENTS.md`
  - `week-13/app/README.md`
  - `week-13/app/package.json`
  - `week-13/app/project/src/booking.ts`
  - `week-13/app/project/src/lib/checkAvailability.ts`
  - `week-13/app/project/src/lib/validation.ts`
  - `week-13/app/project/src/data/rooms.ts`
  - `week-13/app/project/src/booking.test.ts`
  - `week-13/app/project/src/contract.test.ts`
- **Focused edits allowed only in:**
  - `week-13/app/project/src/contract.test.ts` (and optionally `week-13/app/project/src/booking.test.ts` if covering `availabilityReason` / `canBook` for 120 vs 121 minutes).
- **Allowed commands:**
  - Read-only VCS/inspection commands (`git status`, `git diff`, `git branch`, file reads).
  - Local test runner from `week-13/app/`: `npm test` (runs `vitest run` over `booking.test.ts`, `contract.test.ts`, and `explain.test.ts`).

#### 4. Forbidden Actions
- Do **not** modify booking rules (`week-13/app/project/src/booking.ts`), validation/check logic (`checkAvailability.ts`, `validation.ts`), sample room fixtures (`rooms.ts`), UI components, `package.json`, or any files outside `week-13/app/`.
- Do **not** install new dependencies (`npm install`), access external APIs, read/write `.env` files, or introduce secrets/credentials.
- Do **not** merge directly into `week-13` or `main`.
- Do **not** deploy, publish, or trigger any CI/CD release action.

#### 5. Required Outputs / Deliverables
1. **Isolated feature branch** containing only the focused test commit(s).
2. **Patch / Diff:** Clean `git diff` limited to the allowed test file(s) under `week-13/app/`.
3. **Test Output:** Full unedited stdout/stderr from running `npm test` in `week-13/app/`, confirming all suites (`booking.test.ts`, `contract.test.ts`, `explain.test.ts`) pass.
4. **Reviewable PR Description** targeting `week-13` with four sections:
   - `## Problem` — why the 121-minute validation test is being added and which acceptance criteria (`AC2`, `AC5`, `AC6`) it pins.
   - `## Changed files` — exact list of modified test file(s).
   - `## Test evidence` — summary of the 120-min boundary, 121-min rejection (`too_long` + limit message), unmutated bookings check, and `npm test` pass count.
   - `## Risks` — scope limits, confirmation that production/booking logic was untouched, and no deployment side effects.

#### 6. Approval Gate & Rollback
- **Human Approval Gate:** PR must remain open and unmerged until a human reviewer inspects the diff, test output, and PR description and explicitly approves.
- **No Deployment:** Merging or deploying by the agent is strictly prohibited.
- **Rollback:** Discard/close the PR and delete the feature branch (`git branch -D <feature-branch>`), or `git revert <merge-commit>` if ever merged prematurely.
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | Add regression test C3 for the 121-minute validation message and verify 120-minute boundary C2 (#19) using fictional Room A-101 data only |
| Allowed files | Read: `project/src/lib/checkAvailability.ts`, `project/src/data/rooms.ts`, `project/src/contract.test.ts`, `README.md`, `AGENTS.md`. Edit: `project/src/contract.test.ts` only |
| Allowed commands | `git status`, `git diff`, `git branch`, and `npm test` (from `week-13/app/`) |
| Runtime limit | 10 minutes wall-clock maximum |
| Sandbox | Isolated container/local sandbox with no network access, no production credentials, working on an isolated feature branch from `week-13` |
| Forbidden | Reading/writing secrets or `.env` files, production access, deployment/publishing, installing packages, editing booking logic or files outside `week-13/app/`, and direct merge or push to `week-13` or `main` |
| Must return | Isolated feature branch, focused `git diff`, unedited `npm test` logs, and a reviewable pull request (PR) targeting `week-13` |
| Human approval | Human reviewer (classmate `Yerassy11` / repository owner) must inspect the PR diff, test output, and checklist and approve before merge |
| Rollback | Close the PR without merging and delete the feature branch (`git branch -D <feature-branch>`), or `git revert <merge-commit>` if merged prematurely |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | yes | PR #20 links issues #18 and #19 in the Problem section. |
| Diff is focused; no secrets or unrelated changes | yes | The baseline-to-feature diff changes only checkAvailability.ts and contract.test.ts. |
| Required tests pass and evidence is visible | yes | The review reply records 66 passing tests. An independent run passed 64 tests on the baseline and 66 on d3b0a9f. |
| Reviewer questions are answered | yes | Both replies appear in the review screenshots. Commit d3b0a9f adds the requested C3 assertion. |
| Human reviewer approves before merge | yes | The author confirmed approval by Yerassy11 after d3b0a9f. The saved screenshots show the earlier change request and replies. |

**Decision:** MERGED

| | |
| --- | --- |
| Merge commit (if merged) | `c80f0a8` |
| Blocker and next step (if NO MERGE) | N/A |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
*   3b272c0 Merge remote-tracking branch 'origin/week-13' into week-13
|\
| *   c80f0a8 Merge pull request #20 from ZhagiparIIDidar/fix/duration-feedback
| |\
| | * d3b0a9f C3: assert the corrective instruction in the 121-minute message (#19)
| | * 9f3aa60 C3: add regression test for 121-minute too_long message (#19)
| | * cc6921a Explain the 120-minute limit for 121-minute requests (#18)
| |/
* | 8daa105 lab-report.md
* | a716d76 AI Usage Disclosure, lab-report.md Setup
|/
* 291999b baseline
* 6a7d9aa inital commit
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | #18, #19 |
| Branch | `fix/duration-feedback` |
| Commit IDs | `cc6921a`, `9f3aa60`, `d3b0a9f`, `c80f0a8` |
| Pull request | https://github.com/ZhagiparIIDidar/SE-practice/pull/20 |
| Reviewer | Yerassy11 |
| Test result | C1-C7 PASS, recorded feature suite 66 passed |
| Final merge status | MERGED (`c80f0a8`) |

### 9.5 Checks I am keeping as FAIL or ERROR

| Check | Why it stays |
| --- | --- |
| none | All workflow checks pass. |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the collaboration prevented or
     improved. Name at least one issue (#4), case (C3) or review comment.
     Worthless: "Code review is important and teamwork helps. AI was useful."
     Worth everything: "My reviewer asked whether C2 still passed, and it did not: my new check used
     >= 120, so 120 minutes became too_long. Without the review that would have reached week-13.
     The AI's security reviewer said the message 'leaks the duration', which I marked unsupported:
     it is the student's own input. Issue #5's test now pins both the code and the limit." -->

<!-- Write your reflection below this line -->

For Issue #19, I wrote a regression test (C3) to validate a 121-minute booking request. Initially, the test checked for the `too_long` reason code and confirmed that the numbers 121 and 120 appeared in the error message. During the review, Yerassy11 pointed out a gap: C3 would still pass even if the corrective instruction "Choose 120 minutes or less" were removed, leaving users without clear guidance on how to fix their input. Following this feedback, I added a dedicated assertion for that exact phrase in commit d3b0a9f. After the update, all 66 tests passed, including C2 for the 120-minute boundary. From this review, I learned that error message tests should not only verify limits or codes, but also explicitly assert the presence of actionable next steps so any accidental removal of user guidance is caught immediately.
