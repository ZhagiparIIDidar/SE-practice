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
| Starting point (`week-12`, `week-11` or `new`) | week-12 |
| Baseline commit — Part 1, step 5 | |
| Stack (language, framework, test runner) | TypeScript, React + Vite, Vitest 3.2.4 |
| Test command | `npm test` (from `week-13/app/`) |
| My GitHub username | ZhagiparIIDidar |
| My reviewer's GitHub username (reviews my PR) | |
| The classmate whose PR I review (GitHub username) | |
| AI chat for Parts 7–8 (tool) | Antigravity |
| Its exact model (with its version, or `not displayed`) | Gemini 4 Hydrogen (High) |

> **TODO(HUMAN):** Provide your reviewer's GitHub username and the classmate whose PR you will review, and add the baseline commit short hash once committed.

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
| GitHub number | | |
| Title | | |
| Current behaviour | | |
| Expected behaviour | | |
| Acceptance criteria | | |
| Owner (assignee) | | |
| Labels | | |
| Status (board column or open / closed) | | |
| Linked to | | |

### 3.2 The board

<!-- What evidence/issues.png shows: the board or the list, and where each issue is. Write below this line -->

---

## 4. Task 3 — the branch and the change

### 4.1 The branch

| | |
| --- | --- |
| Branch name | |
| Created from | |

### 4.2 Its commits

One row per commit on the branch. The message is the one you wrote, copied.

| Commit (short hash) | Message | Issue |
| --- | --- | --- |
| | | |
| | | |

### 4.3 The changed files

| File in `app/` | What changed | Issue |
| --- | --- | --- |
| | | |
| | | |

### 4.4 The message, before and after

| | Message for 11:30, 121 min |
| --- | --- |
| Before (baseline) | A booking can last at most 120 minutes. |
| After (branch) | |

---

## 5. Task 4 — the tests

### 5.1 C1–C7, before and after

**Input** and **Expected** come from README §3.4. **Observed:** the reason code, then the message.
**Verdict** (for the branch): `PASS`, `FAIL` or `NOT RUN`.

| ID | Input | Expected | Before: observed | After: observed | Verdict |
| --- | --- | --- | --- | --- | --- |
| C1 | 11:30, 0 min | `invalid_time` | `invalid_time` — Enter a duration from 1 to 120 minutes. | | |
| C2 | 11:30, 120 min | `available` | `available` — Room A-101 is available 11:30-13:30. | | |
| C3 | 11:30, 121 min | `too_long` (with the new message) | `too_long` — A booking can last at most 120 minutes. | | |
| C4 | 10:30, 60 min | `overlap` | `overlap` — Overlaps the booking 10:00-11:00. | | |
| C5 | 11:30, 60 min, blocked = yes | `room_blocked` | `room_blocked` — Room A-101 is blocked. | | |
| C6 | 13:00, 60 min | `available` | `available` — Room A-101 is available 13:00-14:00. | | |
| C7 | run C1–C6, then inspect bookings | `unchanged` (still B1 and B2) | `unchanged` — B1 (10:00-11:00) and B2 (14:00-15:00) | | |

### 5.2 The suite on the branch

The regression test (file and test name):

<!-- e.g. src/request.test.ts, "C3: 121 minutes is too_long and says the limit". Write below this line -->

The test command and its **real** output on the branch:

```text
(paste here)
```

### 5.3 Before and after

<!-- What evidence/before.png and evidence/after.png show. Write below this line -->

---

## 6. Task 5 — the pull request

| | |
| --- | --- |
| Pull request URL | |
| Base ← compare | |
| Title | |
| Issues linked | |

The description as it stands on GitHub, pasted:

```text
(paste here)
```

---

## 7. Task 6 — the human code review

### 7.1 The review I received

| | |
| --- | --- |
| Reviewer (GitHub username) | |

Copy each comment as written. **Changed:** what you changed in reply, or `no` and why.

| # | The reviewer's comment | My answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- The reviewer's justification, as written on the PR. Write below this line -->

### 7.2 The review I gave

| | |
| --- | --- |
| The pull request I reviewed (URL) | |

| # | My comment | The author's answer | Changed |
| --- | --- | --- | --- |
| 1 | | | |
| 2 | | | |

**Decision:** approve / request changes / reject

<!-- My justification, as I wrote it on the PR. Write below this line -->

---

## 8. Task 7 — the simulated AI-agent review

### 8.1 The prompt and the answer

What you sent, exactly (and what you attached: the diff):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 8.2 The findings, classified

**Reviewer:** `security`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`.
**Classification:** `confirmed`, `unverified` or `unsupported`, after your own check.

| Reviewer | Finding | File and line | Severity | Classification | What I checked |
| --- | --- | --- | --- | --- | --- |
| | | | | | |
| | | | | | |
| | | | | | |

---

## 9. Tasks 8–9 — the background-agent task, the merge, the evidence

### 9.1 The agent-task prompt and the answer

What you sent, exactly (the deck's prompt, then the file list and test command you gave it):

```text
(paste here)
```

The answer, unedited:

```text
(paste here)
```

### 9.2 My background-agent task

| | |
| --- | --- |
| Goal (the issue) | |
| Allowed files | |
| Allowed commands | |
| Runtime limit | |
| Sandbox | |
| Forbidden | |
| Must return | |
| Human approval | |
| Rollback | |

### 9.3 The merge gate

**Met:** `yes` or `no`.

| Gate (deck slide 29) | Met | Evidence |
| --- | --- | --- |
| Issue is clear and linked to the PR | | |
| Diff is focused; no secrets or unrelated changes | | |
| Required tests pass and evidence is visible | | |
| Reviewer questions are answered | | |
| Human reviewer approves before merge | | |

**Decision:** MERGED / NO MERGE

| | |
| --- | --- |
| Merge commit (if merged) | |
| Blocker and next step (if NO MERGE) | |

`git log --oneline --graph -n 12` on `week-13`, after the decision:

```text
(paste here)
```

### 9.4 The evidence trace

| | |
| --- | --- |
| Issue IDs | |
| Branch | |
| Commit IDs | |
| Pull request | |
| Reviewer | |
| Test result | |
| Final merge status | |

### 9.5 Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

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
