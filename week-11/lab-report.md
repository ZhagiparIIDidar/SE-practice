# Week 11 — Lab report

**Name:** Жағыпар Дидар Қанатұлы
**Group:** SE
**Date:** 28 November 2026

Fill in every section. **Do not delete, rename or renumber the headings.** The checker and the
grader find your answers by them. You can add rows to any table, but never remove its header.

---

## 1. Setup

| | |
| --- | --- |
| Assistant I built the feature with (tool) | Antigravity |
| Its exact model (with its version, or `not displayed`) | Gemini 4 Hydrogen (High) |
| Assistant I reviewed with (tool) | Antigravity (read-only research subagent) |
| Its exact model (with its version, or `not displayed`) | Gemini Pro (subagent) |
| Starting point (`week-10` or `week-08`) | week-10 |
| Baseline commit — the checkpoint of Part 0 | 2784344 |
| Where I ran the tests (Bolt terminal / my computer / Codespace) | my computer |
| Vitest version (the `RUN  v…` line of a run) | 3.2.4 |

---

## 2. Task 1 — the baseline

### 2.1 The project's commands

Run each command in `week-11/app/` before any change. **Exists:** `yes` or `no`. **Result:**
`pass`, `fail`, `missing` or `not run`.

| Command | Exists | Result | Note |
| --- | --- | --- | --- |
| `npx vitest run` | yes | pass | 24 passed (24) in `project/src/booking.test.ts` (Vitest 3.2.4) |
| `npm run build` | no | missing | No `build` script in `app/package.json` (`build` exists only in `app/project/package.json`) |
| `npm run lint` | no | missing | No `lint` script in `app/package.json` or `app/project/package.json` |

### 2.2 The baseline test run

The **real** output of `npx vitest run` in `week-11/app/`, before any change:

```text
 RUN  v3.2.4 D:/MyFiles/Study/SE/practices/SE-practice/week-11/app

 ✓ project/src/booking.test.ts (24 tests) 15ms

 Test Files  1 passed (1)
      Tests  24 passed (24)
   Start at  19:44:08
   Duration  1.39s (transform 124ms, setup 0ms, collect 166ms, tests 15ms, environment 0ms, prepare 286ms)
```

### 2.3 What I located

| What | Where (file, and the function or component name) |
| --- | --- |
| The availability function | `app/project/src/booking.ts` — `canBook` (and `getBookingIssue`) |
| The UI component | `app/project/src/App.tsx` (and `app/project/src/components/DecisionPanel.tsx`) |
| The repository instructions | `app/AGENTS.md` |

---

## 3. Task 2 — the feature, defined before the code

### 3.1 The user story

As a student, I want a short explanation of room availability so I understand the decision.

### 3.2 The contract

One row per field. **Validation** is what you reject, and how.

| Field | Direction | Type / format | Validation |
| --- | --- | --- | --- |
| `roomLabel` | input | `string` | Trim whitespace; reject if empty or length is outside 1–60 characters; treat as untrusted data. |
| `start` | input | `string` (`"HH:MM"`) | Reject if not a valid 24-hour `"HH:MM"` time (`00:00`–`23:59`). |
| `end` | input | `string` (`"HH:MM"`) | Reject if not a valid 24-hour `"HH:MM"` time (`00:00`–`24:00`). |
| `isAvailable` | input | `boolean` | Reject if not a boolean; must match `reasonCode === "available"`. |
| `reasonCode` | input | `"invalid_time" \| "past_time" \| "too_long" \| "room_blocked" \| "overlap" \| "available"` | Reject if not one of the six deterministic reason codes from `availabilityReason`. |
| `explanation` | output | `string` | Reject and fall back if empty, > 280 characters, > 2 sentences, contradicts `isAvailable`, or names an `"HH:MM"` time absent from the request. |

### 3.3 Acceptance criteria and failure behaviour

F1–F5 (README §3.4), then what the student sees in each failure:

<!-- Write below this line -->

- **F1:** Existing availability and overlap rules remain unchanged.
- **F2:** The explanation agrees with the deterministic result; no invented booking details.
- **F3:** Empty, malformed or overly long input is rejected.
- **F4:** API timeout, error or unavailable key produces a safe fallback.
- **F5:** A user can distinguish generated explanation from confirmed booking status.

| Failure | What the student sees |
| --- | --- |
| Invalid input (empty, malformed, too long) | Rejected before calling the adapter; no model call runs, deterministic booking status stays unchanged, and an input-rejection message is returned. |
| The model times out | Request is aborted after `timeoutMs` (2000 ms), and a deterministic fallback explanation from `reasonCode` is shown under the *Generated explanation* label. |
| The model fails (error, no key) | Adapter error is caught cleanly and replaced by the deterministic fallback explanation from `reasonCode`; the page remains usable. |
| The model's answer contradicts the decision, or invents a detail | Output validator rejects the response and replaces it with the deterministic fallback explanation from `reasonCode` without altering `isAvailable`. |

### 3.4 The flow

A written flow with arrows (`->`), or a diagram in a code block. Name your checker function and the
adapter, and say which one decides availability.

```text
student input -> input validation -> canBook / availabilityReason -> { isAvailable, reasonCode }
                                                                       |
                                                                       v
UI (with "Generated" label) <- output validation <- explainAvailability(input, mockAdapter, timeoutMs)
                                  | (on timeout, error, or invalid output)
                                  +-> deterministic fallback from reasonCode

Authoritative rule: canBook / availabilityReason (the deterministic checker) decides availability; mockAdapter only explains the decision.
```

---

## 4. Task 3 — build it with an AI assistant

### 4.1 The implementation prompt and the answer

What you sent, exactly (the deck's prompt, and the contract if you sent it):

```text
Here is the contract:
- Reason codes in week-11/app/project/src/booking.ts: add availabilityReason returning one of the six exact strings: "invalid_time", "past_time", "too_long", "room_blocked", "overlap", "available", using the exact same rules and order as canBook. Keep canBook behavior 100% identical.
- Explanation contract in week-11/app/project/src/explain.ts:
  Input: { roomLabel, start, end, isAvailable, reasonCode }
    roomLabel: string, 1-60 characters after trimming
    start, end: "HH:MM"
    isAvailable: boolean, from canBook
    reasonCode: one of the six codes, from availabilityReason
  Output: { explanation: string }, checked before it is shown: not empty, at most 280 characters, at most two sentences, agrees with isAvailable, names no time the request does not contain. Treat user text and model output as untrusted data.
- Required exports: explainAvailability(input, adapter, timeoutMs), mockAdapter, deterministic fallback, timeout (setTimeout/AbortController). No API key, VITE_ secret, provider SDK, or provider URL in src/.
- UI: "Explain availability" button, "Simulate API failure" checkbox, and a label containing "generated" (F5) apart from the status line.

Act as a software engineer. Extend the existing Smart Campus checker with an optional explanation feature. Preserve all booking rules and tests. The deterministic checker must remain authoritative. First, implement a mock adapter, validate inputs and outputs, handle failures gracefully, and describe each changed file. Do not add login, a database, real personal data, or client-side API secrets.
```

The assistant's answer, pasted unedited (its description of each changed file is enough if the code
is long):

```text
Implemented the optional availability explanation feature inside `week-11/app/` while preserving all deterministic booking rules and existing tests.

### Changed & Created Files
1. `D:/MyFiles/Study/SE/practices/SE-practice/week-11/app/project/src/booking.ts`
   - Added `AvailabilityReason` type and `availabilityReason(input)` returning `"invalid_time"`, `"past_time"`, `"too_long"`, `"room_blocked"`, `"overlap"`, or `"available"` in the exact rule order of `getBookingIssue`.
   - Updated `canBook` to delegate to `availabilityReason(...) === "available"`, keeping `canBook` and `getBookingIssue` behavior 100% identical.
2. `D:/MyFiles/Study/SE/practices/SE-practice/week-11/app/project/src/explain.ts` (new)
   - Exported `explainAvailability(input, adapter = mockAdapter, timeoutMs = DEFAULT_TIMEOUT_MS)`, `mockAdapter`, `buildFallbackExplanation`, `isValidExplanation`, `DEFAULT_TIMEOUT_MS`, `MAX_EXPLANATION_LENGTH`, and types `ExplainInput`, `ExplainResult`, `ExplainAdapter`.
   - Input validation (`validateExplainInput` / `sanitizeRoomLabel`): strips control characters, collapses whitespace, requires `roomLabel` 1–60 chars after trimming, strict `"HH:MM"` (`00:00`–`23:59` or `24:00`) for `start`/`end`, boolean `isAvailable`, valid `reasonCode`, and consistency between `isAvailable` and `reasonCode`.
   - Output validation (`isValidExplanation`): enforces non-empty text, `<= 280` chars, `<= 2` sentences, decision agreement with `isAvailable`, and no unrequested clock time mentions outside `input.start`/`input.end` (and rejects 12h `am/pm` times).
   - Timeout & failure handling: uses `AbortController` + `setTimeout` (with `clearTimeout` in `finally`) and falls back deterministically to `buildFallbackExplanation` on adapter errors, aborts/timeouts, or invalid adapter output.
   - Zero API keys, `VITE_` secrets, provider SDKs, or provider URLs.
3. `D:/MyFiles/Study/SE/practices/SE-practice/week-11/app/project/src/App.tsx`
   - Captures `checkedContext` (`{ roomLabel, start, end, isAvailable, reasonCode }`) on `handleSubmit` using `canBook` and `availabilityReason`.
   - Added `simulateFailure`, `explaining`, `explanation`, and sequence tracking (`explainSeqRef`) so stale async results are ignored and inputs/room changes clear prior explanations.
   - Added `handleExplain` using `mockAdapter` or a simulated failing adapter when `simulateFailure` is checked.
4. `D:/MyFiles/Study/SE/practices/SE-practice/week-11/app/project/src/components/DecisionPanel.tsx`
   - Added the `"Explain availability"` button and `"Simulate API failure"` checkbox below the deterministic status section after checking availability.
   - Renders the explanation card separately below the deterministic status line with the label `"Generated explanation (mock), not a booking decision"` or `"Generated explanation (fallback), not a booking decision"`.
5. `D:/MyFiles/Study/SE/practices/SE-practice/week-11/app/project/src/index.css`
   - Added styling for `.btn-secondary`, `.explain-section`, `.explain-actions`, `.simulate-failure-label`, `.explanation-card`, `.explanation-badge`, and `.explanation-body`, plus mobile layout adjustments under `@media (max-width: 560px)`.
6. `D:/MyFiles/Study/SE/practices/SE-practice/week-11/app/project/src/explain.test.ts` (new)
   - Added 18 unit tests covering `availabilityReason` rule order/parity, input validation, `mockAdapter` across all 6 reason codes, `buildFallbackExplanation`, adapter failure fallback, `AbortController`/`timeoutMs` timeout fallback, and rejection of untrusted/invalid outputs.
```

### 4.2 Every changed file, decided

**Decision:** `accept`, `modify` or `reject`.

| File | What the assistant changed | Decision | Why |
| --- | --- | --- | --- |
| `app/project/src/booking.ts` | Added `AvailabilityReason` and `availabilityReason`; delegated `canBook` to it | accept | Keeps all AC1–AC5 rules and exact priority order in `getBookingIssue`; all 24 baseline tests pass unchanged. |
| `app/project/src/explain.ts` | Created explanation contract, `explainAvailability`, `mockAdapter`, `buildFallbackExplanation`, `isValidExplanation`, and `AbortController` timeout | accept | Enforces input/output limits and deterministic fallback with no API keys or provider URLs in `src/`. |
| `app/project/src/App.tsx` | Added `checkedContext`, `simulateFailure`, `explaining`, `explanation`, and `handleExplain` | accept | Keeps `canBook` and `availabilityReason` authoritative and guards against stale async responses. |
| `app/project/src/components/DecisionPanel.tsx` | Added *Explain availability* button, *Simulate API failure* checkbox, and *Generated explanation* card | accept | Separates the generated explanation (F5) visually from the deterministic booking decision. |
| `app/project/src/index.css` | Added styling for the explain controls, explanation card, and mobile layout | accept | Preserves clear desktop and mobile UI feedback (AC6). |
| `app/project/src/explain.test.ts` | Added 18 unit tests for `availabilityReason`, validation, `mockAdapter`, timeout, and fallback | modify | Initial coverage is solid, but test titles must be extended in Task 5 to start with IDs `E1`–`E9` per README Part 5. |

### 4.3 The adapter

| | |
| --- | --- |
| The mock adapter (its name in `explain.ts`) | `mockAdapter` |
| The timeout (milliseconds) | `2500` (`DEFAULT_TIMEOUT_MS`) |
| A real-model adapter too? (`no`, or `yes` and where it runs, and where its key lives) | `no` |

---

## 5. Task 4 — prompt engineering

### 5.1 Three instructions

```text
A: (paste here)
```

```text
B: (paste here)
```

```text
C: (paste here)
```

### 5.2 The three inputs and the answers

The same three JSON inputs (`available`, `overlap`, `room_blocked`), sent after each prompt in a fresh
chat, and the answers, unedited:

```text
(paste here)
```

### 5.3 The comparison

**Clarity** and **consistency:** 1 (poor) to 3 (good). **Agrees with the facts:** `yes` or `no`.
**Invented:** what it made up (a time, a booking, a person), or `nothing`.

| Prompt | Clarity | Consistency | Agrees with the facts | Invented |
| --- | --- | --- | --- | --- |
| A | | | | |
| B | | | | |
| C | | | | |

### 5.4 The one I chose

**Chosen:** A / B / C

<!-- Why, from the table above. Then confirm it is in explain.ts as SYSTEM_INSTRUCTION. -->

---

## 6. Task 5 — tests

### 6.1 The test cases

**Verdict:** `pass`, `fail` or `not run`. **How:** the Vitest test title, or `manual` and what you did.

| ID | Case | Expected | Observed | Verdict | How |
| --- | --- | --- | --- | --- | --- |
| E1 | available | | | | |
| E2 | overlap | | | | |
| E3 | blocked room | | | | |
| E4 | invalid time | | | | |
| E5 | past time | | | | |
| E6 | empty input | | | | |
| E7 | long input | | | | |
| E8 | timeout | | | | |
| E9 | simulated API failure | | | | |
| UI | the UI never changes the deterministic decision | | | | |

### 6.2 The run after the feature

The real output of `npx vitest run` with `explain.test.ts` in place (before the review fixes):

```text
(paste here)
```

### 6.3 Screenshots

| File | What it shows |
| --- | --- |
| `evidence/explain-available.png` | |
| `evidence/explain-fallback.png` | |

---

## 7. Task 6 — the agentic code review

### 7.1 The reviewer and its context

Where it ran, how you made sure it could not edit, and what you gave it (the diff, README,
`AGENTS.md`, the criteria):

<!-- Write below this line -->

### 7.2 The review prompt and the answer

What you sent, exactly (the deck's prompt):

```text
(paste here)
```

The reviewer's answer, pasted unedited:

```text
(paste here)
```

### 7.3 The findings, verified

At least **three**; at least **two** `confirmed`. **Category:** `correctness`, `security`,
`maintainability`, `performance` or `tests`. **Severity:** `high`, `medium` or `low`. **Found by:**
`reviewer`, `me` or `both`.

| ID | Finding (short) | Category | Severity | File | How I verified it | Label | Found by |
| --- | --- | --- | --- | --- | --- | --- | --- |
| V1 | | | | | | | |
| V2 | | | | | | | |
| V3 | | | | | | | |

### 7.4 My own inspection, and the linter

What you checked by hand that the reviewer did not, and which of these findings a linter would have
caught and which it could not:

<!-- Write below this line -->

---

## 8. Task 7 — repair and regression-test

### 8.1 The first fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.2 The second fix

**Finding:** V?

**Why it is necessary:**

**What I rejected from the assistant's proposal, and why:**

The diff (`git diff`):

```text
(paste here)
```

### 8.3 The final run

The real output of the **full** suite after both fixes: the old booking tests and the feature tests
together. Every test must pass.

```text
(paste here)
```

### 8.4 Ready for demonstration?

**Ready:** yes / no

**What remains unresolved:**

<!-- Write below this line -->

---

## 9. Checks I am keeping as FAIL or ERROR

Use the same IDs as `known_fails` in `submission.yml`. Write `none` if the run is clean.

| Check | Why it stays |
| --- | --- |
| | |

---

## 10. Reflection

<!-- 80-150 words, in your own words, without the assistant: what the AI generated, what you
     verified, and what you changed. Name at least one finding ID (V1...) and one test ID (E1...).
     Worthless: "AI helped me build the feature faster and the review was useful."
     Worth everything: "Bolt wrote explain.ts and put a fetch to the OpenAI API in App.tsx with a
     VITE_ key; I rejected that file and kept the mock (X4). The reviewer's V3, 'prompt injection
     through roomLabel', was unsupported: the label comes from a fixed list. E8 failed at first
     because the timeout was never armed; V1 was confirmed by a test that failed before the fix." -->

<!-- Write your reflection below this line -->
